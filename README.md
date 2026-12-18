# heartland-scoring

> HEARTLAND Risk Score engine — a pragmatic TypeScript implementation
> of the risk stratification heuristic from the [HEARTLAND Protocol](https://doi.org/10.5281/zenodo.19101219)
> for primary care-led heart failure management in rural and resource-limited settings.

[![CI](https://github.com/vickymuller-md/heartland-scoring/actions/workflows/ci.yml/badge.svg)](https://github.com/vickymuller-md/heartland-scoring/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Toolkit v3.3 DOI](https://img.shields.io/badge/Toolkit_v3.3_DOI-10.5281%2Fzenodo.19101219-blue)](https://doi.org/10.5281/zenodo.19101219)

**Not a medical device.** Intended for healthcare professionals as an educational
implementation-support resource. Does not provide medical diagnoses or treatment
recommendations. Not FDA-cleared, not HIPAA-certified. See [LICENSE](./LICENSE)
for the full disclaimer.

---

## Why this package?

The HEARTLAND Protocol publishes a clinical implementation toolkit for
rural heart failure management. Existing risk scores (MAGGIC, GWTG-HF, SHFM)
are prognostic and omit **distance to care** and **social support** — two
variables with robust prognostic relevance in rural US settings. HEARTLAND
represents these criteria with 10 weighted variables captured as Boolean inputs,
a 0-18 score, 3 tiers, and explicit
care pathways.

This package lets EHR vendors, clinical software platforms, research
tools, and custom dashboards compute the score programmatically without
adopting the full reference application.

## Installation

```bash
npm install heartland-scoring zod
```

Zod is a **required peer dependency** of the public entry point, which exports
`riskInputSchema` in both ESM and CJS. The scoring functions themselves are pure;
importing the package still loads its validation module. This declaration is
corrected in candidate v1.0.2 without changing weights, thresholds or exports.

## Quick start

```typescript
import { calculateRiskScore } from 'heartland-scoring';

const result = calculateRiskScore({
  ageOver75: true,
  priorHfHospitalization: true,
  egfrBelow45: false,
  elevatedNatriuretic: true,
  sbpBelow100: false,
  diabetes: true,
  lvefBelow30: true,
  ckmStage3or4: false,
  distanceOver50Miles: true,
  livesAloneOrLimitedSupport: true,
});

console.log(result.totalScore);              // 12
console.log(result.tier);                    // 'high'
console.log(result.tierLabel);               // 'High'
console.log(result.carePathway.followUp);    // 'Cardiology input before discharge; 48-hour phone follow-up'
console.log(result.breakdown);               // per-variable contribution array
```

## Risk variables (Protocol v3.3, Table 1)

| Variable | Points | Category | Key |
|-|-|-|-|
| Age ≥ 75 years | 2 | Clinical | `ageOver75` |
| Prior HF hospitalization within 6 months | 3 | Clinical | `priorHfHospitalization` |
| eGFR < 45 mL/min/1.73m² | 2 | Laboratory | `egfrBelow45` |
| BNP ≥ 500 pg/mL or NT-proBNP ≥ 1500 pg/mL | 2 | Laboratory | `elevatedNatriuretic` |
| SBP < 100 mmHg at admission | 2 | Clinical | `sbpBelow100` |
| Diabetes mellitus | 1 | Comorbidity | `diabetes` |
| LVEF < 30% | 2 | Cardiac | `lvefBelow30` |
| CKM Stage 3 or 4 | 2 | Comorbidity | `ckmStage3or4` |
| Distance to cardiology > 50 miles | 1 | Social/Geographic | `distanceOver50Miles` |
| Lives alone or limited social support | 1 | Social/Geographic | `livesAloneOrLimitedSupport` |

**Maximum score:** 18 points.

## Tiers and care pathways

| Score | Tier | Follow-up | Monitoring | Support |
|-|-|-|-|-|
| 0–4 | `low` | PCP within 14 days | Basic self-monitoring | Standard discharge |
| 5–8 | `moderate` | PCP within 7 days; 72h telehealth check | Home monitoring | Enhanced bundle |
| ≥ 9 | `high` | Cardiology input before discharge; 48h phone follow-up | CHW or equivalent support | Intensive bundle |

## API reference

### `calculateRiskScore(input: RiskInput): RiskResult`

Computes the total score, tier, care pathway, and per-variable breakdown.

### `classifyTier(score: number): RiskTier`

Maps a numeric score (0-18) to a tier (`'low'` | `'moderate'` | `'high'`).

### `RISK_VARIABLES: RiskVariable[]`

The canonical list of 10 variables with labels, point values, descriptions,
and categories. Useful for building forms and documentation programmatically.

### `TIER_THRESHOLDS: Record<RiskTier, { min: number; max: number }>`

Machine-readable tier boundaries.

### `CARE_PATHWAYS: Record<RiskTier, CarePathway>`

Full care pathway text per tier (follow-up, monitoring, support, description).

### `COMPARISON_TABLE_DATA`

The local 1.0.3-rc.1 candidate updates Table 6 for the v3.5.0-rc.1 implementation toolkit. Rurality codes contextualize access and never enter the score. The comparison does not rank feasibility. See the [original SHFM report](https://pubmed.ncbi.nlm.nih.gov/16534009/) for survival horizons. The scoring API, weights and cutoffs are unchanged.

Feature-by-feature comparison with MAGGIC, GWTG-HF, and SHFM — useful for
publications and internal justification documents.

### `TIER_COLORS` (optional, Tailwind-specific)

Tailwind CSS utility classes per tier (`bg`, `border`, `badge`, `text`). Ignore
this export if you're not using Tailwind.

### `riskInputSchema` (validation export)

Zod schema for runtime validation of a `RiskInput`. All fields default to `false`.

Missing inputs are not evidence of absent risk. These existing defaults support
the calculator's unchecked form state, not a missing-data policy. Callers must
verify that all ten criteria have been assessed before interpreting a score;
unknown clinical values must not be silently converted to negative findings.

```typescript
import { riskInputSchema } from 'heartland-scoring';

const parsed = riskInputSchema.parse({ ageOver75: true, diabetes: true });
// parsed has all 10 fields, missing ones defaulted to false
```

### TypeScript types

```typescript
import type {
  RiskInput,
  RiskTier,
  RiskResult,
  CarePathway,
  ScoreBreakdown,
  RiskVariable,
  RiskInputForm,         // z.output<typeof riskInputSchema>
  RiskInputFormInput,    // z.input<typeof riskInputSchema>
} from 'heartland-scoring';
```

## Module format

- ESM: `import { calculateRiskScore } from 'heartland-scoring'`
- CJS: `const { calculateRiskScore } = require('heartland-scoring')`
- TypeScript declarations included for both.

## Clinical source

- **Protocol**: HEARTLAND Protocol v3.3 — *Heart failure Evidence-based Access
  in Rural Treatment, Linking Advanced Network Delivery.*
- **Underlying article**: [Cureus 18(3):e104817](https://doi.org/10.7759/cureus.104817),
  also available in [PubMed Central](https://pmc.ncbi.nlm.nih.gov/articles/PMC13052364/).
- **Toolkit v3.3 archive**: [10.5281/zenodo.19101219](https://doi.org/10.5281/zenodo.19101219).
  This is the protocol archive, not the software package DOI.
- **Historical software v1.0.0 archive**: [10.5281/zenodo.19634995](https://doi.org/10.5281/zenodo.19634995).
  This does not identify candidate v1.0.2 or prove its publication.
- **Author**: Vicky Muller Ferreira, MD
  ([ORCID 0009-0009-1099-5690](https://orcid.org/0009-0009-1099-5690))
- **Reference application**: [heartland-app](https://github.com/vickymuller-md/heartland-app)

## Citation

For the historical archived software v1.0.0, cite the software record below.
For a later checkout or installed package, record its actual version and commit;
do not assign the v1.0.0 DOI to unarchived code. Cite the article separately for
the framework, without implying prospective validation.

```bibtex
@software{heartland_scoring_2026,
  author       = {Muller Ferreira, Vicky},
  title        = {heartland-scoring: Risk Score Engine for Rural
                  Heart Failure Management},
  year         = 2026,
  publisher    = {Zenodo},
  version      = {v1.0.0},
  doi          = {10.5281/zenodo.19634995},
  url          = {https://github.com/vickymuller-md/heartland-scoring}
}
```

## Status

The HEARTLAND Risk Stratification Framework is a **pragmatic heuristic** derived
from the published protocol. It has **not yet been validated against prospective
clinical outcomes data**. Formal validation is an explicit next step defined in
the research roadmap. Treat the score as implementation-support guidance, not as a
validated prognostic tool.

## Software preservation

Software Heritage snapshot (archived 2026-08-25): [`swh:1:snp:bcad7b62a3b296e9fd1074edc88e94f8f9d19319`](https://archive.softwareheritage.org/swh:1:snp:bcad7b62a3b296e9fd1074edc88e94f8f9d19319/)

This persistent SWHID identifies the repository snapshot captured on that date; archival does not imply endorsement or validation.

## License

[MIT](./LICENSE) — with an explicit "not a medical device" notice.

## Contributing

Issues and pull requests welcome at
[github.com/vickymuller-md/heartland-scoring](https://github.com/vickymuller-md/heartland-scoring).
Clinical logic changes must cite the corresponding section of Protocol v3.3 or
propose a protocol amendment.
