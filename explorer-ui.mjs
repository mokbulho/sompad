import { electricityRate, monthlyCharges, pickFlat } from './explorer.mjs';

const copy = {
  bn: {
    floor: number => `${number} তলা`, flat: id => `ফ্ল্যাট ${id}`, area: 'বর্গফুট', beds: 'শয়নকক্ষ', baths: 'বাথরুম',
    paid: 'পরিশোধিত', partial: 'আংশিক পরিশোধিত', overdue: 'বকেয়া', vacant: 'খালি',
    living: 'বসা ও খাবার ঘর', bedroom: number => `শয়নকক্ষ ${number}`, kitchen: 'রান্নাঘর', bath: number => `বাথরুম ${number}`, balcony: 'বারান্দা',
    rent: 'মাসিক ভাড়া', service: 'সার্ভিস চার্জ', electricity: 'বিদ্যুৎ', units: 'ইউনিট',
  },
  en: {
    floor: number => `Floor ${number}`, flat: id => `Flat ${id}`, area: 'sq ft', beds: 'bedrooms', baths: 'bathrooms',
    paid: 'Paid', partial: 'Partially paid', overdue: 'Overdue', vacant: 'Vacant',
    living: 'Living & dining', bedroom: number => `Bedroom ${number}`, kitchen: 'Kitchen', bath: number => `Bath ${number}`, balcony: 'Balcony',
    rent: 'Monthly rent', service: 'Service charge', electricity: 'Electricity', units: 'units',
  },
};

const explorer = document.querySelector('#explorer');
const filters = explorer.querySelector('#flat-filters');
const list = explorer.querySelector('#building-flats');
const views = explorer.querySelector('#flat-views');
const detail = explorer.querySelector('#flat-details');
const meter = detail.querySelector('#meter-units');
const announcement = detail.querySelector('#flat-announcement');
const meterOverrides = new Map();
let filter = 'all';
let selectedId = '4A';
let language = 'bn';

function renderCharges(flat) {
  const strings = copy[language];
  const number = new Intl.NumberFormat(language === 'bn' ? 'bn-BD' : 'en-BD');
  const money = amount => `৳${number.format(amount)}`;
  const units = meterOverrides.get(flat.id) ?? flat.units;
  const { electricity, total } = monthlyCharges(flat, units);
  detail.querySelector('#selected-total').textContent = money(total);
  detail.querySelector('#charge-list').innerHTML = [
    [strings.rent, money(flat.rent)],
    [strings.service, money(flat.service)],
    [`${strings.electricity} (${number.format(units)} ${strings.units} × ${money(electricityRate)})`, money(electricity)],
  ].map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('');

  const reading = `${number.format(units)} ${strings.units}`;
  detail.querySelector('#meter-reading').textContent = reading;
  meter.value = units;
  meter.setAttribute('aria-valuetext', reading);
}

export function renderExplorer(locale = language) {
  language = locale;
  const strings = copy[language];
  const number = new Intl.NumberFormat(language === 'bn' ? 'bn-BD' : 'en-BD');
  const { visible, selected } = pickFlat(filter, selectedId);
  selectedId = selected.id;

  const floors = Map.groupBy(visible, flat => flat.floor);
  list.innerHTML = [...floors].map(([floor, flats]) => `<section class="building-floor" aria-label="${strings.floor(number.format(floor))}">
    <h4>${strings.floor(number.format(floor))}</h4>
    <div class="floor-flats">${flats.map(flat => `<button type="button" class="flat-option" data-unit="${flat.id}" aria-pressed="${flat.id === selectedId}">
      <strong>${strings.flat(flat.id)}</strong><span class="status ${flat.status}">${strings[flat.status]}</span>
    </button>`).join('')}</div>
  </section>`).join('');

  detail.querySelector('#selected-floor').textContent = strings.floor(number.format(selected.floor));
  detail.querySelector('#selected-flat').textContent = strings.flat(selected.id);
  const status = detail.querySelector('#selected-status');
  status.className = `status ${selected.status}`;
  status.textContent = strings[selected.status];
  detail.querySelector('#flat-facts').innerHTML = [
    [selected.area, strings.area], [selected.beds, strings.beds], [selected.baths, strings.baths],
  ].map(([value, label]) => `<li><strong>${number.format(value)}</strong> ${label}</li>`).join('');

  const bedrooms = Array.from({ length: selected.beds }, (_, i) => `<li>${strings.bedroom(number.format(i + 1))}</li>`);
  const bathrooms = Array.from({ length: selected.baths }, (_, i) => `<li class="service-room">${strings.bath(number.format(i + 1))}</li>`);
  detail.querySelector('#floor-plan').innerHTML = `<li class="living">${strings.living}</li>` +
    bedrooms.join('') + `<li class="service-room">${strings.kitchen}</li>` +
    bathrooms.join('') + `<li class="balcony">${strings.balcony}</li>`;
  renderCharges(selected);
}

function announceSelection() {
  const flat = detail.querySelector('#selected-flat').textContent;
  const status = detail.querySelector('#selected-status').textContent;
  announcement.textContent = `${flat} · ${status}`;
}

filters.addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button || button.dataset.filter === filter) return;
  filters.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
  button.setAttribute('aria-pressed', 'true');
  filter = button.dataset.filter;
  renderExplorer();
  announceSelection();
});

list.addEventListener('click', event => {
  const button = event.target.closest('[data-unit]');
  if (!button || button.dataset.unit === selectedId) return;
  selectedId = button.dataset.unit;
  renderExplorer();
  list.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
  announceSelection();
});

views.addEventListener('click', event => {
  const button = event.target.closest('[data-view]');
  if (!button || button.getAttribute('aria-pressed') === 'true') return;
  const previous = views.querySelector('[aria-pressed="true"]');
  previous.setAttribute('aria-pressed', 'false');
  detail.querySelector(`#${previous.getAttribute('aria-controls')}`).hidden = true;
  button.setAttribute('aria-pressed', 'true');
  detail.querySelector(`#${button.getAttribute('aria-controls')}`).hidden = false;
});

meter.addEventListener('input', () => {
  meterOverrides.set(selectedId, meter.valueAsNumber);
  renderCharges(pickFlat(filter, selectedId).selected);
});
