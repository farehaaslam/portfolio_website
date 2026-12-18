---
title: How switching to llama.cpp made captioning 2-4X faster
description: How replacing Ollama with a direct llama.cpp backend improved multimodal captioning speed in gUrrT's video-understanding pipeline.
image: https://miro.medium.com/v2/resize:fit:720/format:webp/1*jpYp2EXAUQpuExGtr3stbw.png
date: '2026-06-16'
status: published
tags:
  - llama.cpp
  - Local AI
  - Video understanding
author: Fareha Aslam
readingTime: 6 min read
externalUrl: https://medium.com/@farehaaslam25/how-switching-to-llama-cpp-made-captioning-2-4x-faster-52620c8d7fe5
---

I have been working on an open-source video-understanding system called gUrrT for quite some time. We released the first version around three months ago, and the project has already crossed 5K+ downloads on PyPI.

The first release exposed two major bottlenecks. The pipeline could reliably process only videos shorter than five minutes, and our default captioning model, BLIP, lacked the reasoning ability needed to generate rich contextual understanding from sampled frames.

We also allowed users to run alternative vision-language models through Ollama, but inference was painfully slow in many cases, taking nearly twice the duration of the video itself.

We redesigned the pipeline with two goals: improve caption quality and contextual understanding, and make large-scale video indexing significantly faster. The optimization came down to better frame sampling and faster multimodal inference on sampled frames. This article focuses on the second part: how switching to llama.cpp transformed our captioning pipeline.

## The search for faster inference

I spent a week experimenting with different approaches. I tested vision-language models through Ollama and Hugging Face Transformers, tuned generation parameters such as temperature and maximum token prediction, experimented with batching strategies, and explored quantization formats. All of this had to fit within a 6 GB VRAM GPU without constant CUDA out-of-memory errors.

The results were frustrating. Smaller 1B–2B models such as Moondream and SmolVLM were fast enough, but their outputs often lacked the detail and contextual understanding needed for semantic retrieval. Larger 3B–4B models produced significantly better captions, but inference latency became too high for practical indexing workloads. Anything larger either became unusably slow or crashed with out-of-memory errors.

Then I came across a meme, and it pushed me to try something I had been avoiding: llama.cpp. I cloned the repository and started exploring. That is when things started getting interesting.

## What exactly is llama.cpp?

At its core, llama.cpp is a C/C++ library designed to run large language models efficiently across a wide range of hardware, especially everyday consumer-grade machines such as laptops, desktops, and even Raspberry Pi systems. That accessibility is one of the reasons it became foundational to modern local AI deployment.

### Built in C/C++

llama.cpp is built almost entirely in C/C++ with minimal external dependencies. There is no Python runtime or complicated dependency chain, and fewer version conflicts over time. The codebase can be compiled into a lightweight binary that runs across many environments, from cloud servers to small single-board computers.

### Quantization

llama.cpp includes quantization support from 8-bit down to 2-bit precision. Its K-Quants formats, such as Q4_K_M, Q5_K_S, and Q6_K, use block-wise quantization to preserve model performance while reducing memory use. For example, a 4B-parameter model that would typically require around 8–10 GB can often run in roughly 3 GB using Q4 quantization.

### OpenAI-compatible API endpoints

llama.cpp includes a built-in HTTP server that implements OpenAI-compatible API specifications. This makes it a practical drop-in replacement for many OpenAI API workflows, and allows teams to switch from cloud inference to local inference.

### Multi-architecture support

Open-source AI is not limited to a single model family. The ecosystem includes architectures such as Qwen, DeepSeek, Mistral, Gemma, Llama, and Phi. llama.cpp continues adding support for new architectures, so you can often switch GGUF model files without rebuilding the surrounding deployment pipeline.

### Multimodal support

Modern open-source AI works with more than text: it can involve images, documents, screenshots, and visual reasoning. llama.cpp supports multimodal inference through mmproj projection models used alongside the main language model. The mmproj file converts image embeddings into representations the language model can understand during inference.

### Memory friendly

Memory mapping loads models directly from disk instead of first copying them into RAM, reducing memory requirements. KV-cache quantization applies 8-bit or lower precision to the key-value cache, cutting memory use by up to 50% on average during generation.

## Compiling llama.cpp and running GGUF models

