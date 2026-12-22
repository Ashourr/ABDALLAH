/* ==========================================================================
   ABDALLAH PORTFOLIO — CONTACT & BOOKING INTERACTIVE CONTROLLER
   ========================================================================== */

(function initForms() {
  // 1. Copy-to-Clipboard buttons on Contact page
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(val);
        window.showToast && window.showToast(`Copied to clipboard: ${val}`);
      } catch (e) {
        window.showToast && window.showToast(val);
      }
    });
  });

  // 2. Contact Form Handler
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('#contactName')?.value || 'Friend';
      window.showToast && window.showToast(`Thank you, ${name}! Your message has been sent to Abdallah.`);
      contactForm.reset();
    });
  }

  // 3. Booking Currency Toggle (EGP / USD)
  const currencyBtns = document.querySelectorAll('.currency-btn');
  const priceValues = document.querySelectorAll('[data-egp][data-usd]');

  currencyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const curr = btn.dataset.currency;
      currencyBtns.forEach((b) => b.classList.toggle('active', b === btn));
      priceValues.forEach((el) => {
        el.textContent = curr === 'USD' ? el.dataset.usd : el.dataset.egp;
      });
    });
  });

  // 4. Booking Service Chips sync with Select Dropdown
  const serviceChips = document.querySelectorAll('.service-chip');
  const serviceSelect = document.getElementById('bookingService');

  serviceChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      serviceChips.forEach((c) => c.classList.remove('selected'));
      chip.classList.add('selected');
      if (serviceSelect) {
        serviceSelect.value = chip.dataset.service;
      }
    });
  });

  // Pre-fill service from URL ?service=...
  const params = new URLSearchParams(window.location.search);
  const preService = params.get('service');
  if (preService && serviceSelect) {
    serviceSelect.value = preService;
    serviceChips.forEach((c) => c.classList.toggle('selected', c.dataset.service === preService));
  }

  // 5. Booking Form Submission
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = bookingForm.querySelector('#bookingName')?.value || 'Client';
      const service = serviceSelect?.value || 'Creative Project';
      window.showToast && window.showToast(`Quote request received for ${service}! Abdallah will contact you shortly, ${name}.`);
      bookingForm.reset();
      serviceChips.forEach((c) => c.classList.remove('selected'));
    });
  }
})();
