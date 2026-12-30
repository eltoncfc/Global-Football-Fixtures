import assert from "node:assert/strict";
import { test } from "node:test";
import { cosineSimilarity } from "./cosineSimilarity.mts";

const examples = [
  { label: "vetores idênticos", left: [3, 4], right: [3, 4], expected: 1 },
  { label: "vetores perpendiculares", left: [1, 1], right: [-1, 1], expected: 0 },
  { label: "vetores opostos", left: [3, 4], right: [-3, -4], expected: -1 },
  { label: "magnitudes extremas", left: [Number.MAX_VALUE], right: [Number.MIN_VALUE], expected: 1 },
];

for (const { label, left, right, expected } of examples) {
  test(label, () => {
    const actual = cosineSimilarity(left, right);
    assert.ok(Math.abs(actual - expected) < 1e-12, `Esperado ${expected}, obtido ${actual}.`);
  });
}

const invalidExamples = [
  { label: "vetor vazio", left: [], right: [1], reason: /pelo menos um valor/ },
  { label: "dimensões diferentes", left: [1], right: [1, 2], reason: /mesma dimensão/ },
  { label: "valor NaN", left: [NaN], right: [1], reason: /finitos/ },
  { label: "valor infinito", left: [1], right: [Infinity], reason: /finitos/ },
  { label: "magnitude zero", left: [1, 2], right: [0, 0], reason: /magnitude zero/ },
];

for (const { label, left, right, reason } of invalidExamples) {
  test(`rejeita ${label}`, () => {
    assert.throws(() => cosineSimilarity(left, right), reason);
    assert.throws(() => cosineSimilarity(right, left), reason);
  });
}
