// ===== Elements =====
const cards = document.querySelectorAll('.card');
const filterButtons = document.querySelectorAll('.filter-btn');
const billingSwitch = document.getElementById('billingSwitch');
const billingLabels = document.querySelectorAll('.billing-label');
const toast = document.getElementById('toast');

let billing = 'monthly';
let toastTimer;

// ===== Monthly / Yearly toggle =====
function updatePrices() {
  cards.forEach((card) => {
    const price = card.dataset[billing];
    const amount = card.querySelector('.amount');
    const billed = card.querySelector('.billed');

    amount.textContent = price;
    billed.textContent = billing === 'monthly'
      ? 'Billed monthly'
      : `Billed $${price * 12} per year`;

    // restart the small price animation
    amount.classList.remove('bump');
    void amount.offsetWidth;
    amount.classList.add('bump');
  });

  billingLabels.forEach((label) => {
    label.classList.toggle('is-active', label.dataset.for === billing);
  });
}

billingSwitch.addEventListener('click', () => {
  billing = billing === 'monthly' ? 'yearly' : 'monthly';
  const isYearly = billing === 'yearly';
  billingSwitch.setAttribute('aria-checked', isYearly);
  billingSwitch.setAttribute(
    'aria-label',
    isYearly ? 'Switch to monthly billing' : 'Switch to yearly billing'
  );
  updatePrices();
});

// ===== Filter buttons =====
function applyFilter(filter) {
  cards.forEach((card) => {
    const show = filter === 'all' || card.dataset.category === filter;

    if (show && card.hidden) {
      card.hidden = false;
      card.classList.remove('leaving');
      card.classList.add('entering');
      card.addEventListener('animationend', () => card.classList.remove('entering'), { once: true });
    } else if (!show && !card.hidden) {
      card.classList.add('leaving');
      setTimeout(() => {
        // only hide if it is still meant to be hidden
        if (card.classList.contains('leaving')) card.hidden = true;
      }, 250);
    }
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');
    applyFilter(btn.dataset.filter);
  });
});

// ===== Plan buttons show a small confirmation =====
document.querySelectorAll('[data-plan]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.card');
    const period = billing === 'monthly' ? 'month' : 'month, billed yearly';
    toast.textContent = `${btn.dataset.plan} plan selected: $${card.dataset[billing]}/${period}`;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  });
});

updatePrices();
