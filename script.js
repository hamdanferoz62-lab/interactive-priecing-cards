const billingSwitch = document.getElementById('billing-switch');
const monthlyLabel = document.getElementById('monthly-label');
const yearlyLabel = document.getElementById('yearly-label');
const cards = document.querySelectorAll('.card');
const selectionBanner = document.getElementById('selection-banner');

let isAnnual = false;

function updatePricingDisplay() {
  cards.forEach((card) => {
    const priceEl = card.querySelector('.price');
    const noteEl = card.querySelector('.billing-note');
    const monthlyPrice = priceEl.dataset.monthly;
    const yearlyPrice = priceEl.dataset.yearly;

    priceEl.textContent = isAnnual ? yearlyPrice : monthlyPrice;
    noteEl.textContent = isAnnual
      ? `Billed $${yearlyPrice * 12} yearly (20% off)`
      : 'Billed monthly';
  });

  monthlyLabel.classList.toggle('active', !isAnnual);
  yearlyLabel.classList.toggle('active', isAnnual);
  billingSwitch.classList.toggle('annual', isAnnual);
  billingSwitch.setAttribute('aria-pressed', String(isAnnual));

  updateBanner();
}

function updateBanner() {
  const selectedCard = document.querySelector('.card.selected');
  if (!selectedCard) return;

  const planName = selectedCard.dataset.plan;
  const currentPrice = selectedCard.querySelector('.price').textContent;
  const cycleText = isAnnual ? 'Annual billing' : 'Monthly billing';

  selectionBanner.innerHTML = `Currently selected: <strong>${planName} Plan</strong> ($${currentPrice}/month — ${cycleText})`;
}

billingSwitch.addEventListener('click', () => {
  isAnnual = !isAnnual;
  updatePricingDisplay();
});

cards.forEach((card) => {
  card.addEventListener('click', () => {
    cards.forEach((item) => {
      item.classList.remove('selected');
      const btn = item.querySelector('.select-btn');
      btn.textContent = `Choose ${item.dataset.plan}`;
    });

    card.classList.add('selected');
    const activeBtn = card.querySelector('.select-btn');
    activeBtn.textContent = `Selected: ${card.dataset.plan}`;

    updateBanner();
  });
});