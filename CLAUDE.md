# heartland-scoring — npm package

## Parent Project

Subproject of `~/NIW-project/`. Part of the HEARTLAND Protocol ecosystem for the EB-2 NIW petition of Vicky Muller Ferreira, MD.

## Purpose

The HEARTLAND risk scoring engine extracted as a standalone, zero-dependency TypeScript npm package. Any developer, EHR vendor, or research institution can `npm install heartland-scoring` and compute risk tiers programmatically — without adopting the full app.

## NIW Role

- **Prong 2**: modular, reusable engineering — not just a monolithic app
- **Prong 3**: enables third-party integration (EHRs, research tools, other clinical apps)
- **Evidence**: npm weekly download count as traction metric

## Source Code

Engine already exists in the heartland-app at:
- `~/NIW-project/heartland-app/lib/risk-score/engine.ts` — scoring logic
- `~/NIW-project/heartland-app/lib/risk-score/constants.ts` — variable weights, thresholds
- `~/NIW-project/heartland-app/lib/risk-score/types.ts` — TypeScript interfaces
- `~/NIW-project/heartland-app/lib/risk-score/schema.ts` — Zod validation
- `~/NIW-project/heartland-app/tests/risk-score/engine.test.ts` — existing tests

Extract, refactor for standalone use, add README with clinical documentation, publish.

## Stack

- **Language**: TypeScript (ESM + CJS dual output)
- **Build**: tsup (fast, zero-config bundler for npm packages)
- **Test**: vitest
- **Publish**: npm (npmjs.com) under `heartland-scoring`
- **Validation**: Zod (optional peer dependency)

## Package API (target)

```typescript
import { computeHeartlandScore, type HeartlandInput, type HeartlandResult } from 'heartland-scoring';

const result: HeartlandResult = computeHeartlandScore({
  age_over_65: true,
  hf_hospitalization_past_year: true,
  egfr_below_45: false,
  elevated_natriuretic_peptide: true,
  sbp_below_100: false,
  diabetes: true,
  lvef_below_35: true,
  ckm_stage_3_or_4: false,
  distance_to_cardiology_over_50mi: true,
  low_social_support: true,
});

// result.score: number (0-10)
// result.tier: 'low' | 'moderate' | 'high' | 'very-high'
// result.pathway: string (recommended care pathway description)
// result.variables: { name, value, contributed }[]
```

## Features

- `computeHeartlandScore(input)` — main scoring function
- `validateInput(input)` — Zod-based validation with human-readable errors
- `getTierThresholds()` — returns the tier cutoff values
- `getVariableDefinitions()` — returns clinical descriptions of each variable
- Full TypeScript types exported
- Zero runtime dependencies (Zod as optional peer dep for validation)
- ESM + CJS dual output
- Tree-shakeable

## DOI Strategy

- GitHub repo: `vickymuller-md/heartland-scoring` (public)
- Zenodo DOI via GitHub integration (same pattern as heartland-app)
- `.zenodo.json` at repo root

## Rules

- English only
- Clinical text in variable descriptions must match published protocol exactly
- Zero runtime dependencies in core (Zod optional)
- 100% test coverage on scoring logic
- Semantic versioning (start at 1.0.0)
- Author: Vicky Muller Ferreira, MD
- License: MIT

## Execution Plan

### Session 1 (single session)
1. Init package: `npm init`, tsconfig, tsup config, vitest
2. Copy + refactor engine.ts, constants.ts, types.ts from heartland-app
3. Remove app-specific imports (Supabase, Next.js, etc.)
4. Add comprehensive tests (ported from heartland-app + new edge cases)
5. Add README with clinical documentation, usage examples, API reference
6. Add LICENSE (MIT) + .zenodo.json
7. Build + test
8. `npm publish`
9. Push to vickymuller-md/heartland-scoring
10. Create release → Zenodo DOI

## Timeline

1 session estimated.
