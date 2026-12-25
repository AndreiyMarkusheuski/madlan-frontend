// A synthetic, already ordered response; these are not live listings or computed rankings.
export const fixtures = [
  { id: 'TEST-001', city: 'חולון', type: 'דירה', priceNis: 1725000, rooms: 2, areaSqm: 55, recommendation: { rank: 1, reason: 'מחיר נמוך בקבוצת הדוגמאות המלאה.' } },
  { id: 'TEST-002', city: 'חולון', type: 'דירה', priceNis: 1775000, rooms: 2.5, areaSqm: 56, recommendation: { rank: 2, reason: 'מחיר שני בקבוצת הדוגמאות המלאה.' } },
  { id: 'TEST-003', city: 'חולון', type: 'דירה', priceNis: 1825000, rooms: 3, areaSqm: 57, recommendation: { rank: 3, reason: 'מחיר שלישי בקבוצת הדוגמאות המלאה.' } },
  ...Array.from({ length: 9 }, (_, index) => ({ id: `TEST-${String(index + 4).padStart(3, '0')}`, city: 'חולון', type: 'דירה', priceNis: 1875000 + index * 50000, rooms: 2 + (index % 3) * 0.5, areaSqm: 58 + index, recommendation: null })),
];
