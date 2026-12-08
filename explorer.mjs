export const electricityRate = 10;

export const buildingFlats = [
  { id: '4A', floor: 4, area: 1850, rent: 36000, service: 4000, units: 145, beds: 3, baths: 3, status: 'paid' },
  { id: '4B', floor: 4, area: 1620, rent: 31000, service: 3500, units: 138, beds: 3, baths: 2, status: 'partial' },
  { id: '3A', floor: 3, area: 1450, rent: 28000, service: 3500, units: 128, beds: 3, baths: 2, status: 'paid' },
  { id: '3B', floor: 3, area: 1380, rent: 25500, service: 3000, units: 115, beds: 2, baths: 2, status: 'overdue' },
  { id: '2A', floor: 2, area: 1450, rent: 26500, service: 3500, units: 119, beds: 3, baths: 2, status: 'overdue' },
  { id: '2B', floor: 2, area: 1220, rent: 22000, service: 2600, units: 0, beds: 2, baths: 2, status: 'vacant' },
  { id: '1A', floor: 1, area: 1350, rent: 24000, service: 3000, units: 104, beds: 2, baths: 2, status: 'paid' },
  { id: '1B', floor: 1, area: 1180, rent: 21000, service: 2500, units: 0, beds: 2, baths: 1, status: 'vacant' },
];

export function pickFlat(filter, selectedId) {
  const visible = filter === 'all' ? buildingFlats : buildingFlats.filter(flat => flat.status === filter);
  return { visible, selected: visible.find(flat => flat.id === selectedId) ?? visible[0] };
}

export function monthlyCharges(flat, units = flat.units) {
  const electricity = units * electricityRate;
  return { electricity, total: flat.rent + flat.service + electricity };
}
