import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateEligibility, BENEFITS } from '../app.js';

test('returns all benefits with perCapita calculation', () => {
  const res = evaluateEligibility({ familyIncome: 1000, familyMembers: 4, hasCadUnico: true });
  assert.equal(res.length, BENEFITS.length);
  assert.equal(res[0].perCapita, 250);
  assert.equal(res[0].readyToApply, true);
});

test('marks falta CadUnico when hasCadUnico is false', () => {
  const res = evaluateEligibility({ familyIncome: 600, familyMembers: 4, hasCadUnico: false });
  assert.equal(res[0].eligibleByIncome, true);
  assert.equal(res[0].readyToApply, false);
});

test('throws on invalid familyMembers', () => {
  assert.throws(() => evaluateEligibility({ familyIncome: 1000, familyMembers: 0, hasCadUnico: true }));
});
