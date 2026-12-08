import { sampleFlats, rentSummary, recordDemoPayment } from './dashboard.mjs';
import { renderExplorer } from './explorer-ui.mjs';

const labels = {
  bn: { flat: 'ফ্ল্যাট', paid: 'পরিশোধিত', partial: 'আংশিক পরিশোধিত', overdue: 'বকেয়া', record: 'ডেমো পেমেন্ট রেকর্ড করুন', recorded: 'ডেমো পেমেন্ট রেকর্ড হয়েছে', reset: 'ডেমো রিসেট হয়েছে।' },
  en: { flat: 'Flat', paid: 'Paid', partial: 'Partially paid', overdue: 'Overdue', record: 'Record demo payment', recorded: 'Demo payment recorded', reset: 'Demo reset.' },
};
const translations = [...document.querySelectorAll('[data-en]')].map(element => ({ element, bn: element.textContent, en: element.dataset.en }));
const translatedLabels = [...document.querySelectorAll('[data-en-label]')].map(element => ({ element, bn: element.getAttribute('aria-label'), en: element.dataset.enLabel }));
const languageButton = document.querySelector('#language');
const resetButton = document.querySelector('#reset');
const tableBody = document.querySelector('#flats');
const progress = document.querySelector('#progress');
const announcement = document.querySelector('#announcement');
let language = 'bn';
let flats = sampleFlats;
let lastPayment = null;

function renderDashboard() {
  const { billed, collected, outstanding, percent } = rentSummary(flats);
  const locale = language === 'bn' ? 'bn-BD' : 'en-BD';
  const number = new Intl.NumberFormat(locale);
  const money = amount => `৳${number.format(amount)}`;
  const strings = labels[language];

  document.querySelector('#billed').textContent = money(billed);
  document.querySelector('#collected').textContent = money(collected);
  document.querySelector('#outstanding').textContent = money(outstanding);
  document.querySelector('#percent').textContent = `${number.format(percent)}%`;
  progress.value = percent;

  tableBody.innerHTML = flats.map(flat => {
    const balance = flat.rent - flat.paid;
    const status = balance === 0 ? 'paid' : flat.paid ? 'partial' : 'overdue';
    const payment = lastPayment?.id === flat.id ? `<span tabindex="-1" class="confirmation" data-confirmation>${strings.recorded} · ${money(lastPayment.amount)}</span>` : '';
    const action = balance ? `<button class="payment-button" type="button" data-flat="${flat.id}" aria-label="${strings.record} · ${strings.flat} ${flat.id} · ${money(balance)}">${strings.record}</button>` : '';
    return `<tr>
      <th scope="row"><span class="flat-id">${flat.id}</span>${payment}</th>
      <td class="money">${money(flat.rent)}</td>
      <td class="money balance${balance ? ' has-balance' : ''}">${money(balance)}</td>
      <td><span class="status ${status}">${strings[status]}</span>${action}</td>
    </tr>`;
  }).join('');
}

tableBody.addEventListener('click', event => {
  const button = event.target.closest('[data-flat]');
  if (!button) return;
  const flat = flats.find(item => item.id === button.dataset.flat);
  lastPayment = { id: flat.id, amount: flat.rent - flat.paid };
  flats = recordDemoPayment(flats, flat.id);
  renderDashboard();
  tableBody.querySelector('[data-confirmation]').focus();
});

resetButton.addEventListener('click', () => {
  flats = sampleFlats;
  lastPayment = null;
  renderDashboard();
  announcement.textContent = labels[language].reset;
});

languageButton.addEventListener('click', () => {
  language = language === 'bn' ? 'en' : 'bn';
  document.documentElement.lang = language;
  for (const translation of translations) {
    translation.element.textContent = translation[language];
  }
  for (const translation of translatedLabels) {
    translation.element.setAttribute('aria-label', translation[language]);
  }
  languageButton.lang = language === 'bn' ? 'en' : 'bn';
  languageButton.textContent = language === 'bn' ? 'EN' : 'বাংলা';
  languageButton.setAttribute('aria-label', language === 'bn' ? 'Show this page in English' : 'এই পেজটি বাংলায় দেখুন');
  announcement.textContent = '';
  renderDashboard();
  renderExplorer(language);
});

renderDashboard();
renderExplorer();
