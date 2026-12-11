# Nidarae 0.2.0 — Local multilingual retrieval preview

Search 26 guide questions across five sections in English, Kiswahili and Arabic. The optional semantic mode combines quantized multilingual E5 with a contrastively trained projection and lexical ranking. Related titles require a reader selection. The earlier low-bandwidth mode remains available.

The hybrid model returned the expected topic first on 140 of 156 authored retrieval prompts. [Evaluation details](docs/evaluation.md) cover independent phrasing, abstention, failed experiments and safety regressions.

Install with Node.js 24 or 26 and follow the [README](README.md). The static archive includes inference assets and license notices. Serve over HTTPS with the [provided headers](docs/deployment.md). Neural mode downloads about 151 MB and may be unsuitable for constrained devices.

This educational preview has no clinical validation. Sources are in English and reflect US guidance. Medical concerns require professional care. There is no live service implied by this release candidate.

## 0.1.0

The initial local preview introduced the browser-only ten-question library, Arabic RTL support and lexical regression suite.
