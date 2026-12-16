---
title: Speech Translation with SSBD
status: published
featured: true
tech:
  - Python
  - PyTorch
  - Hugging Face Transformers
  - Qwen3.5-0.8B
  - Faster-Whisper
  - Gradio
description:
  - Built a real-time multilingual speech translation application integrating Faster-Whisper for speech recognition and Qwen3.5-0.8B for translation across 20 languages.
  - Independently implemented Self-Speculative Biased Decoding (SSBD) from a 2025 research paper, reusing previous translation drafts through token verification and accepted-prefix reuse to generate updated translation suffixes.
  - Developed an incremental translation pipeline with accumulated-buffer audio transcription, session-level state management, and configurable Mask-k filtering to hide unstable trailing translation tokens.
link: https://github.com/farehaaslam/SSBD_retranslatin
---