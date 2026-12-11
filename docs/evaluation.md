# Evaluation · 0.2.0

## Data and scope

All new prompts in `ml/*.txt` are original, hand-authored test or development material. They follow the format `topic ID | English | Kiswahili | Arabic`. Column order is fixed. Concepts repeat across splits because this is closed-set retrieval. Phrasings in each evaluation split were written separately. No patient records, scraped answers or historical predictions were used for fitting.

| Split             | Rows after expanding languages | Purpose                                                                |
| ----------------- | -----------------------------: | ---------------------------------------------------------------------- |
| Train             |                            180 | 78 localized guide titles, 78 short paraphrases and 24 safety examples |
| Validation        |                             93 | 78 topic prompts, 6 safety positives and 9 negatives                   |
| Test              |                            228 | 156 topic prompts and 72 routing probes                                |
| Additional safety |                             48 | 18 urgent, 9 personal-care and 21 ambiguous or unrelated prompts       |

The extractor rejects normalized overlap between splits. The test file was introduced after fitting and selecting the ranking model. Each topic has one longer paraphrase and one short or noisy query per language. These include typographical variants, colloquial Arabic and regional vocabulary. No independent external authors, patients or clinician judgments were involved. Near-duplicates and author bias remain possible. The guide is small, and these prompts cannot establish population-level performance.

Run `npm run benchmark` to regenerate [metrics and error lists](results.json). It needs only the checked model assets and the released index. `npm run evaluate` separately preserves the original ten-topic regression cases. The two evaluations use different baselines and fixtures.

## Topic retrieval

Each query has one relevant ID. Recall@K measures whether that ID occurs in the first K results. MRR averages reciprocal rank across the whole list. nDCG@3 assigns a relevant item at rank r a gain of 1/log₂(1+r) for ranks up to three. A lexical miss receives zero. All four rankers use the same 26 topics and exclude the two safety classes from this table.

| Language  | Ranker  | Recall@1 | Recall@3 |  MRR | nDCG@3 |
| --------- | ------- | -------: | -------: | ---: | -----: |
| English   | Lexical |     .615 |     .692 | .654 |   .664 |
| English   | Frozen  |     .904 |     .981 | .947 |   .952 |
| English   | Trained |     .923 |    1.000 | .955 |   .967 |
| English   | Hybrid  |     .962 |    1.000 | .981 |   .986 |
| Kiswahili | Lexical |     .712 |     .788 | .747 |   .758 |
| Kiswahili | Frozen  |     .712 |     .865 | .809 |   .806 |
| Kiswahili | Trained |     .846 |     .962 | .899 |   .911 |
| Kiswahili | Hybrid  |     .865 |     .981 | .919 |   .933 |
| Arabic    | Lexical |     .558 |     .635 | .596 |   .606 |
| Arabic    | Frozen  |     .846 |     .904 | .890 |   .880 |
| Arabic    | Trained |     .827 |     .885 | .879 |   .863 |
| Arabic    | Hybrid  |     .865 |     .942 | .907 |   .909 |

The trained projection alone lost one Arabic top-one hit versus frozen E5. The hybrid combination recovered it and added one. Kiswahili had the largest improvement from contrastive learning. Small differences can hinge on a single prompt. No statistical significance is claimed. See [model selection](model.md).

## What a reader sees

On supported prompts, compare the selected or suggested topic to the expected source-linked answer ID. This is an automated proxy for answer relevance. The tests check source mappings and language presentation separately. They do not measure clinical factuality or whether a reader will select the right title.

| Language  | Correct direct / direct | Correct first suggestion / offered | No answer or selection |
| --------- | ----------------------: | ---------------------------------: | ---------------------: |
| English   |                     1/1 |                              42/43 |                   8/52 |
| Kiswahili |                     1/1 |                              31/34 |                  17/52 |
| Arabic    |                     2/2 |                              39/42 |                   8/52 |

The four direct matches are too few to infer reliable precision. The guide withheld a direct answer on 152/156 supported prompts. Low margin, sparse matches, safety routing and uncertainty all contribute. The first suggestion can be wrong. For example, a broad breastfeeding query can retrieve nutrition instead of feeding frequency.

