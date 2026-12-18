---
title: gUrrT — Local-First Video Intelligence Engine
status: published
featured: true
tech:
  - Python
  - llama.cpp
  - GGUF
  - Faster-Whisper
  - CLIP
  - ChromaDB
  - FastAPI
description:
  - "Efficient Keyframe Selection: Designed a Temporal Persistence Keyframe Selection (TPKS) algorithm using perceptual hashing to eliminate redundant frames, reducing frame selection by 72.47% compared to VideoRAG."
  - "Low-Latency Local Inference: Deployed a llama.cpp inference server with GGUF quantized vision-language models for parallel frame captioning and transcription, achieving 4X faster indexing than an Ollama-based pipeline."
  - "Multimodal Retrieval: Built a video indexing pipeline combining visual frame descriptions and timestamped speech transcripts with vector search, cross-encoder reranking, and chronological context reconstruction."
  - "Benchmark Performance: Achieved 4.24/5 answer quality on gUrrT-Lec40 (40 videos, 400 questions) and 66.3% faster indexing than VideoRAG; improved Qwen3.5-4B accuracy from 74.10% to 78.44% on Video-MMMU."
link: https://github.com/farehaaslam/gurrt

---
