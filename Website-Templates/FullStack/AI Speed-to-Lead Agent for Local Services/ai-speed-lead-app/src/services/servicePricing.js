export const SERVICE_CATALOG = [
  { label: 'HVAC service', words: ['ac', 'air conditioner', 'air conditioning', 'hvac', 'cooling', 'heater', 'furnace'], min: 25000, max: 250000 },
  { label: 'Plumbing service', words: ['leak', 'pipe', 'plumb', 'drain', 'toilet', 'water heater'], min: 15000, max: 200000 },
  { label: 'Electrical service', words: ['electric', 'wiring', 'breaker', 'outlet', 'power'], min: 15000, max: 180000 },
  { label: 'Roofing service', words: ['roof', 'gutter', 'shingle'], min: 50000, max: 800000 },
  { label: 'Cleaning service', words: ['clean', 'cleaning'], min: 15000, max: 100000 },
  { label: 'Garage door service', words: ['garage door'], min: 25000, max: 250000 },
  { label: 'Pest control service', words: ['pest', 'termite', 'exterminat'], min: 20000, max: 120000 },
  { label: 'Lawn care service', words: ['lawn', 'landscap', 'mowing', 'garden'], min: 15000, max: 80000 },
  { label: 'Locksmith service', words: ['locksmith', 'lockout', 'rekey', 'deadbolt'], min: 15000, max: 75000 },
  { label: 'Handyman service', words: ['handyman', 'drywall', 'shelving', 'furniture assembly'], min: 20000, max: 200000 },
  { label: 'Appliance repair service', words: ['appliance', 'refrigerator', 'dishwasher', 'washing machine', 'dryer'], min: 15000, max: 150000 },
  { label: 'Painting service', words: ['paint', 'painting'], min: 50000, max: 600000 },
  { label: 'Pool service', words: ['pool', 'swimming pool'], min: 15000, max: 100000 },
];

export const DEFAULT_SERVICE_PRICES = Object.fromEntries(
  SERVICE_CATALOG.map(({ label, min, max }) => [label, { min, max }])
);

export const findServiceLabel = (serviceText = '') => {
  const normalized = String(serviceText).toLowerCase();
  return SERVICE_CATALOG.find(({ words }) => words.some((word) => {
    if (word.length <= 3) return new RegExp(`\\b${word}\\b`).test(normalized);
    return normalized.includes(word);
  }))?.label || '';
};
