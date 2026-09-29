/**
 * heartland-scoring — public API barrel
 *
 * HEARTLAND Risk Score Engine for rural heart failure management.
 * Sources: Toolkit v3.3 (10.5281/zenodo.19101219);
 * underlying article: Cureus 10.7759/cureus.104817.
 *
 * The scoring functions are pure. This public entry point also exports
 * riskInputSchema and therefore requires the `zod` peer dependency at runtime.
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
