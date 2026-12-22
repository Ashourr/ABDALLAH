/* ==========================================================================
   ABDALLAH PORTFOLIO — PROJECTS PAGE CONTROLLER
   20 Projects across 5 Categories + GSAP Filtering + Cinema Lightbox Modal
   ========================================================================== */

(function initProjectsPage() {
  const grid = document.getElementById('projectsGrid');
  const filterBar = document.getElementById('filterBar');
  const searchInput = document.getElementById('projectSearch');
  const countLabel = document.getElementById('projectsCountLabel');

  if (!grid || !window.PORTFOLIO_DATA) return;

  const { categories, projects } = window.PORTFOLIO_DATA;
  const isHomePage = document.body.dataset.page === 'home';
  const HOME_LIMIT = 6;
  let activeCategory = 'all';
  let searchQuery = '';
  let filteredList = [...projects];
  let visibleList = [];
  let currentModalIndex = 0;

  // Fallback gradient SVG if offline
  function buildFallbackSrc(title, cat) {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='#15151f'/><stop offset='50%' stop-color='#2a2210'/><stop offset='100%' stop-color='#09090d'/></linearGradient></defs><rect width='100%' height='100%' fill='url(%23g)'/><text x='50%' y='46%' fill='%23d4af37' font-family='Georgia,serif' font-size='22' text-anchor='middle'>${cat}</text><text x='50%' y='55%' fill='%23f2f4f8' font-family='sans-serif' font-size='18' text-anchor='middle'>${title}</text></svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  // Render Sleek Category Filter Tabs
  if (filterBar) {
    filterBar.innerHTML = categories
      .map(
        (c) => `
          <button class="filter-btn ${c.id === activeCategory ? 'active' : ''}" data-category="${c.id}">
            <span>${c.short}</span>
            <span class="count">${c.count}</span>
          </button>
        `
      )
      .join('');

    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      activeCategory = btn.dataset.category;
      filterBar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderProjects(true);
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderProjects(false);
    });
  }

  function renderProjects(animate) {
    filteredList = projects.filter((p) => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory;
      const matchSearch =
        !searchQuery ||
        p.title.toLowerCase().includes(searchQuery) ||
        p.subCategory.toLowerCase().includes(searchQuery) ||
        p.categoryLabel.toLowerCase().includes(searchQuery) ||
        p.client.toLowerCase().includes(searchQuery);
      return matchCat && matchSearch;
    });

    // On Home page, show a curated 6-project showcase (1 from each category + 1 extra when 'all')
    if (isHomePage && !searchQuery && activeCategory === 'all') {
      const curatedIds = [1, 5, 9, 13, 17, 3];
      visibleList = curatedIds
        .map((id) => filteredList.find((p) => p.id === id))
        .filter(Boolean);
    } else if (isHomePage) {
      visibleList = filteredList.slice(0, HOME_LIMIT);
    } else {
      visibleList = filteredList;
    }

    if (countLabel) {
      countLabel.textContent = isHomePage
        ? `Showing ${visibleList.length} Featured of ${projects.length} Creative Works`
        : `Showing ${visibleList.length} of ${projects.length} Creative Works`;
    }

    if (!visibleList.length) {
      grid.innerHTML = `
        <div class="lux-card" style="grid-column: 1 / -1; padding: 60px 28px; text-align: center;">
          <h3 style="font-family: var(--font-display); color: var(--gold-bright); margin-bottom: 10px;">No Matching Projects</h3>
          <p style="color: var(--silver-mid);">Try clearing your search or selecting another creative category.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = visibleList
      .map(
        (p, idx) => `
          <article class="lux-card project-card" data-index="${idx}" data-cursor="VIEW">
            <div class="project-thumb">
              <span class="project-cat-badge">${p.categoryLabel}</span>
              <img src="${p.image}" alt="${p.title}" loading="lazy" onerror="this.onerror=null;this.src='${buildFallbackSrc(p.title, p.categoryLabel)}';" />
              <div class="project-hover-cta">
                <span class="project-hover-pill">Inspect Work</span>
              </div>
            </div>
            <div class="project-info">
              <span class="project-subcat">${p.subCategory}</span>
              <h3>${p.title}</h3>
              <p>${p.description}</p>
            </div>
          </article>
        `
      )
      .join('');

    if (animate && typeof gsap !== 'undefined') {
      gsap.fromTo(
        grid.querySelectorAll('.project-card'),
        { y: 32, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.55,
          stagger: 0.045,
          ease: 'power3.out',
          clearProps: 'transform'
        }
      );
    }
  }

  // Lightbox Modal Logic
  const modal = document.getElementById('lightboxModal');
  const modalImg = document.getElementById('lbImage');
  const modalCat = document.getElementById('lbCategory');
  const modalTitle = document.getElementById('lbTitle');
  const modalDesc = document.getElementById('lbDesc');
  const modalClient = document.getElementById('lbClient');
  const modalYear = document.getElementById('lbYear');
  const modalTools = document.getElementById('lbTools');
  const modalDeliverables = document.getElementById('lbDeliverables');
  const modalClose = document.getElementById('lbClose');
  const modalPrev = document.getElementById('lbPrev');
  const modalNext = document.getElementById('lbNext');

  function openModal(index) {
    if (!modal || !visibleList[index]) return;
    currentModalIndex = index;
    const p = visibleList[index];
    modalImg.src = p.image;
    modalImg.alt = p.title;
    modalImg.onerror = () => {
      modalImg.src = buildFallbackSrc(p.title, p.categoryLabel);
    };
    modalCat.textContent = `${p.categoryLabel} • ${p.subCategory}`;
    modalTitle.textContent = p.title;
    modalDesc.textContent = p.description;
    modalClient.textContent = p.client;
    modalYear.textContent = p.year;
    modalTools.textContent = p.tools;
    modalDeliverables.textContent = p.deliverables;

    modal.classList.add('is-open');
    document.body.classList.add('no-scroll');
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  }

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.project-card');
    if (!card) return;
    openModal(parseInt(card.dataset.index, 10));
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  if (modalPrev) {
    modalPrev.addEventListener('click', () => {
      const nextIdx = (currentModalIndex - 1 + visibleList.length) % visibleList.length;
      openModal(nextIdx);
    });
  }

  if (modalNext) {
    modalNext.addEventListener('click', () => {
      const nextIdx = (currentModalIndex + 1) % visibleList.length;
      openModal(nextIdx);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!modal || !modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft' && modalPrev) modalPrev.click();
    if (e.key === 'ArrowRight' && modalNext) modalNext.click();
  });

  // Check URL query ?cat=photography
  const params = new URLSearchParams(window.location.search);
  const initialCat = params.get('cat');
  if (initialCat && categories.some((c) => c.id === initialCat)) {
    activeCategory = initialCat;
    if (filterBar) {
      filterBar.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.category === activeCategory);
      });
    }
  }

  renderProjects(false);
})();
