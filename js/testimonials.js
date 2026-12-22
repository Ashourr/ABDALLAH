/* ==========================================================================
   ABDALLAH PORTFOLIO — TESTIMONIALS PAGE CONTROLLER
   GSAP Spotlight Carousel + Full-Width Dual Opposite-Direction Marquee
   ========================================================================== */

(function initTestimonialsPage() {
  const quoteText = document.getElementById('featuredQuoteText');
  const authorName = document.getElementById('featuredAuthorName');
  const authorRole = document.getElementById('featuredAuthorRole');
  const authorAvatar = document.getElementById('featuredAuthorAvatar');
  const prevBtn = document.getElementById('quotePrev');
  const nextBtn = document.getElementById('quoteNext');
  const marqueeWrap = document.getElementById('testimonialsMarquee');

  if (!window.PORTFOLIO_DATA) return;
  const items = window.PORTFOLIO_DATA.testimonials;
  let current = 0;

  function renderFeatured(index) {
    const t = items[index];
    if (!t || !quoteText) return;

    const updateText = () => {
      quoteText.textContent = `“${t.quote}”`;
      authorName.textContent = t.name;
      authorRole.textContent = `${t.role} — ${t.service}`;
      authorAvatar.textContent = t.initials;
    };

    if (typeof gsap !== 'undefined') {
      gsap.to(quoteText, {
        opacity: 0,
        y: -12,
        duration: 0.25,
        onComplete: () => {
          updateText();
          gsap.fromTo(quoteText, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' });
        }
      });
    } else {
      updateText();
    }
  }

  function buildCardHtml(t) {
    return `
      <article class="lux-card testimonial-card">
        <div class="testimonial-card-top">
          <div class="stars">${'★'.repeat(t.rating)}</div>
          <span class="tag-chip">${t.service}</span>
        </div>
        <p>“${t.quote}”</p>
        <div class="testimonial-client">
          <div class="testimonial-mini-avatar">${t.initials}</div>
          <div>
            <strong>${t.name}</strong>
            <span>${t.role}</span>
          </div>
        </div>
      </article>
    `;
  }

  if (marqueeWrap) {
    // Row 1: Right -> Left (duplicated for seamless infinite loop)
    const row1Cards = items.map(buildCardHtml).join('');
    // Row 2: Left -> Right (reversed order so rows look distinct & rich)
    const row2Items = [...items].reverse();
    const row2Cards = row2Items.map(buildCardHtml).join('');

    marqueeWrap.innerHTML = `
      <div class="testimonials-row">
        <div class="testimonials-track rtl">
          ${row1Cards}
          ${row1Cards}
        </div>
      </div>
      <div class="testimonials-row">
        <div class="testimonials-track ltr">
          ${row2Cards}
          ${row2Cards}
        </div>
      </div>
    `;
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      current = (current - 1 + items.length) % items.length;
      renderFeatured(current);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      current = (current + 1) % items.length;
      renderFeatured(current);
    });
  }

  renderFeatured(0);
})();
