import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initialState, updateFilters, submitFilters, reset, changePage } from '../app/components/demo-state.mjs';

test('response pages preserve global recommendations and unique listing order', () => {
  let state = initialState();
  assert.equal(state.response.items.length, 10);
  assert.equal(state.response.total, 12);
  assert.deepEqual(state.response.items.slice(0, 3).map(item => item.recommendation?.rank), [1, 2, 3]);
  const first = state.response.items.map(item => item.id);
  state = changePage(state, 2);
  assert.equal(state.response.items.length, 2);
  assert.equal(new Set([...first, ...state.response.items.map(item => item.id)]).size, 12);
  assert.ok(state.response.items.every(item => item.recommendation === null));
});

test('filters reset pagination, retain wishes and reject invalid input without losing results', () => {
  let state = changePage(initialState(), 2);
  state = submitFilters(updateFilters(state, { city: 'עיר אחרת', wishes: 'חניה' }));
  assert.equal(state.response.page, 1);
  assert.equal(state.response.total, 0);
  assert.equal(state.active.wishes, 'חניה');
  state = submitFilters(updateFilters(state, { maxPrice: '0' }));
  assert.ok(state.error);
  assert.equal(state.response.total, 0);
  state = reset();
  assert.equal(state.form.wishes, '');
  assert.equal(state.response.page, 1);
});

test('changed filters do not reuse stale global ranks', () => {
  const state = submitFilters(updateFilters(initialState(), { rooms: ['2.5'] }));
  assert.ok(state.response.items.length > 0);
  assert.ok(state.response.items.every(item => item.recommendation === null));
});

test('wishes alone do not change recommendations; changed filters disclose unavailable recommendations', () => {
  const wishesOnly = submitFilters(updateFilters(initialState(), { wishes: 'חניה' }));
  assert.deepEqual(wishesOnly.response.items.slice(0, 3).map(item => item.recommendation?.rank), [1, 2, 3]);
  assert.equal(wishesOnly.response.recommendationsAvailable, true);
  const filtered = submitFilters(updateFilters(initialState(), { rooms: ['2.5'] }));
  assert.equal(filtered.response.recommendationsAvailable, false);
  assert.ok(filtered.response.items.every(item => item.recommendation === null));
  assert.equal(changePage(filtered, 2).response.recommendationsAvailable, false);
});

test('room selections and inclusive price bounds filter the fixture and reset the page', () => {
  const state = submitFilters(updateFilters(changePage(initialState(), 2), { rooms: ['2', '3'], minPrice: '1775000', maxPrice: '1875000' }));
  assert.equal(state.response.page, 1);
  assert.deepEqual(state.response.items.map(item => item.id), ['TEST-003', 'TEST-004']);
});

test('rejects reversed price bounds without replacing applied results', () => {
  const initial = initialState();
  const state = submitFilters(updateFilters(initial, { minPrice: '2000000', maxPrice: '1000000' }));
  assert.ok(state.error);
  assert.equal(state.response, initial.response);
});


test('selecting only 2.5 rooms returns only matching listings', () => {
  const state = submitFilters(updateFilters(initialState(), { rooms: ['2.5'] }));
  assert.ok(state.response.total > 0);
  assert.ok(state.response.items.every(item => item.rooms === 2.5));
  assert.equal(state.error, '');
  assert.ok(!('minRooms' in state.form) && !('maxRooms' in state.form) && !('budget' in state.form));
});

test('malformed minimum price is rejected and leaves applied results unchanged', () => {
  const initial = initialState();
  for (const value of ['1e', '-', '  ', '1.5']) {
    const state = submitFilters(updateFilters(initial, { minPrice: value }));
    assert.ok(state.error, value);
    assert.equal(state.response, initial.response);
  }
});


test('area bounds are inclusive and reset the page', () => {
  const state = submitFilters(updateFilters(changePage(initialState(), 2), { minArea: '56', maxArea: '58' }));
  assert.equal(state.response.page, 1);
  assert.deepEqual(state.response.items.map(item => item.id), ['TEST-002', 'TEST-003', 'TEST-004']);
  assert.equal(state.response.recommendationsAvailable, false);
});

test('invalid area bounds preserve applied results and reset clears area', () => {
  const initial = initialState();
  for (const fields of [{minArea: '1e'}, {maxArea: '0'}, {minArea: '60', maxArea: '50'}]) {
    const state = submitFilters(updateFilters(initial, fields));
    assert.ok(state.error);
    assert.equal(state.response, initial.response);
  }
  assert.equal(reset().form.minArea, '');
  assert.equal(reset().form.maxArea, '');
});
