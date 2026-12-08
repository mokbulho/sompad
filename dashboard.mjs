export const sampleFlats = [
  { id: 'A-1', rent: 18000, paid: 18000 },
  { id: 'A-2', rent: 15500, paid: 0 },
  { id: 'B-1', rent: 20000, paid: 12000 },
  { id: 'B-2', rent: 16000, paid: 16000 },
];

export function rentSummary(flats) {
  const billed = flats.reduce((sum, flat) => sum + flat.rent, 0);
  const collected = flats.reduce((sum, flat) => sum + flat.paid, 0);
  const percent = billed ? Math.round(collected / billed * 100) : 0;
  return { billed, collected, outstanding: billed - collected, percent };
}

export function recordDemoPayment(flats, id) {
  return flats.map(flat => flat.id === id ? { ...flat, paid: flat.rent } : flat);
}
