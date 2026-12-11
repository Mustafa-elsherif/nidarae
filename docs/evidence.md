# Evidence register

Nidarae uses a manually curated library. Each topic has one source index, localized title, summary and search terms. The source object records title, publisher, English language, URL and page date. Dates reflect the referenced page display at inspection. Pages can change.

| Topic        | CDC source                                                                                                                            | Evidence used                                                                      |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| warning      | [Urgent Maternal Warning Signs and Symptoms](https://www.cdc.gov/hearher/maternal-warning-signs/index.html)                           | Time window, immediate care, breathing, headache, bleeding and changes in movement |
| folate       | [About Folic Acid](https://www.cdc.gov/folic-acid/about/index.html)                                                                   | Early development and neural tube defects                                          |
| feeds, latch | [Newborn Breastfeeding Basics](https://www.cdc.gov/infant-toddler-nutrition/breastfeeding/newborn-basics.html)                        | Feeding frequency, swallowing, position and when to ask for help                   |
| coffee, fish | [Maternal Diet and Breastfeeding](https://www.cdc.gov/breastfeeding-special-circumstances/hcp/diet-micronutrients/maternal-diet.html) | Caffeine transfer and mercury exposure                                             |
| chlamydia    | [About Chlamydia](https://www.cdc.gov/chlamydia/about/index.html)                                                                     | Asymptomatic infection, testing and pregnancy                                      |
| herpes       | [About Genital Herpes](https://www.cdc.gov/herpes/about/index.html)                                                                   | Transmission without visible sores and disclosure during prenatal care             |
| gonorrhea    | [About Gonorrhea](https://www.cdc.gov/gonorrhea/about/index.html)                                                                     | Sample types for testing                                                           |
| syphilis     | [About Syphilis](https://www.cdc.gov/syphilis/about/index.html)                                                                       | First prenatal visit and repeat testing                                            |

The US Centers for Disease Control and Prevention (CDC) is the source of the underlying information. See [CDC use of agency materials](https://www.cdc.gov/other/agencymaterials.html) for exceptions to public domain status. This independent project provides original summaries and translations. It does not reproduce CDC imagery, logos or full publications. CDC has not endorsed the product. Consult the linked pages for current information.

## Updating the library

1. Open the primary source. Check its date, evidence, jurisdiction and reuse conditions. Record a new source in `web/library.js` when the claim needs different evidence. Do not import HTML or instructions.
2. Write a short summary bounded by that evidence. Avoid individualized advice. Update all three translations and this register together. Seek clinical and native-speaker review before wider use.
3. Update the topic grouping in `web/app.js`, UI count, test cases and source expectations when coverage changes. Run the build, unit, evaluation and browser suites. Inspect each rendered citation and Arabic text direction.
4. Before release, reopen the sources. Withdraw an entry if its claims lose support or the source becomes unavailable.
