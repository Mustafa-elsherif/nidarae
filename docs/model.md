# Retrieval model card · 0.2.0

Nidarae maps questions to a closed set of 26 educational topics. Two additional classes represent urgent and personal-care language. It cannot infer disease, prescribe treatment or reliably determine whether someone needs care.

## Encoder and projection

The [multilingual E5 small model](https://huggingface.co/intfloat/multilingual-e5-small) uses a 12-layer encoder with 384-dimensional outputs. The build pins the [Xenova ONNX conversion](https://huggingface.co/Xenova/multilingual-e5-small/tree/761b726dd34fb83930e26aab4e9ac3899aa1fa78). See [model notices](model-notice.txt) and the SHA-256 manifest in `ml/assets.js`. We chose the 118,308,185-byte quantized network for local inference. No claim of accuracy parity with full precision is made.

Queries and indexed examples are short questions or intent descriptions, so both use the E5 symmetric prefix `query: `. The same JavaScript tokenizer and ONNX WebAssembly encoder are used to extract features and serve the browser. Inputs are unpadded single sequences. Hidden states are mean pooled and unit normalized. The training mean is subtracted and vectors are normalized again. Each class prototype is the normalized mean of its training vectors.

```mermaid
flowchart LR
  T[Training titles and paraphrases] --> F[Frozen E5]
  F --> X[Centered features]
  X --> C[28 class prototypes]
  X --> W[Trainable 384 by 384 projection]
  W --> N[Contrastive softmax]
  C --> N
  N -->|AdamW on CUDA| W
  W --> B[Fold projection into prototype weights]
  C --> B
  B --> J[Browser index]
```

The projection starts at identity. Training minimizes cross-entropy over similarities to fixed prototypes, with temperature 0.08. Every other class supplies a negative. Only the 147,456 projection parameters receive gradients. The encoder remains frozen throughout. GPU training uses float32 full batches, seed 412, AdamW, weight decay 0.01, gradient norm limit 1 and no TF32 matrix multiplication. Two learning rates run for 40 updates each. Selection uses mean reciprocal rank on the 84 labeled validation items including safety classes. The nine unknown prompts are used for threshold selection only.

| Run                       | Validation MRR | Correct first |
| ------------------------- | -------------: | ------------: |
| Identity                  |         0.9117 |         72/84 |
| 0.001 at step 40          |         0.9488 |         77/84 |
| 0.003 at step 40          |         0.9476 |         77/84 |
| Selected 0.001 at step 13 |         0.9552 |         78/84 |

The private checkpoint contains the selected matrix, mean, prototypes and configuration. The public inference index stores the product of the prototype matrix and projection. Query normalization after projection is unnecessary for within-query ranking. Score scale changes, so thresholds were chosen on deployed scores. These scores are not probabilities.

## Reproduce training

Run the README installation and model commands. In an isolated CPython 3.12 environment on a CUDA-compatible NVIDIA machine, install the following packages. Choose an output directory outside the checkout for checkpoints. The example uses a sibling directory.

```sh
python -m pip install torch==2.8.0 --index-url https://download.pytorch.org/whl/cu128
python -m pip install numpy==2.2.6
node ml/embed.js
python ml/train.py ../nidarae-checkpoints
node ml/evaluate.js
npm run benchmark
```

The training command requires CUDA. It rejects feature files containing the test split. Run `node ml/embed.js` again before a new training run. The embedding cache is keyed by prefixed input string. Use a fresh model directory if the encoder, preprocessing or tokenizer changes. These commands regenerate the inference index and results. Tiny differences across devices and library versions are possible.

## Decision policy

The lexical score sums smoothed inverse document frequencies for unique matched terms and divides by the square root of topic vocabulary size. Locale-specific titles and aliases supply the terms. Scores are divided by the larger of one and the peak lexical score. Validation compared nine lexical weights from 0 to 1. We selected 0.10, tied with 0 and 0.05 on topical MRR (0.95235). The other 90% is the trained semantic score. A 5 by 3 grid selected a semantic minimum of 0.12 and margin of 0.07 for clarification. The objective penalizes unsupported suggestions and wrong direct answers. Direct matches also require agreement with the strict lexical route.

High-risk patterns interrupt ordinary retrieval. With the model on, learned safety classes also compete against topics. A close leading safety match requires similarity to a labeled example and, for urgency, contextual cues. Otherwise the guide abstains. Additional safety constraints were refined after error analysis. They remain fallible. Readers select a title for approximate matches. The system displays only the authored answer for that title.

The 151 MB bundle includes the tokenizer, runtime and model. The worker downloads checked chunks and reconstructs the model in memory. Peak memory can be much higher than transfer size. Keyword mode remains available on constrained devices.
