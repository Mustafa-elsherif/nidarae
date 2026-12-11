# Search and research notes

## Method

Run `npm run evaluate` from the root. No training, random sampling or external services are involved. The language selector chooses both the UI and the search vocabulary. There is no automatic translation or language detection. Mixed-language safety cues can still interrupt a search.

The index uses unique tokens, Unicode decomposition, mark removal, case folding and Arabic letter normalization. Common words are removed. A matching token contributes 1 + ln((1 + document count) / (1 + document frequency)). The sum is divided by the square root of the topic vocabulary size. Direct answers require every remaining term to match one topic and no competing topic to match. Some generic terms and infection queries have extra constraints. Scores describe lexical overlap only.

The baseline counts raw normalized title overlaps and breaks ties by library order. It has no synonym expansion or safety checks. Comparing it on supported prompts measures topic selection only.

## Findings

- Development suite in `tests/evaluate.js` — 26 supported prompts in each language, 26 correct per language versus 16 for the baseline. Each language also passed 8 urgent, 3 personal-care and 4 unsupported probes. These examples informed implementation. Early failures included an Arabic self-harm phrase, Unicode word boundaries and an English substring collision in “benefits”.
- Follow-up set in `tests/challenge.js` — one new phrasing per topic per language after direct retrieval was fixed. Direct hits were 6 English, 6 Swahili and 5 Arabic. Baseline hits were 6, 6 and 8 respectively. All 13 misses were abstentions. All 15 additional routing probes matched their labels.
- Examples of missed wording include “visible sores”, “baada ya kujifungua” and “لماذا”. Strict token coverage rejects unfamiliar words. Arabic clitics and dialects remain difficult.
- A subsequent interface change offered up to two related titles with at least 20% term coverage on an unknown result. On replay the intended title appeared in 4/4 English, 4/4 Swahili and 5/5 Arabic abstentions. These prompts informed the change. Selecting a title requires a user action. This replay does not establish independent recall.
- The script also measures mean warm search time over 10,000 short coffee queries per language with Node's monotonic timer. This excludes rendering and network time.

These are synthetic checks by the implementer. There is no clinical evaluation, independent annotator, population sample or evidence of generalization. Topic IDs and source mapping are tested separately from medical accuracy. Further evaluation should include native speakers, clinicians, regional terminology, unseen ambiguity and emergency false negatives.

## Earlier competition work

The [ITU challenge on Zindi](https://zindi.world/competitions/multilingual-health-question-answering-in-low-resource-african-languages-challenge) covered maternal, sexual and reproductive health. Its [rules](https://zindi.world/competitions/multilingual-health-question-answering-in-low-resource-african-languages-challenge/rules) specify CC BY-SA 4.0 for shared data. Keep attribution and applicable terms with any reuse. The project MIT license does not cover the challenge data.

The research snapshot is Git commit `ac0142c6fc0e6ff8318bea4eb1c6bdcab9cc0a48`. Inspect the original scripts with `git show ac0142c:src/train_baseline.py`, `git show ac0142c:src/evaluate_model.py` and `git show ac0142c:src/generate_submission.py`. For an isolated audit, export only the research files to a private directory.

```sh
git archive --format=zip -o research.zip ac0142c src data submissions
python -m zipfile -e research.zip research
python tests/audit.py research
```

Keep that directory outside the public site. Use Python 3.12 and Node.js from the repository root. The test set has 2,618 distinct IDs and 2,612 distinct input strings. English subsets span Uganda (744), Ghana (491), Kenya (167) and Ethiopia (60). Akan has 492 records, Luganda 374, Swahili 229 and Amharic 61. Sample and generated submission IDs align. Three target columns repeat the same prediction per row. No reference labels are available for scoring.

The audit also runs the original input strings through the current guide locally. No raw questions are logged. Of 1,462 English inputs, 4 led to a direct answer, 1,270 had no clear match, 126 triggered professional-care guidance, 58 triggered urgent guidance and 4 exceeded the input limit or were invalid. Of 229 Swahili inputs, 204 had no clear match, 20 triggered professional-care guidance and 5 triggered urgent guidance. None received a direct answer. These counts measure coverage, not clinical accuracy or urgency. Challenge instructions, vocabulary and scope extend far beyond the ten guide questions. This is why navigation by topic remains available alongside search.

The scripts fine-tuned [Google mT5-small](https://huggingface.co/google/mt5-small) (Apache-2.0), a multilingual encoder-decoder, using language-country prefixes, seed 42, three epochs, BF16, learning rate 0.0003, batch 2 with eight accumulation steps and 128/256 token limits. Selection used up to 500 validation rows and ROUGE-L. A later script sampled up to 1,000 validation rows with the same seed and used four beams, trigram repetition blocking and penalty 1.3. These validation samples may overlap.

The old README reported 29,815 training rows, 6,686 validation rows and validation ROUGE-1/L of 0.2713/0.1979. The historical training and validation files, fine-tuned weights and score logs are absent. The numbers cannot be reproduced here. Test submissions cannot validate them. The base model alone cannot recover the checkpoint. Generated answers lack a source constraint, so the guide uses a separate retrieval architecture. Only English and Swahili overlap the original languages. Arabic is a new editorial translation.
