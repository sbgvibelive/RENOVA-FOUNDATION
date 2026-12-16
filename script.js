(() => {
  const amountButtons = [...document.querySelectorAll('.amount-option')];
  const customInput = document.getElementById('customAmount');
  const checkout = document.getElementById('checkout');
  const checkoutAmount = document.getElementById('checkoutAmount');
  const proceed = document.getElementById('proceedDonate');
  let selectedAmount = 50;

  function selectAmount(value) {
    selectedAmount = Number(value);
    amountButtons.forEach(button => button.classList.toggle('selected', Number(button.dataset.amount) === selectedAmount));
    customInput.value = '';
  }
  amountButtons.forEach(button => button.addEventListener('click', () => selectAmount(button.dataset.amount)));
  customInput.addEventListener('input', () => {
    amountButtons.forEach(button => button.classList.remove('selected'));
    selectedAmount = Number(customInput.value);
  });
  function openCheckout() {
    const amount = customInput.value.trim() ? Number(customInput.value) : selectedAmount;
    if (!Number.isInteger(amount) || amount < 50 || amount > 2000) {
      alert('Please enter a whole amount between ₹50 and ₹2,000.');
      customInput.focus();
      return;
    }
    checkoutAmount.textContent = '₹' + amount.toLocaleString('en-IN');
    checkout.classList.add('open');
    checkout.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeCheckout() {
    checkout.classList.remove('open');
    checkout.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  proceed.addEventListener('click', openCheckout);
  document.querySelectorAll('.open-donate').forEach(button => button.addEventListener('click', () => {
    document.getElementById('donate').scrollIntoView({behavior:'smooth'});
  }));
  document.getElementById('closeCheckout').addEventListener('click', closeCheckout);
  document.getElementById('backToAmounts').addEventListener('click', closeCheckout);
  checkout.addEventListener('click', event => { if (event.target === checkout) closeCheckout(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeCheckout(); });
})();
