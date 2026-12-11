<img src="docs/visuals/logo.svg" width="290" alt="Nidarae">

# Nidarae

[Open the live guide](https://mustafa-elsherif.github.io/nidarae/) · [v0.2.0 preview](https://github.com/Mustafa-elsherif/nidarae/releases/tag/v0.2.0) · [How search works](docs/model.md) · [Evaluation and limitations](docs/evaluation.md)

A multilingual guide to maternal and reproductive health. Search in English, Kiswahili or Arabic and check the source behind each answer. The guide covers 26 questions, from planning a pregnancy to feeding a newborn, contraception and sexual health.

![The Nidarae search page and topic navigation](docs/search.png)

## Find an answer

1. Choose your language. Browse a section or enter a keyword such as “coffee”, “kahawa” or “قهوة”.
2. For natural-language questions, choose **Enable semantic search**. This loads about 151 MB from the site. The model runs in a browser worker. You can keep using the keyword index during loading.
3. Try “can a nursing parent have an espresso”. Choose the closest question and follow its English CDC link. If no title fits, leave it unanswered.

[View a semantic search](docs/semantic.png) · [Arabic mobile guide](docs/arabic.png) · [All guide sections](docs/guide.png)

**Educational use only.** This guide can miss emergencies. For urgent concerns seek immediate medical care. See [CDC maternal warning signs](https://www.cdc.gov/hearher/maternal-warning-signs/index.html). The guide does not diagnose, prescribe or assess personal risk. The summaries and translations have no clinical validation or CDC endorsement. Local practice may vary.

<img src="docs/visuals/workflow.svg" width="480" alt="Language selection, risk checks, retrieval and reader confirmation lead to an authored entry with a source.">

## Run locally

Use Node.js 24 or 26, npm and a modern browser. Initial setup needs internet access for npm and the pinned model assets. Chrome is needed for browser tests. No server-side inference, GPU, API key or registration is required to use the guide.

```sh
npm ci --ignore-scripts
npm run model
npm start
```

Open [localhost on port 4173](http://127.0.0.1:4173/). Restart after edits. The model command checks SHA-256 digests and reuses verified downloads in `model/`. The build includes the trained projection. Only training requires an NVIDIA GPU.

## Retrieval design

<img src="docs/visuals/architecture.svg" width="480" alt="The guide runs on the main thread. An optional worker adds semantic scores to local keyword retrieval.">

### What the model learns

A short question may share no words with its intended title. A frozen multilingual E5 encoder turns each question into a 384-dimensional vector. It runs in ONNX Runtime Web, using the same tokenizer and pooling steps as the training pipeline. The worker compares the centered, normalized vector with 28 stored representations, one for each topic plus two safety classes.

Training adjusts a single 384 × 384 projection. AdamW minimizes cross-entropy over similarities to fixed class prototypes at temperature 0.08. The selected checkpoint placed 78 of 84 labeled validation queries first, up from 72 with the identity projection. Folding the matrix into the prototypes keeps training code out of the browser.

Hybrid ranking gives the learned score 90% weight and lexical evidence 10%. A semantic floor of 0.12 and a lead of 0.07 help decide when to offer a choice. Direct answers also need a strict keyword match. Safety checks can interrupt either route. A score measures similarity, not medical certainty.

The browser works with a controlled library of 15 CDC sources. No generative model writes health advice. Search text stays in memory. The model download is optional and may be impractical on low-memory or metered devices.

## What the evaluation found

On 156 new, author-written prompts covering all 26 topics, the intended title ranked first 140 times. Lexical retrieval alone ranked it first 98 times. The table shows Recall@1 before safety checks or clarification. Each language has 52 prompts.

| Language  | Lexical | Frozen E5 | Trained semantic | Hybrid |
| --------- | ------: | --------: | ---------------: | -----: |
| English   |   61.5% |     90.4% |            92.3% |  96.2% |
| Kiswahili |   71.2% |     71.2% |            84.6% |  86.5% |
| Arabic    |   55.8% |     84.6% |            82.7% |  86.5% |

Arabic is a useful counterexample to the aggregate improvement. The trained projection alone lost one first-place match relative to frozen E5. Combining lexical and semantic evidence recovered that loss and added another match.

The interface returned only four direct matches on those prompts. It usually asks for a selection. A correct ranking cannot establish medical correctness. See the [full evaluation and failures](docs/evaluation.md), [model and training instructions](docs/model.md) and [evidence register](docs/evidence.md).

## Verify

Stop the development server before running the browser suites.

```sh
npm run check
npm test
npm run evaluate
npm run benchmark
npm run perf
npm run build
npm run browser
npm run neural
npm run preview
```

The first evaluation command preserves earlier regression fixtures. The benchmark recomputes the comparison from the current index and saves [per-language results](docs/results.json). Browser tests refresh screenshots. Serve only the built `dist/` directory over HTTPS. See [hosting and security policies](docs/deployment.md).

[Privacy and security](SECURITY.md) · [Release notes](CHANGELOG.md) · [MIT license](LICENSE)

Maintained by [Mustafa ElSherif](https://github.com/Mustafa-elsherif). The MIT license covers original project code. Model, runtime, third-party source and historical data terms remain separate.
