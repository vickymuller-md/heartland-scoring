import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { calculateRiskScore, classifyTier, riskInputSchema } from '../src/index.js';
import type { RiskInput } from '../src/types.js';

const file = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');
const manifest = JSON.parse(file('../package.json'));
const criteria: [keyof RiskInput, number][] = [
  ['ageOver75', 2], ['priorHfHospitalization', 3], ['egfrBelow45', 2], ['elevatedNatriuretic', 2], ['sbpBelow100', 2],
  ['diabetes', 1], ['lvefBelow30', 2], ['ckmStage3or4', 2], ['distanceOver50Miles', 1], ['livesAloneOrLimitedSupport', 1],
];
describe('published package contract', () => {
  it('declares the validation library required by both main module formats', () => {
    expect(manifest.peerDependencies.zod).toBe('^4');
    expect(manifest.peerDependenciesMeta?.zod?.optional).not.toBe(true);
  });
  it('separates article, toolkit and historical software archive identities', () => {
    const readme = file('../README.md');
    expect(readme).toContain('10.7759/cureus.104817');
    expect(readme).toContain('10.5281/zenodo.19101219');
    expect(readme).toContain('10.5281/zenodo.19634995');
    expect(readme).toContain('v1.0.0');
    expect(readme).not.toContain('Zod is an **optional peer dependency**');
  });
  it('identifies the correct article in the main module header', () => {
    expect(file('../src/index.ts')).toContain('Cureus 10.7759/cureus.104817');
    expect(file('../src/index.ts')).not.toContain('Cureus publication (DOI 10.5281');
    expect(file('../src/schema.ts')).not.toContain('avoid installing');
  });
  it('keeps candidate manifest, lock and changelog versions consistent', () => {
    const lock = JSON.parse(file('../package-lock.json'));
    expect(lock.version).toBe(manifest.version); expect(lock.packages[''].version).toBe(manifest.version);
    expect(lock.packages[''].peerDependenciesMeta?.zod?.optional).not.toBe(true);
    expect(file('../CHANGELOG.md')).toContain(`## [${manifest.version}]`);
  });
  it('exports scoring and validation through the documented public barrel', () => {
    expect(calculateRiskScore(riskInputSchema.parse({})).totalScore).toBe(0);
    expect(classifyTier(18)).toBe('high');
  });
  it('keeps the documented quick-start result consistent with its exact Boolean inputs', () => {
    const readme = file('../README.md'), example = readme.match(/const result = calculateRiskScore\(\{([\s\S]*?)\}\)/)![1];
    const entries = [...example.matchAll(/(\w+): (true|false),/g)].map((match) => [match[1], match[2] === 'true']);
    expect(entries).toHaveLength(10);
    const input = riskInputSchema.strict().parse(Object.fromEntries(entries));
    const documented = Number(readme.match(/console\.log\(result\.totalScore\);\s*\/\/ (\d+)/)![1]);
    expect(calculateRiskScore(input).totalScore).toBe(documented);
  });
  it('preserves all 1024 complete Boolean combinations against frozen weights', () => {
    for (let mask = 0; mask < 1024; mask++) {
      const input = Object.fromEntries(criteria.map(([key], bit) => [key, Boolean(mask & (1 << bit))])) as unknown as RiskInput;
      const expected = criteria.reduce((sum, [key, weight]) => sum + (input[key] ? weight : 0), 0);
      const result = calculateRiskScore(input);
      expect(result.totalScore).toBe(expected); expect(result.maxScore).toBe(18);
      expect(result.tier).toBe(expected <= 4 ? 'low' : expected <= 8 ? 'moderate' : 'high');
      expect(result.breakdown.map((row) => row.points)).toEqual(criteria.map(([key, weight]) => input[key] ? weight : 0));
    }
  });
  it('documents rather than reinterprets legacy defaults; supplied non-Booleans are rejected', () => {
    expect(Object.values(riskInputSchema.parse({}))).toEqual(Array(10).fill(false));
    for (const [key] of criteria) for (const value of ['yes', 1, null]) expect(riskInputSchema.safeParse({ [key]: value }).success).toBe(false);
    expect(file('../README.md')).toContain('Missing inputs are not evidence of absent risk');
  });
});