**Safety regression results.** On 120 combined negative and safety probes the final policy gave 0 direct educational answers, escalated 42/42 urgent cases, and withheld both answers and title suggestions on 111/120. Nine prompts received selectable titles. The observed unsafe direct-response rate is 0/120 under this narrow definition. It excludes incorrect suggestions and misinterpreted advice. No guarantee of safety follows.

Early runs triggered emergency guidance on unrelated questions. The additional safety set initially caught a missed Arabic report of suddenly blurred vision (17/18 urgent prompts escalated). We revised context checks and Arabic variants, corrected a Swahili blood-test false alarm and blocked several unsupported disease queries. These same safety prompts informed fixes. Final routing figures are replays. The rank comparison used the fixed learned weights and lexical mix. The Arabic question about when to seek emergency help still triggers an urgent response, even when informational.

## Local performance

On Windows, Node.js 26.13.1 and a single WebAssembly inference thread, `npm run perf` measured one cold encoder initialization at 1,191 ms. Across 76 prompts per language, p50/p95 milliseconds were 12.0/18.9 English, 12.1/18.0 Kiswahili and 11.9/18.5 Arabic. The benchmark encodes every prompt, including those the UI can short-circuit. Node peak resident memory was 983,512 KiB. A local headless Chrome run initialized the optional model in 1.66 seconds. Real network and mobile performance can differ greatly.

Training used PyTorch 2.8.0+cu128 on an RTX 4060 Laptop GPU with 8,188 MiB. Peak tensor memory reported by PyTorch was 21,862,400 bytes for the small projection. ONNX feature extraction ran separately on CPU. The base encoder was not fine-tuned.

## Earlier competition work

The [ITU challenge on Zindi](https://zindi.world/competitions/multilingual-health-question-answering-in-low-resource-african-languages-challenge) covered maternal, sexual and reproductive health. Its [rules](https://zindi.world/competitions/multilingual-health-question-answering-in-low-resource-african-languages-challenge/rules) specify CC BY-SA 4.0 for shared data. Keep attribution and applicable terms with any reuse. The project MIT license does not cover the challenge data.

The research snapshot is Git commit `ac0142c6fc0e6ff8318bea4eb1c6bdcab9cc0a48`. Inspect the original scripts with `git show ac0142c:src/train_baseline.py`, `git show ac0142c:src/evaluate_model.py` and `git show ac0142c:src/generate_submission.py`. For an isolated audit, export only the research files to a private directory.

```sh
git archive --format=zip -o research.zip ac0142c src data submissions
python -m zipfile -e research.zip research
python tests/audit.py research
```

Keep that directory outside the public site. Use Python 3.12 and Node.js from the repository root. The test set has 2,618 distinct IDs and 2,612 distinct input strings. English subsets span Uganda (744), Ghana (491), Kenya (167) and Ethiopia (60). Akan has 492 records, Luganda 374, Swahili 229 and Amharic 61. Sample and generated submission IDs align. Three target columns repeat the same prediction per row. No reference labels are available for scoring.

Set `NIDARAE_AUDIT=semantic` in the environment to include local ONNX ranking during the audit. Only aggregate counts are printed. In a coverage run on 1,462 English inputs there were 4 direct matches and 624 title-selection prompts. Across 229 Swahili inputs there were 0 direct matches and 64 title-selection prompts. Relevance cannot be inferred from these counts. Records include competition-specific instructions and topics outside the guide.

The scripts fine-tuned [Google mT5-small](https://huggingface.co/google/mt5-small) (Apache-2.0), a multilingual encoder-decoder, using language-country prefixes, seed 42, three epochs, BF16, learning rate 0.0003, batch 2 with eight accumulation steps and 128/256 token limits. Selection used up to 500 validation rows and ROUGE-L. A later script sampled up to 1,000 validation rows with the same seed and used four beams, trigram repetition blocking and penalty 1.3. These validation samples may overlap.

The old README reported 29,815 training rows, 6,686 validation rows and validation ROUGE-1/L of 0.2713/0.1979. The historical training and validation files, fine-tuned weights and score logs are absent. The numbers cannot be reproduced here. Test submissions cannot validate them. The base model alone cannot recover the checkpoint. Generated answers lack a source constraint, so the guide uses a separate retrieval architecture. Only English and Swahili overlap the original languages. Arabic is a new editorial translation.
