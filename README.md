# Nidarae

A browser-based guide to maternal and reproductive health in English, Kiswahili and Arabic. Explore ten questions about pregnancy, breastfeeding and sexually transmitted infections. Each answer links to an English-language CDC source.

**Educational preview.** The guide cannot assess symptoms, diagnose conditions or calculate doses. It can miss emergencies. Seek immediate medical help for urgent concerns. The [CDC warning signs guide](https://www.cdc.gov/hearher/maternal-warning-signs/index.html) covers pregnancy and the year after delivery.

![English guide with a search field, urgent help link and two topic sections](docs/guide.png)

## Using the guide

Choose the language you want to search in. Type a short question or select a title. Try “coffee”, “kahawa” or “قهوة” in the matching language. If the wording is uncertain, select a suggested title or browse the full list. Follow the source link to check the original page and its scope.

[View the Arabic mobile experience](docs/arabic.png)

The guide uses US sources. Guidance can vary by location. The summaries and translations have not received clinical review. No CDC endorsement is implied.

## Run locally

Use Node.js 24 or 26 with npm. Chrome is needed for browser tests and screenshots. The site itself needs only a modern browser.

```sh
npm ci --ignore-scripts
npm start
```

Open [the local guide](http://127.0.0.1:4173/). Restart the server after edits. No account, API key, data download, GPU or model checkpoint is required.

## How it works

```mermaid
flowchart TD
  Q[Question + selected language] --> N[Unicode normalization]
  N --> S{Safety and scope checks}
  S -->|Potential danger| U[Immediate care guidance]
  S -->|Personal advice or dose| P[Refer to professional care]
  S -->|Search| R[Rank localized index]
  R -->|Unique full match| T[Fixed topic]
  R -->|Uncertain| C[Clarify or browse]
  C -->|Reader selects a title| T
  T --> A[Localized summary + source link]
```

The JavaScript search module builds a small vocabulary with document frequencies at startup. It scores word overlap with localized titles and synonyms. Safety patterns run across all three languages. Answers come from the bundled library. No text generation, server inference, telemetry or question history is involved.

## Evaluation

A separate set of 30 manually written paraphrases produced these top-one results. A simple baseline chooses the title with the most overlapping words. The guide can decline to answer.

| Language  | Baseline correct | Guide correct | Abstained | Incorrect topic |
| --------- | ---------------: | ------------: | --------: | --------------: |
| English   |             6/10 |          6/10 |         4 |               0 |
| Kiswahili |             6/10 |          6/10 |         4 |               0 |
| Arabic    |             8/10 |          5/10 |         5 |               0 |

On the broader historical challenge inputs the guide returned direct answers for only 4 of 1,462 English prompts and 0 of 229 Swahili prompts. Use keywords or the topic index for this limited collection.

The guide matched the expected route on 15 additional safety and unsupported prompts. These small, author-written checks measure routing only. [Evaluation notes](docs/evaluation.md) cover development results, failure cases, the follow-up clarification experiment and historical mT5 work.

## Verify and deploy

```sh
npm run check
npm test
npm run evaluate
npm run build
npm run browser
npm run preview
```

The check script runs JavaScript syntax checks and Prettier. Browser tests run the built files in headless Chrome, including accessibility scans, and refresh the two product screenshots. The preview command renders the social image. Run the browser suite with port 4173 free.

Deploy only `dist/`. See [hosting and release checks](docs/deployment.md), [source management](docs/evidence.md), [security and privacy](SECURITY.md) and [release notes](CHANGELOG.md).

## Credits

Maintained by [Mustafa ElSherif](https://github.com/Mustafa-elsherif). Original code is under the [MIT license](LICENSE). CDC materials and historical challenge data retain their respective terms. The shipped guide contains original summaries and source links. It does not ship challenge records or predictions.