After cloning llama.cpp, I compiled the binaries and tested a few GGUF models locally. I started by compiling the CUDA version so inference could run directly on the GPU:

```bash
cmake -B build -DGGML_CUDA=ON
cmake --build build --config Release
```

After downloading these files from Hugging Face:

- `gemma-3-4b-it-Q4_1.gguf`
- `mmproj-F16.gguf`

The first file was the Q4-quantized language model itself, while the mmproj file handled the vision projection layer required for image understanding.

I started the local llama server with this configuration:

```powershell
.\build\bin\Release\llama-server.exe `
  -m ".\custom_models\gemma-3-4b-it-Q4_0.gguf" `
  --mmproj ".\custom_models\mmproj-model-f16.gguf" `
  -ngl 99 `
  --ctx-size 8192 `
  --parallel 4
```

Here, `-m` loads the main GGUF model, `--mmproj` loads the multimodal projection model, `-ngl 99` offloads as many layers as possible to the GPU, `--ctx-size 8192` sets the context window for larger prompts and batched captioning, and `--parallel 4` configures the number of parallel inference slots.

Once the local server was live on port 8080, I swapped it into the pipeline to see whether the effort was worth it. I plan to write a dedicated post on how I integrated llama.cpp into gUrrT so users do not have to handle manual setup or compilation.

## Benchmarking: llama.cpp vs. Ollama

| Duration | Total frames | Key frames | llama.cpp server | Ollama | Relative performance |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 min 45 sec | 3,165 | 7 | 10.4 sec | 24 sec | 2.307× faster |
| 4 min 19 sec | 7,793 | 11 | 18.5 sec | 49 sec | 2.648× faster |
| 13 min | 46,809 | 61 | 146 sec | 245 sec | 1.67× faster |
| 23 min | 85,610 | 42 | 125.5 sec | 221 sec | 1.760× faster |
| 53 min | 193,218 | 147 | 189 sec | 774 sec | 4.09× faster |
| 60 min | 107,523 | 36 | 84.1 sec | 287 sec | 3.412× faster |

*Performance comparison on NVIDIA RTX 4050 with 6 GB VRAM.*

I swapped both backends into gUrrT's video pipeline. All benchmarks used the same model (Gemma 3 4B), quantization level, temperature settings, output token limits, and extracted keyframes. The only difference was the underlying infrastructure, GPU offloading, and parallelism. Tests were run on an NVIDIA RTX 4050 with 6 GB VRAM.

Across all tested durations, llama.cpp achieved significantly lower inference times. The relative performance improvements ranged from 1.67× faster up to 4.09× faster, depending on workload complexity and video length. Even for smaller workloads it was 2.307–2.648× faster, indicating that overhead becomes noticeable immediately.

### Larger gains on long workloads

The most interesting observation appeared in the longest workload: a 53-minute video with 147 keyframes.

| Backend | Processing time |
| --- | ---: |
| llama.cpp | 189 seconds |
| Ollama | 774 seconds |
| Relative improvement | 4.09× |

This suggests that orchestration overhead accumulates heavily during repeated inference operations. That was an important overhead to tackle in a video-understanding system where the number of extracted keyframes can grow substantially.

## Why does llama.cpp perform better?

The benchmark does not necessarily mean Ollama's inference engine itself is slower. Ollama uses llama.cpp under the hood. The performance difference mainly comes from additional abstraction layers introduced by Ollama, including model lifecycle management and runtime orchestration, API wrappers and request handling, and memory abstraction and additional process overhead.

Direct llama.cpp deployment removes much of this intermediary overhead and interacts more closely with the raw inference runtime.

## Final takeaway

The benchmark reinforces a practical engineering conclusion: Ollama prioritizes simplicity and developer convenience, while llama.cpp prioritizes raw performance, flexibility, and infrastructure-level optimization.

For lightweight local chat applications, Ollama remains an excellent solution. But for high-throughput pipelines, video understanding, multimodal inference, aggressive optimization, and low-latency systems, direct llama.cpp deployment provides substantially better control and performance efficiency.

Next up: I will write an article on how I fully integrated a local llama.cpp server directly into gUrrT under the hood, handling binaries, GGUF downloading, and server management seamlessly without requiring manual setup from the user. Stay tuned!
