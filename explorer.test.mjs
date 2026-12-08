import assert from 'node:assert/strict';
import test from 'node:test';
import { buildingFlats, pickFlat, monthlyCharges } from './explorer.mjs';

test('the initial flat has its sample details before any interaction', () => {
  const { visible, selected } = pickFlat('all', '4A');
  assert.equal(visible.length, 8);
  assert.equal(selected.area, 1850);
  assert.equal(monthlyCharges(selected).total, 41450);
});

test('a filter keeps a matching selection and otherwise selects a visible flat', () => {
  assert.equal(pickFlat('paid', '3A').selected.id, '3A');
  const { visible, selected } = pickFlat('vacant', '3A');
  assert.equal(selected.id, '2B');
  assert.ok(visible.every(flat => flat.status === 'vacant'));
});

test('meter changes affect electricity and monthly total without modifying sample data', () => {
  const flat = buildingFlats.find(item => item.id === '4A');
  assert.deepEqual(monthlyCharges(flat, 250), { electricity: 2500, total: 42500 });
  assert.equal(flat.units, 145);
});
