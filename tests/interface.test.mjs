import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

function component(name) {
  return readFile(
    `app/components/${name}/${name}.tsx`,
    'utf8',
  );
}

test('page contains independent recommendations and results', async () => {
  const ui = await component('Recommendations');

  assert.match(ui, /<TopRecommendations/);
  assert.match(ui, /<Results/);

  assert.match(ui, /useGetListingsQuery/);
  assert.match(ui, /useGetRecommendationsQuery/);

  assert.match(ui, /toListingResultsRequest/);
  assert.match(ui, /toListingRecommendationsRequest/);

  assert.match(ui, /נתוני הדגמה בלבד/);
});

test('recommendations use backend-provided cards', async () => {
  const ui = await component('TopRecommendations');

  assert.match(ui, /data\?\.recommendations/);
  assert.match(ui, /variant="recommended"/);
  assert.match(ui, /<ListingCard/);
  assert.match(ui, /onRetry/);

  assert.doesNotMatch(
    ui,
    /aiAnalysis|advantages|warnings/,
  );
});

test('listing cards provide score and expandable details', async () => {
  const ui = await component('ListingCard');

  assert.match(ui, /<Score listing=\{listing\}/);
  assert.match(ui, /<MarketComparison/);
  assert.match(ui, /<details/);

  assert.match(ui, /פרטי הנכס/);
  assert.match(ui, /השוואה לעסקאות/);

  assert.match(ui, /recommendation\.rank/);
  assert.match(ui, /recommendation\.reason/);
});

test('market comparison uses actual comparison scope', async () => {
  const ui = await component('MarketComparison');

  assert.match(ui, /getComparisonScope/);
  assert.match(ui, /getComparisonToleranceLabel/);
  assert.match(ui, /getComparisonUnavailableLabel/);
  assert.match(ui, /getComparisonLimitations/);
});

test('score supports city-level comparisons', async () => {
  const ui = await component('Score');

  assert.match(ui, /city:/);
  assert.match(ui, /getComparisonScope/);
  assert.match(ui, /comparisonScore/);
  assert.match(ui, /priceScore/);
  assert.match(ui, /role="tooltip"/);
});

test('filters provide reusable room and property controls', async () => {
  const filters = await component('Filters');
  const rooms = await component('RoomsFilter');
  const propertyTypes = await component(
    'PropertyTypesFilter',
  );

  assert.match(filters, /<RoomsFilter/);
  assert.match(filters, /<PropertyTypesFilter/);

  assert.match(rooms, /<MultiSelect/);
  assert.match(propertyTypes, /<MultiSelect/);
});

test('numeric inputs preserve text for validation', async () => {
  const filters = await component('Filters');
  const input = await component('Input');

  assert.doesNotMatch(filters, /type="number"/);
  assert.match(filters, /inputMode="numeric"/);
  assert.match(input, /value=\{value\}/);
});