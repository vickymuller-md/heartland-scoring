# Changelog

All notable changes to `heartland-scoring` are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.3-rc.1] — 2026-12-18 (source candidate)

- Correct the structural comparison in Table 6. Distance to care does not encode a rurality classification. Primary care feasibility awaits local testing. The Seattle survival horizons refer to the original model report.
- The ten criteria, clinical pathways, score and thresholds are unchanged.

## [1.0.2] — 2026-09-29 (candidate, unpublished)

### Fixed

- Declare Zod as required by the existing ESM/CJS entry point, matching its
  validation export; no scoring formula, threshold or export is changed.
- Separate the Cureus article, Toolkit archive and historical software DOI.
- Correct the quick-start example total to 12, matching its unchanged inputs.
- Describe ten weighted criteria with Boolean inputs and clarify that the
  existing form defaults are not a clinical missing-data policy.
- Add package-contract regressions and exhaust all 1,024 complete Boolean
  combinations against frozen weights and tier boundaries.

Existing v1.0.0/v1.0.1 tags and historical archives are not replaced. Publication
of this candidate, downstream pins and the corresponding archive are separate.

## [1.0.1] — 2026-09-16

### Changed

- Terminology aligned with the published framework: comparison table, README and
  keywords; no scoring change.
- Archival DOI updated to the current HEARTLAND Implementation Toolkit record
  ([10.5281/zenodo.19101219](https://doi.org/10.5281/zenodo.19101219)).

## [1.0.0] — 2026-04-16

### Added

- Initial release of `heartland-scoring`, extracted from the HEARTLAND Protocol
  reference application ([heartland-app](https://github.com/vickymuller-md/heartland-app)).
- `calculateRiskScore(input)` — pure scoring function. 10 binary inputs, returns
  total score (0-18), tier (`low` / `moderate` / `high`), care pathway, and
  per-variable breakdown.
- `classifyTier(score)` — standalone tier classifier.
- `RISK_VARIABLES` — 10 clinical variables with labels, points, categories.
- `TIER_THRESHOLDS` — tier score boundaries.
- `CARE_PATHWAYS` — tier-specific follow-up / monitoring / support recommendations.
- `TIER_COLORS` — optional Tailwind CSS class mapping (for consumers using Tailwind).
- `COMPARISON_TABLE_DATA` — HEARTLAND vs MAGGIC / GWTG-HF / SHFM feature comparison.
- `riskInputSchema` — Zod schema for runtime input validation (requires `zod` peer dep).
- Full TypeScript declarations (ESM + CJS dual output).
- Vitest test suite: 35 engine tests + 4 schema tests, all boundaries covered.

### Clinical source

- Protocol v3.3, Table 1 (risk variables and point values)
- Protocol v3.3, Section 1.2 (tier boundaries and care pathways)
- Published in Cureus; archived at Zenodo DOI
  [10.5281/zenodo.18566403](https://doi.org/10.5281/zenodo.18566403).

### Notes

- Core scoring is dependency-free. `zod` is an **optional** peer dependency used
  only by `riskInputSchema`; consumers who do their own validation can omit it.
- Not a medical device. See [LICENSE](./LICENSE) for the full disclaimer.
