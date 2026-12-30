(() => {
  const I18N = {
    pt: {
      navProjects: 'Projetos',
      navEcosystem: 'Ecossistema',
      navStack: 'Stack',
      navContact: 'Contato',
      heroEyebrow: 'PORTFÓLIO TÉCNICO · IA · 3D · GAME DEV',
      heroRole: 'Especialista em IA Generativa, Artista 3D & Desenvolvedor Indie',
      heroSummary: 'Construo pipelines reprodutíveis de IA local (ComfyUI & llama.cpp), miniaturas e modelos 3D prontos para impressão/pintura e ferramentas internas em Godot 4.6 (.NET/C#) que alimentam um jogo tático 2D completo.',
      ctaContact: 'Entrar em Contato',
      ctaCv: 'Baixar Currículo (PDF)',
      metricTools: 'Ferramentas → Jogo',
      metricVfx: 'PixelFX + Shaders',
      metricLocal: 'Pipeline IA Local',
      spotlightOpen: 'Ver galeria',
      projectsEyebrow: 'TRABALHOS & FERRAMENTAS',
      projectsTitle: 'Projetos em Destaque',
      filterAll: 'Todos',
      filterGames: 'Games',
      filterIa: 'IA',
      filter3d: '3D',
      ecoEyebrow: 'ARQUITETURA MODULAR',
      ecoTitle: 'Das Ferramentas Independentes ao Jogo Final',
      ecoDesc: 'No GitHub, cada ferramenta é apresentada como um módulo separado — com foco claro em engenharia, UI e resultado visual — mas todas convergem no mesmo produto jogável: Threadbound: Expedição Zero.',
      stackEyebrow: 'STACK TÉCNICA',
      stackTitle: 'Competências & Ferramentas',
      stackIaTitle: 'IA Generativa & Automação',
      stack3dTitle: 'Modelagem & Impressão 3D',
      stackDevTitle: 'Game Dev & Engenharia',
      stackBiTitle: 'Gestão, Dados & BI',
      contactEyebrow: 'VAMOS CONVERSAR',
      contactTitle: 'Contato & Links Profissionais',
      contactDesc: 'Disponível para projetos em IA generativa aplicada, pipelines 2D/3D, desenvolvimento de ferramentas e jogos em Godot/C#.',
      copyBtn: 'Copiar',
      copiedBtn: 'Copiado!',
      linkedinHint: 'linkedin.com/in/SEU-PERFIL',
      footerNote: 'HTML5 · CSS3 · JS puro · Hospedado no GitHub Pages',
      openGallery: 'Ver galeria',
      openCompare: 'Comparar Antes/Depois',
      repoLinkLabel: 'GitHub ↗',
      viewRepo: 'Ver no GitHub',
      ecoToolPrefix: 'MÓDULO 0',
      ecoGameLabel: 'PRODUTO FINAL · INTEGRA TODAS AS FERRAMENTAS',
      loadError: 'Não foi possível carregar projects.json. Ao testar localmente, abra usando um servidor HTTP simples (ex.: python -m http.server).'
    },
    en: {
      navProjects: 'Projects',
      navEcosystem: 'Ecosystem',
      navStack: 'Stack',
      navContact: 'Contact',
      heroEyebrow: 'TECHNICAL PORTFOLIO · AI · 3D · GAME DEV',
      heroRole: 'Generative AI Specialist, 3D Artist & Indie Game Developer',
      heroSummary: 'I build reproducible local AI pipelines (ComfyUI & llama.cpp), print-ready and hand-painted 3D miniatures, and custom Godot 4.6 (.NET/C#) production tools powering a complete 2D tactical game.',
      ctaContact: 'Get in Touch',
      ctaCv: 'Download Resume (PDF)',
      metricTools: 'Tools → Flagship Game',
      metricVfx: 'PixelFX + Shaders',
      metricLocal: 'Local AI Pipeline',
      spotlightOpen: 'Open gallery',
      projectsEyebrow: 'WORK & TOOLING',
      projectsTitle: 'Featured Projects',
      filterAll: 'All',
      filterGames: 'Games',
      filterIa: 'AI',
      filter3d: '3D',
      ecoEyebrow: 'MODULAR ARCHITECTURE',
      ecoTitle: 'From Standalone Tools to the Final Game',
      ecoDesc: 'On GitHub, each tool is showcased as its own focused module — highlighting engineering, UI, and visual output — and all of them converge inside the playable flagship game: Threadbound: Expedition Zero.',
      stackEyebrow: 'TECH STACK',
      stackTitle: 'Skills & Tooling',
      stackIaTitle: 'Generative AI & Automation',
      stack3dTitle: '3D Modeling & Printing',
      stackDevTitle: 'Game Dev & Engineering',
      stackBiTitle: 'Management, Data & BI',
      contactEyebrow: 'LET’S TALK',
      contactTitle: 'Contact & Links',
      contactDesc: 'Open to applied generative AI, 2D/3D production pipelines, internal tooling, and Godot/C# game engineering.',
      copyBtn: 'Copy',
      copiedBtn: 'Copied!',
      linkedinHint: 'linkedin.com/in/YOUR-PROFILE',
      footerNote: 'HTML5 · CSS3 · Vanilla JS · Hosted on GitHub Pages',
      openGallery: 'Open gallery',
      openCompare: 'Compare Before/After',
      repoLinkLabel: 'GitHub ↗',
      viewRepo: 'View on GitHub',
      ecoToolPrefix: 'MODULE 0',
      ecoGameLabel: 'FINAL PRODUCT · INTEGRATES ALL 5 TOOLS',
      loadError: 'Could not load projects.json. When previewing locally, serve the folder over HTTP (e.g., python -m http.server).'
    }
  };

  const state = {
    lang: localStorage.getItem('cfm_lang') === 'en' ? 'en' : 'pt',
    filter: 'all',
    data: null,
    activeProject: null,
    activeImageIndex: 0
  };

  const els = {
    langToggle: document.getElementById('langToggle'),
    heroGithub: document.getElementById('heroGithub'),
    heroCv: document.getElementById('heroCv'),
    spotlightOpenBtn: document.getElementById('spotlightOpenBtn'),
    projectsGrid: document.getElementById('projectsGrid'),
    dataError: document.getElementById('dataError'),
    ecosystemTools: document.getElementById('ecosystemTools'),
    ecosystemGame: document.getElementById('ecosystemGame'),
    contactEmailLink: document.getElementById('contactEmailLink'),
    contactWhatsappLink: document.getElementById('contactWhatsappLink'),
    contactWhatsappVal: document.getElementById('contactWhatsappVal'),
    contactGithubLink: document.getElementById('contactGithubLink'),
    contactLinkedinLink: document.getElementById('contactLinkedinLink'),
    copyEmailBtn: document.getElementById('copyEmailBtn'),
    modalBackdrop: document.getElementById('modalBackdrop'),
    modalBadge: document.getElementById('modalBadge'),
    modalTitle: document.getElementById('modalTitle'),
    modalCloseBtn: document.getElementById('modalCloseBtn'),
    modalPrevBtn: document.getElementById('modalPrevBtn'),
    modalNextBtn: document.getElementById('modalNextBtn'),
    modalImage: document.getElementById('modalImage'),
    compareContainer: document.getElementById('compareContainer'),
    compareAfter: document.getElementById('compareAfter'),
    compareBefore: document.getElementById('compareBefore'),
    compareBeforeClip: document.getElementById('compareBeforeClip'),
    compareHandle: document.getElementById('compareHandle'),
    compareLabelBefore: document.getElementById('compareLabelBefore'),
    compareLabelAfter: document.getElementById('compareLabelAfter'),
    compareSlider: document.getElementById('compareSlider'),
    modalCaption: document.getElementById('modalCaption'),
    modalThumbs: document.getElementById('modalThumbs'),
    modalDescription: document.getElementById('modalDescription'),
    modalHighlights: document.getElementById('modalHighlights'),
    modalTags: document.getElementById('modalTags'),
    modalRepoLink: document.getElementById('modalRepoLink')
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function t(key) {
    return I18N[state.lang][key] || I18N.pt[key] || key;
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang === 'en' ? 'en' : 'pt-BR';
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      node.textContent = t(key);
    });
    els.langToggle.setAttribute('aria-pressed', state.lang === 'en' ? 'true' : 'false');
    els.langToggle.querySelectorAll('[data-lang-label]').forEach((span) => {
      span.classList.toggle('active', span.getAttribute('data-lang-label') === state.lang);
    });
    if (state.data && state.data.profile) {
      const p = state.data.profile;
      els.heroCv.href = state.lang === 'en' ? p.cvEn : p.cvPt;
      els.heroGithub.href = p.github;
      els.contactEmailLink.href = `mailto:${p.email}`;
      els.contactWhatsappLink.href = p.whatsapp;
      els.contactWhatsappVal.textContent = p.whatsappDisplay;
      els.contactGithubLink.href = p.github;
      els.contactLinkedinLink.href = p.linkedin;
    }
  }

  function updateCounts() {
    if (!state.data) return;
    const list = state.data.projects;
    const counts = {
      all: list.length,
      games: list.filter((p) => p.category === 'games').length,
      ia: list.filter((p) => p.category === 'ia').length,
      '3d': list.filter((p) => p.category === '3d').length
    };
    Object.entries(counts).forEach(([k, v]) => {
      const node = document.querySelector(`[data-count="${k}"]`);
      if (node) node.textContent = String(v);
    });
  }

  function renderProjects() {
    if (!state.data) return;
    els.projectsGrid.textContent = '';
    const filtered = state.data.projects.filter(
      (p) => state.filter === 'all' || p.category === state.filter
    );

    filtered.forEach((project) => {
      const loc = project[state.lang] || project.pt;
      const card = el('article', 'project-card');

      const mediaBtn = el('button', 'card-media');
      mediaBtn.type = 'button';
      mediaBtn.setAttribute('aria-label', `${t('openGallery')}: ${loc.title}`);
      mediaBtn.addEventListener('click', () => openModal(project, 0));

      const img = el('img');
      img.src = project.cover;
      img.alt = loc.title;
      img.loading = 'lazy';
      img.decoding = 'async';
      mediaBtn.appendChild(img);

      const badgeClass = project.category === '3d' ? 'card-badge d3' : `card-badge ${project.category}`;
      mediaBtn.appendChild(el('span', badgeClass, loc.badge));

      const body = el('div', 'card-body');
      body.appendChild(el('h3', '', loc.title));
      body.appendChild(el('p', 'card-subtitle', loc.subtitle));

      const tags = el('div', 'tag-list');
      loc.tags.slice(0, 4).forEach((tag) => tags.appendChild(el('span', '', tag)));
      body.appendChild(tags);

      const actions = el('div', 'card-actions');
      const openBtn = el(
        'button',
        'card-link-btn',
        project.compare ? t('openCompare') : t('openGallery')
      );
      openBtn.type = 'button';
      openBtn.addEventListener('click', () => openModal(project, 0));

      const repoLink = el('a', 'card-repo', t('repoLinkLabel'));
      repoLink.href = project.repoUrl;
      repoLink.target = '_blank';
      repoLink.rel = 'noopener noreferrer';

      actions.append(openBtn, repoLink);
      body.appendChild(actions);

      card.append(mediaBtn, body);
      els.projectsGrid.appendChild(card);
    });
  }

  function renderEcosystem() {
    if (!state.data) return;
    els.ecosystemTools.textContent = '';
    els.ecosystemGame.textContent = '';

    const tools = state.data.projects
      .filter((p) => p.ecosystemRole === 'tool')
      .sort((a, b) => (a.ecosystemOrder || 0) - (b.ecosystemOrder || 0));

    tools.forEach((tool, idx) => {
      const loc = tool[state.lang] || tool.pt;
      const btn = el('button', 'eco-tool-card');
      btn.type = 'button';
      btn.addEventListener('click', () => openModal(tool, 0));

      const img = el('img');
      img.src = tool.cover;
      img.alt = loc.title;
      img.loading = 'lazy';
      img.decoding = 'async';

      const info = el('div', 'eco-tool-info');
      info.appendChild(el('span', 'eco-step', `${t('ecoToolPrefix')}${idx + 1}`));
      info.appendChild(el('span', 'eco-name', loc.title.split(' — ')[0]));

      btn.append(img, info);
      els.ecosystemTools.appendChild(btn);
    });

    const game = state.data.projects.find((p) => p.ecosystemRole === 'game');
    if (game) {
      const loc = game[state.lang] || game.pt;
      const btn = el('button', 'eco-game-card');
      btn.type = 'button';
      btn.addEventListener('click', () => openModal(game, 0));

      const img = el('img');
      img.src = game.cover;
      img.alt = loc.title;
      img.loading = 'lazy';
      img.decoding = 'async';

      const info = el('div', 'eco-game-info');
      info.appendChild(el('span', 'eco-step', t('ecoGameLabel')));
      info.appendChild(el('h3', '', loc.title));
      info.appendChild(el('p', '', loc.subtitle));

      btn.append(img, info);
      els.ecosystemGame.appendChild(btn);
    }
  }

  function updateCompare(value) {
    const pct = Math.max(0, Math.min(100, Number(value)));
    els.compareBeforeClip.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    els.compareHandle.style.left = `${pct}%`;
  }

  function renderModalMedia() {
    const p = state.activeProject;
    if (!p) return;
    const loc = p[state.lang] || p.pt;
    const hasCompare = Boolean(p.compare);

    if (hasCompare && state.activeImageIndex === 0) {
      els.modalImage.hidden = true;
      els.compareContainer.hidden = false;
      els.compareBefore.src = p.compare.before;
      els.compareAfter.src = p.compare.after;
      els.compareBefore.alt = state.lang === 'en' ? p.compare.labelBeforeEn : p.compare.labelBeforePt;
      els.compareAfter.alt = state.lang === 'en' ? p.compare.labelAfterEn : p.compare.labelAfterPt;
      els.compareLabelBefore.textContent = els.compareBefore.alt;
      els.compareLabelAfter.textContent = els.compareAfter.alt;
      els.compareSlider.value = '50';
      updateCompare(50);
      els.modalPrevBtn.hidden = true;
      els.modalNextBtn.hidden = true;
      els.modalCaption.textContent = loc.subtitle;
    } else {
      const imgObj = p.images[state.activeImageIndex] || p.images[0];
      els.compareContainer.hidden = true;
      els.modalImage.hidden = false;
      els.modalImage.src = imgObj.src;
      const cap = state.lang === 'en' ? imgObj.captionEn : imgObj.captionPt;
      els.modalImage.alt = cap || loc.title;
      els.modalCaption.textContent = cap || loc.subtitle;
      const multi = p.images.length > 1;
      els.modalPrevBtn.hidden = !multi;
      els.modalNextBtn.hidden = !multi;
    }

    els.modalThumbs.textContent = '';
    if (!hasCompare && p.images.length > 1) {
      els.modalThumbs.hidden = false;
      p.images.forEach((im, idx) => {
        const tb = el('button', idx === state.activeImageIndex ? 'thumb-btn active' : 'thumb-btn');
        tb.type = 'button';
        tb.setAttribute('aria-label', `${loc.title} #${idx + 1}`);
        tb.addEventListener('click', () => {
          state.activeImageIndex = idx;
          renderModalMedia();
        });
        const ti = el('img');
        ti.src = im.src;
        ti.alt = '';
        ti.loading = 'lazy';
        tb.appendChild(ti);
        els.modalThumbs.appendChild(tb);
      });
    } else {
      els.modalThumbs.hidden = true;
    }
  }

  function openModal(project, index = 0) {
    state.activeProject = project;
    state.activeImageIndex = index;
    const loc = project[state.lang] || project.pt;

    els.modalBadge.textContent = loc.badge;
    els.modalTitle.textContent = loc.title;
    els.modalDescription.textContent = loc.description;
    els.modalRepoLink.href = project.repoUrl;

    els.modalHighlights.textContent = '';
    loc.highlights.forEach((item) => els.modalHighlights.appendChild(el('li', '', item)));

    els.modalTags.textContent = '';
    loc.tags.forEach((tag) => els.modalTags.appendChild(el('span', '', tag)));

    renderModalMedia();
    els.modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    els.modalCloseBtn.focus();
  }

  function closeModal() {
    els.modalBackdrop.hidden = true;
    document.body.style.overflow = '';
    state.activeProject = null;
  }

  function stepModalImage(delta) {
    const p = state.activeProject;
    if (!p || p.compare || p.images.length <= 1) return;
    state.activeImageIndex = (state.activeImageIndex + delta + p.images.length) % p.images.length;
    renderModalMedia();
  }

  function bindEvents() {
    els.langToggle.addEventListener('click', () => {
      state.lang = state.lang === 'pt' ? 'en' : 'pt';
      localStorage.setItem('cfm_lang', state.lang);
      applyStaticTranslations();
      renderProjects();
      renderEcosystem();
      if (state.activeProject) openModal(state.activeProject, state.activeImageIndex);
    });

    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filter = btn.getAttribute('data-filter') || 'all';
        document.querySelectorAll('.filter-btn').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        renderProjects();
      });
    });

    els.spotlightOpenBtn.addEventListener('click', () => {
      if (!state.data) return;
      const game = state.data.projects.find((p) => p.id === 'threadbound-game');
      if (game) openModal(game, 0);
    });

    document.querySelectorAll('[data-jump-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!state.data) return;
        const id = btn.getAttribute('data-jump-project');
        const target = state.data.projects.find((p) => p.id === id);
        if (target) openModal(target, 0);
      });
    });

    els.modalCloseBtn.addEventListener('click', closeModal);
    els.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === els.modalBackdrop) closeModal();
    });
    els.modalPrevBtn.addEventListener('click', () => stepModalImage(-1));
    els.modalNextBtn.addEventListener('click', () => stepModalImage(1));
    els.compareSlider.addEventListener('input', (e) => updateCompare(e.target.value));

    document.addEventListener('keydown', (e) => {
      if (els.modalBackdrop.hidden) return;
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft') stepModalImage(-1);
      else if (e.key === 'ArrowRight') stepModalImage(1);
    });

    els.copyEmailBtn.addEventListener('click', async () => {
      const email = state.data?.profile?.email || 'carlosmaschio48@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        els.copyEmailBtn.textContent = t('copiedBtn');
        setTimeout(() => {
          els.copyEmailBtn.textContent = t('copyBtn');
        }, 1600);
      } catch {
        els.copyEmailBtn.textContent = email;
      }
    });
  }

  async function init() {
    document.getElementById('footerYear').textContent = String(new Date().getFullYear());
    applyStaticTranslations();
    bindEvents();

    try {
      const res = await fetch('./projects.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      state.data = await res.json();
      applyStaticTranslations();
      updateCounts();
      renderProjects();
      renderEcosystem();
    } catch {
      els.dataError.textContent = t('loadError');
      els.dataError.hidden = false;
    }
  }

  init();
})();
