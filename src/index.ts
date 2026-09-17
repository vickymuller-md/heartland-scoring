/**
 * heartland-scoring — public API barrel
 *
 * HEARTLAND Risk Score Engine for rural heart failure management.
 * Source: Protocol v3.3, Cureus publication (DOI 10.5281/zenodo.19101219).
 *
 * Core scoring is dependency-free. Zod validation (riskInputSchema) is
 * available via an optional peer dependency on `zod`.
 */

export { calculateRiskScore, classifyTier } from './engine.js';
export {
  RISK_VARIABLES,
  TIER_THRESHOLDS,
  CARE_PATHWAYS,
  TIER_COLORS,
  COMPARISON_TABLE_DATA,
} from './constants.js';
export type { RiskVariable } from './constants.js';
export type {
  RiskInput,
  RiskTier,
  RiskResult,
  CarePathway,
  ScoreBreakdown,
} from './types.js';
export { riskInputSchema } from './schema.js';
export type { RiskInputForm, RiskInputFormInput } from './schema.js';
