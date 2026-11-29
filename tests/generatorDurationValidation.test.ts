import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { z } from 'zod';

// Execute the deployed validators without starting Deno's HTTP server or AI calls.
function inputSchema(generator: 'scenario' | 'injects') {
  const source = readFileSync(new URL(`../supabase/functions/generate-redteam-${generator}/index.ts`, import.meta.url), 'utf8');
  const start = source.indexOf('// Input validation schema');
  const end = generator === 'scenario'
    ? source.indexOf('// Brand-specific scenario categories', start)
    : source.indexOf('serve(async', start);
  if (start < 0 || end < 0) throw new Error('Generator validator not found');
  const name = generator === 'scenario' ? 'ScenarioInputSchema' : 'InjectsInputSchema';
  return new Function('z', `${source.slice(start, end)}; return ${name};`)(z) as z.ZodType;
}

for (const generator of ['scenario', 'injects'] as const) {
  describe(`${generator} generation duration`, () => {
    const schema = inputSchema(generator);
    const request = {
      brandName: 'Pharmacore International',
      scenario: { title: 'Forged recall notice', narrative: 'A false recall claim spreads.', severity: 'severe' },
    };
    test('accepts the four-hour hosted session', () => {
      expect(schema.safeParse({ ...request, duration: 240 }).success).toBe(true);
    });
    test('continues to accept shorter sessions', () => {
      for (const duration of [10, 20, 30, 90, 180]) {
        expect(schema.safeParse({ ...request, duration }).success).toBe(true);
      }
    });
    test('rejects lengths outside the one-to-240-minute range', () => {
      for (const duration of [0, 241, '240']) {
        expect(schema.safeParse({ ...request, duration }).success).toBe(false);
      }
    });
  });
}