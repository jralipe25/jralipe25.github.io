/* ==========================================================================
   Dr. John Rey Alipe — Shared Interactive Behaviors (Vanilla ES6)
   Handles theme toggle, mobile nav, toast, clipboard, Works case-study
   dialog, Research archive filters/BibTeX, Posts filters, and Inquiry Composer.
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.SITE_DATA;
  const ROOT = document.body.dataset.root || '';

  function resolvePath(rel) {
    if (!rel) return '#';
    if (/^(https?:|mailto:|#)/i.test(rel)) return rel;
    return ROOT + rel;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------
     Toast Notification
     ------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    let toast = document.getElementById('site-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'site-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  /* ------------------------------------------------------------------
     Clipboard Copy Utility
     ------------------------------------------------------------------ */
  async function copyText(text, triggerBtn, feedbackLabel) {
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch (_) {
      ok = false;
    }

    if (!ok) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand('copy');
      } catch (_) {
        ok = false;
      }
      document.body.removeChild(ta);
    }

    if (ok) {
      showToast(feedbackLabel || 'Copied to clipboard');
      if (triggerBtn) {
        const original = triggerBtn.dataset.origLabel || triggerBtn.textContent;
        triggerBtn.dataset.origLabel = original;
        triggerBtn.textContent = 'Copied';
        setTimeout(() => {
          triggerBtn.textContent = original;
        }, 1600);
      }
    } else {
      showToast('Copy unavailable — select text manually');
    }
  }

  /* ------------------------------------------------------------------
     Theme Toggle (Warm Archival Ivory <-> Deep Navy Nocturne)
     ------------------------------------------------------------------ */
  function initTheme() {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    const applyState = (theme) => {
      document.documentElement.setAttribute('data-theme', theme);
      const isDark = theme === 'dark';
      toggle.setAttribute('aria-pressed', String(isDark));
      toggle.setAttribute(
        'aria-label',
        isDark ? 'Switch to Warm Archival Ivory light mode' : 'Switch to Deep Navy Nocturne dark mode'
      );
      toggle.setAttribute(
        'title',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      );
    };

    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyState(current);

    toggle.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('jra-theme', next);
      } catch (_) {}
      applyState(next);
    });
  }

  /* ------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------ */
  function initMobileNav() {
    const btn = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-nav');
    if (!btn || !drawer) return;

    const setOpen = (open) => {
      drawer.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    };

    btn.addEventListener('click', () => {
      setOpen(!drawer.classList.contains('is-open'));
    });

    drawer.addEventListener('click', (e) => {
      if (e.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        btn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------
     Reveal Animations
     ------------------------------------------------------------------ */
  function initReveals() {
    const nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );
    nodes.forEach((n) => io.observe(n));
  }

  /* ------------------------------------------------------------------
     Shared Author Formatting Helper
     ------------------------------------------------------------------ */
  function formatAuthorsHtml(authors) {
    return escapeHtml(authors).replace(
      /(J\.\s*R\.\s*A\.\s*Alipe|John\s+Rey\s+Alipe)/g,
      '<span class="author-self">$1</span>'
    );
  }

  /* ------------------------------------------------------------------
     Home Page Hydrator
     ------------------------------------------------------------------ */
  function initHome() {
    const worksTarget = document.getElementById('home-works-grid');
    if (worksTarget && DATA) {
      const primaryWorks = DATA.WORKS.filter((w) => !w.category.includes('advised'));
      const html = primaryWorks
        .map((w) => {
          if (w.isFlagship) {
            return `<article class="work-card work-card--flagship">
              <div>
                <div class="work-card-meta">
                  <span class="eyebrow">${escapeHtml(w.categoryLabel)} · ${escapeHtml(w.year)}</span>
                  <span class="tag tag-gold">${escapeHtml(w.badge)}</span>
                </div>
                <h3 class="work-card-title">${escapeHtml(w.title)}</h3>
                <p class="work-card-subtitle">${escapeHtml(w.subtitle)}</p>
                <p class="work-card-summary">${escapeHtml(w.summary)}</p>
                <div class="tag-list">${w.stack.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join('')}</div>
                <div class="work-card-footer">
                  <div class="btn-row">
                    <a href="${resolvePath('works/#' + w.id)}" class="btn btn-primary btn-sm">Read Case Study</a>
                    <a href="${escapeHtml(w.links[0].url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${escapeHtml(w.links[0].label)} ↗</a>
                  </div>
                  <a href="${resolvePath('posts/' + w.relatedPostSlug + '/')}" class="btn-ghost btn-sm">Build Note →</a>
                </div>
              </div>
              <div class="work-card-visual">
                <div class="proffolio-logo-wrap">
                  <img src="${resolvePath(w.logoPath)}" alt="ProfFolio official 3D emblem" class="proffolio-logo-img" width="112" height="112" loading="lazy">
                </div>
                ${DATA.getDiagramSvg(w.diagramId)}
              </div>
            </article>`;
          }
          return `<article class="work-card">
            <div>
              <div class="work-card-meta">
                <span class="eyebrow">${escapeHtml(w.categoryLabel)} · ${escapeHtml(w.year)}</span>
                <span class="tag">${escapeHtml(w.badge)}</span>
              </div>
              <h3 class="work-card-title">${escapeHtml(w.title)}</h3>
              <p class="work-card-subtitle">${escapeHtml(w.subtitle)}</p>
              <p class="work-card-summary">${escapeHtml(w.summary)}</p>
              <div class="tag-list">${w.stack.slice(0, 4).map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join('')}</div>
            </div>
            <div class="work-card-footer">
              <a href="${resolvePath('works/#' + w.id)}" class="section-more-link">Case Study <span aria-hidden="true">→</span></a>
              <a href="${escapeHtml(w.links[0].url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub ↗</a>
            </div>
          </article>`;
        })
        .join('');
      worksTarget.innerHTML = html;
    }

    const pubsTarget = document.getElementById('home-pubs-list');
    if (pubsTarget && DATA) {
      const topPubs = DATA.PUBLICATIONS.slice(0, 3);
      pubsTarget.innerHTML = topPubs
        .map(
          (p) => `<article class="pub-card">
            <div class="pub-row">
              <div class="pub-venue-col">
                <span class="pub-year">${p.year ? p.year : 'Archival'}</span>
                <span class="pub-cite-count">${p.citations > 0 ? p.citations + (p.citations === 1 ? ' citation' : ' citations') : p.categoryLabel}</span>
              </div>
              <div>
                <h3 class="pub-title">${escapeHtml(p.title)}</h3>
                <p class="pub-authors">${formatAuthorsHtml(p.authors)}</p>
                <p class="pub-venue">${escapeHtml(p.venue)}</p>
              </div>
              <div class="pub-actions">
                <button type="button" class="btn btn-outline btn-sm" data-copy-bibtex="${escapeHtml(p.id)}">Copy BibTeX</button>
                <a href="${escapeHtml(p.links[0].url)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">${escapeHtml(p.links[0].label)} ↗</a>
              </div>
            </div>
          </article>`
        )
        .join('');

      pubsTarget.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-copy-bibtex]');
        if (!btn) return;
        const pub = DATA.PUBLICATIONS.find((x) => x.id === btn.dataset.copyBibtex);
        if (pub) copyText(pub.bibtex, btn, 'BibTeX citation copied');
      });
    }

    const postsTarget = document.getElementById('home-posts-grid');
    if (postsTarget && DATA) {
      postsTarget.innerHTML = DATA.POSTS.slice(0, 3)
        .map(
          (post, idx) => `<article class="post-card"${idx === 0 ? ' style="grid-column: span 1;"' : ''}>
            <div class="post-meta">
              <span>${escapeHtml(post.dateDisplay)}</span>
              <span class="post-meta-sep">·</span>
              <span>${escapeHtml(post.readTime)}</span>
              <span class="post-meta-sep">·</span>
              <span>${escapeHtml(post.category)}</span>
            </div>
            <h3 class="post-card-title">
              <a href="${resolvePath('posts/' + post.slug + '/')}">${escapeHtml(post.title)}</a>
            </h3>
            <p class="post-card-excerpt">${escapeHtml(post.excerpt)}</p>
            <a href="${resolvePath('posts/' + post.slug + '/')}" class="post-read-link">Read Essay <span aria-hidden="true">→</span></a>
          </article>`
        )
        .join('');
    }
  }

  /* ------------------------------------------------------------------
     Works Page + Accessible Case Study Modal
     ------------------------------------------------------------------ */
  function initWorks() {
    const grid = document.getElementById('works-grid');
    const dialog = document.getElementById('case-study-dialog');
    if (!grid || !DATA) return;

    let activeFilter = 'all';

    function renderGrid() {
      const items =
        activeFilter === 'all'
          ? DATA.WORKS
          : DATA.WORKS.filter((w) => w.category === activeFilter);

      grid.innerHTML = items
        .map((w) => {
          const isFlag = w.isFlagship && activeFilter === 'all';
          const logoHtml = w.logoPath
            ? `<div class="proffolio-logo-wrap"><img src="${resolvePath(w.logoPath)}" alt="ProfFolio official 3D emblem" class="proffolio-logo-img" width="112" height="112"></div>`
            : '';
          const diagramHtml = `<div class="work-card-visual">${logoHtml}${DATA.getDiagramSvg(w.diagramId)}</div>`;
          const primaryLink = w.links[0];
          const badgeCls = w.category === 'advised' ? 'tag tag-teal' : w.isFlagship ? 'tag tag-gold' : 'tag';

          if (isFlag) {
            return `<article class="work-card work-card--flagship" id="card-${escapeHtml(w.id)}">
              <div>
                <div class="work-card-meta">
                  <span class="eyebrow">${escapeHtml(w.categoryLabel)} · ${escapeHtml(w.year)}</span>
                  <span class="${badgeCls}">${escapeHtml(w.badge)}</span>
                </div>
                <h2 class="work-card-title">${escapeHtml(w.title)}</h2>
                <p class="work-card-subtitle">${escapeHtml(w.subtitle)}</p>
                <p class="work-card-summary">${escapeHtml(w.summary)}</p>
                <div class="tag-list">${w.stack.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join('')}</div>
                <div class="work-card-footer">
                  <div class="btn-row">
                    <button type="button" class="btn btn-primary btn-sm" data-open-case="${escapeHtml(w.id)}" id="open-${escapeHtml(w.id)}">Open Case Study</button>
                    <a href="${escapeHtml(primaryLink.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${escapeHtml(primaryLink.label)} ↗</a>
                  </div>
                  <a href="${resolvePath('posts/' + w.relatedPostSlug + '/')}" class="btn-ghost btn-sm">Field Note →</a>
                </div>
              </div>
              ${diagramHtml}
            </article>`;
          }

          return `<article class="work-card" id="card-${escapeHtml(w.id)}">
            <div>
              ${diagramHtml}
              <div class="work-card-meta">
                <span class="eyebrow">${escapeHtml(w.categoryLabel)} · ${escapeHtml(w.year)}</span>
                <span class="${badgeCls}">${escapeHtml(w.badge)}</span>
              </div>
              <h2 class="work-card-title">${escapeHtml(w.title)}</h2>
              <p class="work-card-subtitle">${escapeHtml(w.subtitle)}</p>
              <p class="work-card-summary">${escapeHtml(w.summary)}</p>
              <div class="tag-list">${w.stack.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join('')}</div>
            </div>
            <div class="work-card-footer">
              <button type="button" class="btn btn-primary btn-sm" data-open-case="${escapeHtml(w.id)}" id="open-${escapeHtml(w.id)}">Open Case Study</button>
              <a href="${escapeHtml(primaryLink.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">${escapeHtml(primaryLink.label)} ↗</a>
            </div>
          </article>`;
        })
        .join('');
    }

    function openCaseStudy(id) {
      if (!dialog) return;
      const w = DATA.WORKS.find((item) => item.id === id);
      if (!w) return;

      const body = document.getElementById('dialog-body');
      const kicker = document.getElementById('dialog-kicker');
      const title = document.getElementById('dialog-title');
      const footerLinks = document.getElementById('dialog-footer-links');
      const logoSlot = document.getElementById('dialog-logo-slot');

      if (kicker) kicker.textContent = `${w.categoryLabel} · ${w.year}`;
      if (title) title.textContent = w.title;
      if (logoSlot) {
        logoSlot.innerHTML = w.logoPath
          ? `<img src="${resolvePath(w.logoPath)}" alt="${escapeHtml(w.title)} emblem" class="work-logo-inline" width="44" height="44">`
          : '';
      }

      if (body) {
        const paper = w.relatedPaperId
          ? DATA.PUBLICATIONS.find((p) => p.id === w.relatedPaperId)
          : null;
        body.innerHTML = `
          <div class="dialog-diagram">${DATA.getDiagramSvg(w.diagramId)}</div>
          <div class="dialog-meta-grid">
            <div>
              <div class="dialog-meta-label">Role</div>
              <div class="dialog-meta-val">${escapeHtml(w.role)}</div>
            </div>
            <div>
              <div class="dialog-meta-label">Status</div>
              <div class="dialog-meta-val">${escapeHtml(w.badge)}</div>
            </div>
            <div>
              <div class="dialog-meta-label">Year</div>
              <div class="dialog-meta-val tabular">${escapeHtml(w.year)}</div>
            </div>
          </div>
          <div class="dialog-section">
            <h3>Problem Context</h3>
            <p>${escapeHtml(w.problem)}</p>
          </div>
          <div class="dialog-section">
            <h3>Architecture &amp; Approach</h3>
            <p>${escapeHtml(w.architecture)}</p>
          </div>
          <div class="dialog-section">
            <h3>Key Highlights</h3>
            <ul>${w.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
          </div>
          <div class="dialog-section">
            <h3>Technologies</h3>
            <div class="tag-list">${w.stack.map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join('')}</div>
          </div>
          ${
            paper
              ? `<div class="callout" style="margin:0;">
                   <div class="callout-label">Companion Research Paper</div>
                   <p><strong>${escapeHtml(paper.title)}</strong><br>${escapeHtml(paper.venue)} — <a href="${resolvePath('research/#' + paper.id)}">View in Publications Archive →</a></p>
                 </div>`
              : ''
          }
        `;
      }

      if (footerLinks) {
        const extBtns = w.links
          .map(
            (l) =>
              `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="btn ${l.primary ? 'btn-primary' : 'btn-outline'} btn-sm">${escapeHtml(l.label)} ↗</a>`
          )
          .join('');
        const postBtn = w.relatedPostSlug
          ? `<a href="${resolvePath('posts/' + w.relatedPostSlug + '/')}" class="btn btn-ghost btn-sm">Read Related Essay →</a>`
          : '';
        footerLinks.innerHTML = extBtns + postBtn;
      }

      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      if (history.replaceState) history.replaceState(null, '', '#' + id);
    }

    function closeCaseStudy() {
      if (!dialog) return;
      if (typeof dialog.close === 'function' && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
      if (history.replaceState && window.location.hash) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }

    document.querySelectorAll('[data-work-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.workFilter;
        document.querySelectorAll('[data-work-filter]').forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        renderGrid();
      });
    });

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-case]');
      if (!btn) return;
      openCaseStudy(btn.dataset.openCase);
    });

    if (dialog) {
      document.getElementById('dialog-close')?.addEventListener('click', closeCaseStudy);
      dialog.addEventListener('click', (e) => {
        if (e.target === dialog) closeCaseStudy();
      });
      dialog.addEventListener('cancel', () => {
        if (history.replaceState && window.location.hash) {
          history.replaceState(null, '', window.location.pathname + window.location.search);
        }
      });
    }

    renderGrid();

    const hashId = window.location.hash.replace('#', '');
    if (hashId && DATA.WORKS.some((w) => w.id === hashId)) {
      setTimeout(() => openCaseStudy(hashId), 60);
    }
  }

  /* ------------------------------------------------------------------
     Research / Publications Archive
     ------------------------------------------------------------------ */
  function initResearch() {
    const list = document.getElementById('pub-list');
    if (!list || !DATA) return;

    const searchInput = document.getElementById('pub-search');
    const sortSelect = document.getElementById('pub-sort');
    const countEl = document.getElementById('pub-count-label');
    let activeCat = 'all';
    const expandedIds = new Set();

    function render() {
      const query = (searchInput?.value || '').trim().toLowerCase();
      const sortMode = sortSelect?.value || 'year-desc';

      let items = DATA.PUBLICATIONS.filter((p) => {
        const matchCat = activeCat === 'all' || p.category === activeCat;
        if (!matchCat) return false;
        if (!query) return true;
        const hay = `${p.title} ${p.authors} ${p.venue} ${p.abstract} ${p.year || ''}`.toLowerCase();
        return hay.includes(query);
      });

      items = items.slice().sort((a, b) => {
        if (sortMode === 'citations-desc') {
          return b.citations - a.citations || (b.year || 0) - (a.year || 0);
        }
        return (b.year || 0) - (a.year || 0) || b.citations - a.citations;
      });

      if (countEl) {
        countEl.textContent = `Showing ${items.length} of ${DATA.PUBLICATIONS.length} Google Scholar indexed records`;
      }

      if (!items.length) {
        list.innerHTML = `<div class="surface-card" style="text-align:center;">
          <p style="color:var(--ink-secondary);">No publications match your current filter or search query.</p>
          <button type="button" class="btn btn-outline btn-sm" id="reset-pub-filters" style="margin-top:0.85rem;">Reset Filters</button>
        </div>`;
        document.getElementById('reset-pub-filters')?.addEventListener('click', () => {
          activeCat = 'all';
          if (searchInput) searchInput.value = '';
          document.querySelectorAll('[data-pub-filter]').forEach((b) => {
            b.setAttribute('aria-pressed', String(b.dataset.pubFilter === 'all'));
          });
          render();
        });
        return;
      }

      list.innerHTML = items
        .map((p) => {
          const isOpen = expandedIds.has(p.id);
          return `<article class="pub-card" id="${escapeHtml(p.id)}">
            <div class="pub-row">
              <div class="pub-venue-col">
                <span class="pub-year">${p.year ? p.year : 'Archival'}</span>
                <span class="pub-cite-count">${p.citations > 0 ? p.citations + (p.citations === 1 ? ' citation' : ' citations') : '—'}</span>
                <span class="tag" style="align-self:flex-start;margin-top:0.25rem;">${escapeHtml(p.categoryLabel)}</span>
              </div>
              <div>
                <h2 class="pub-title">${escapeHtml(p.title)}</h2>
                <p class="pub-authors">${formatAuthorsHtml(p.authors)}</p>
                <p class="pub-venue">${escapeHtml(p.venue)}</p>
              </div>
              <div class="pub-actions">
                <button type="button" class="btn btn-outline btn-sm" data-toggle-pub="${escapeHtml(p.id)}" aria-expanded="${String(isOpen)}">${isOpen ? 'Hide Details' : 'Abstract & BibTeX'}</button>
                <button type="button" class="btn btn-primary btn-sm" data-copy-bib="${escapeHtml(p.id)}">Copy BibTeX</button>
              </div>
            </div>
            <div class="pub-drawer" id="drawer-${escapeHtml(p.id)}" ${isOpen ? '' : 'hidden'}>
              <p class="pub-abstract">${escapeHtml(p.abstract)}</p>
              <div class="pub-highlights">${escapeHtml(p.metrics)}</div>
              <pre class="bibtex-box">${escapeHtml(p.bibtex)}</pre>
              <div class="btn-row">
                <button type="button" class="btn btn-outline btn-sm" data-copy-apa="${escapeHtml(p.id)}">Copy APA Citation</button>
                ${p.links.map((l) => `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">${escapeHtml(l.label)} ↗</a>`).join('')}
              </div>
            </div>
          </article>`;
        })
        .join('');
    }

    document.querySelectorAll('[data-pub-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.pubFilter;
        document.querySelectorAll('[data-pub-filter]').forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        render();
      });
    });

    searchInput?.addEventListener('input', render);
    sortSelect?.addEventListener('change', render);

    list.addEventListener('click', (e) => {
      const toggleBtn = e.target.closest('[data-toggle-pub]');
      if (toggleBtn) {
        const id = toggleBtn.dataset.togglePub;
        if (expandedIds.has(id)) expandedIds.delete(id);
        else expandedIds.add(id);
        render();
        return;
      }
      const bibBtn = e.target.closest('[data-copy-bib]');
      if (bibBtn) {
        const pub = DATA.PUBLICATIONS.find((x) => x.id === bibBtn.dataset.copyBib);
        if (pub) copyText(pub.bibtex, bibBtn, 'BibTeX citation copied');
        return;
      }
      const apaBtn = e.target.closest('[data-copy-apa]');
      if (apaBtn) {
        const pub = DATA.PUBLICATIONS.find((x) => x.id === apaBtn.dataset.copyApa);
        if (pub) copyText(pub.apa, apaBtn, 'APA citation copied');
      }
    });

    const hashId = window.location.hash.replace('#', '');
    if (hashId && DATA.PUBLICATIONS.some((p) => p.id === hashId)) {
      expandedIds.add(hashId);
    }

    render();
  }

  /* ------------------------------------------------------------------
     Posts / Field Notes Index
     ------------------------------------------------------------------ */
  function initPostsIndex() {
    const grid = document.getElementById('posts-index-grid');
    if (!grid || !DATA) return;

    let activeCat = 'all';

    function render() {
      const items =
        activeCat === 'all'
          ? DATA.POSTS
          : DATA.POSTS.filter((p) => p.category === activeCat);

      grid.innerHTML = items
        .map(
          (post) => `<article class="post-card">
            <div class="post-meta">
              <span>${escapeHtml(post.dateDisplay)}</span>
              <span class="post-meta-sep">·</span>
              <span>${escapeHtml(post.readTime)}</span>
              <span class="post-meta-sep">·</span>
              <span>${escapeHtml(post.category)}</span>
            </div>
            <h2 class="post-card-title">
              <a href="${resolvePath('posts/' + post.slug + '/')}">${escapeHtml(post.title)}</a>
            </h2>
            <p class="post-card-excerpt">${escapeHtml(post.excerpt)}</p>
            <div class="work-card-footer" style="margin-top:1.15rem;padding-top:0.85rem;">
              <a href="${resolvePath('posts/' + post.slug + '/')}" class="post-read-link" style="margin-top:0;">Read Essay <span aria-hidden="true">→</span></a>
              <span class="tag">${escapeHtml(post.relatedWork)}</span>
            </div>
          </article>`
        )
        .join('');
    }

    document.querySelectorAll('[data-post-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.postFilter;
        document.querySelectorAll('[data-post-filter]').forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        render();
      });
    });

    render();
  }

  /* ------------------------------------------------------------------
     CV & Smart Inquiry Composer
     ------------------------------------------------------------------ */
  function initCvPage() {
    const printBtn = document.getElementById('print-cv-btn');
    printBtn?.addEventListener('click', () => window.print());

    const copyBioBtn = document.getElementById('copy-bio-btn');
    copyBioBtn?.addEventListener('click', () => {
      if (DATA?.PROFILE?.bioText) {
        copyText(DATA.PROFILE.bioText, copyBioBtn, 'Short academic bio copied');
      }
    });

    const copyEmailBtn = document.getElementById('copy-email-btn');
    copyEmailBtn?.addEventListener('click', () => {
      if (DATA?.PROFILE?.email) {
        copyText(DATA.PROFILE.email, copyEmailBtn, 'Institutional email copied');
      }
    });

    const preview = document.getElementById('inquiry-preview');
    if (!preview || !DATA) return;

    const TOPICS = {
      'Keynote / Talk': {
        subject: 'Speaking / Keynote Invitation — ',
        opener: 'I would like to invite you to speak on a topic related to artificial intelligence, higher education technology, or applied research.'
      },
      'Research Collaboration': {
        subject: 'Research Collaboration Inquiry — ',
        opener: 'I am reaching out to explore a potential research collaboration in machine learning, multi-criteria decision-making, IoT, or civic computing.'
      },
      'Software / Architecture': {
        subject: 'Software Systems & Architecture Inquiry — ',
        opener: 'I would like to discuss a software engineering, academic tooling, or institutional systems architecture initiative.'
      },
      'Thesis / Panel': {
        subject: 'Thesis / Capstone Panel Request — ',
        opener: 'I would like to invite you to serve as a panelist, adviser, or external reviewer for an IT or AI research study.'
      },
      'General Inquiry': {
        subject: 'Academic Inquiry — ',
        opener: 'I am writing to connect regarding your academic work, publications, or software projects.'
      }
    };

    let selectedTopic = 'Keynote / Talk';
    const nameEl = document.getElementById('inq-name');
    const orgEl = document.getElementById('inq-org');
    const msgEl = document.getElementById('inq-message');
    const mailtoLink = document.getElementById('inquiry-mailto');
    const copyDraftBtn = document.getElementById('inquiry-copy');

    function buildDraft() {
      const cfg = TOPICS[selectedTopic] || TOPICS['General Inquiry'];
      const name = (nameEl?.value || '').trim() || '[Your Name]';
      const org = (orgEl?.value || '').trim() || '[Institution / Organization]';
      const details = (msgEl?.value || '').trim() || cfg.opener;
      const subject = `${cfg.subject}${org === '[Institution / Organization]' ? selectedTopic : org}`;
      const body = `Dear Dr. Alipe,\n\n${details}\n\nBest regards,\n${name}\n${org}`;
      return { subject, body, fullText: `To: ${DATA.PROFILE.email}\nSubject: ${subject}\n\n${body}` };
    }

    function updatePreview() {
      const { subject, body, fullText } = buildDraft();
      preview.textContent = fullText;
      if (mailtoLink) {
        mailtoLink.href = `mailto:${DATA.PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }
    }

    document.querySelectorAll('[data-inquiry-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedTopic = btn.dataset.inquiryTopic;
        document.querySelectorAll('[data-inquiry-topic]').forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        updatePreview();
      });
    });

    [nameEl, orgEl, msgEl].forEach((el) => el?.addEventListener('input', updatePreview));

    copyDraftBtn?.addEventListener('click', () => {
      const { fullText } = buildDraft();
      copyText(fullText, copyDraftBtn, 'Inquiry email draft & address copied');
    });

    updatePreview();
  }

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileNav();
    initReveals();
    initHome();
    initWorks();
    initResearch();
    initPostsIndex();
    initCvPage();
  });
})();
