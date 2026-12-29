/* ==========================================================================
   K/ARCHIVE 2.0 — Multi-View Interactive App Engine
   ========================================================================== */
(function () {
  'use strict';
  const K = window.KPOP;
  if (!K || !Array.isArray(K.groups)) return;

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (v) => String(v == null ? '' : v).toLowerCase();
  const initialOf = (label) => {
    const clean = String(label || '').replace(/[^\p{L}\p{N}]+/gu, '');
    return (Array.from(clean).slice(0, 2).join('') || 'K').toUpperCase();
  };
  const wikiUrl = (title) => 'https://en.wikipedia.org/wiki/' + encodeURIComponent(String(title || '').replace(/ /g, '_'));

  /* ---------- Indexes ---------- */
  const genById = new Map(K.generations.map((g) => [g.id, g]));
  const companyById = new Map(K.companies.map((c) => [c.id, c]));
  const groupById = new Map(K.groups.map((g) => [g.id, g]));
  const externalById = new Map((K.external || []).map((e) => [e.id, e]));
  const PHOTOS = K.photos || {};
  const FAN_COLORS = K.fanColors || {};
  const TIER_META = (K.tiers && K.tiers.meta) || { order: ['S', 'A', 'B', 'C'], levels: {} };
  const TIER_ORDER = TIER_META.order || ['S', 'A', 'B', 'C'];
  const GROUP_TIER = (K.tiers && K.tiers.group) || {};
  const CONTROVERSY_KINDS = (K.controversies && K.controversies.kinds) || {};
  const ROMANCE_GROUP = (K.romance && K.romance.group) || {};
  const FANCULTURE = K.fanculture || {};

  const genColor = (id) => (genById.get(Number(id)) || {}).accent || '#ff5ca8';
  const tierOf = (g) => GROUP_TIER[g.id] || 'B';
  const tierColor = (t) => ((TIER_META.levels || {})[t] || {}).color || '#b7b3a8';
  const tierName = (t) => ((TIER_META.levels || {})[t] || {}).name || t;
  const fanPair = (g) => FAN_COLORS[g.id] || [genColor(g.gen), '#7c5cff'];
  const companyShort = (id) => (companyById.get(id) || {}).short || (companyById.get(id) || {}).name || id;
  const companyFull = (id) => (companyById.get(id) || {}).name || id;
  const statusLabel = (s) => ({ active: '活跃', hiatus: '间歇', disbanded: '解散', reunion: '重组', special: '特殊' }[s] || s || '');
  const activeCount = (g) => g.members.filter((m) => (K.isActiveMember ? K.isActiveMember(m) : true)).length;
  const realControversies = (g) => (K.realControversies ? K.realControversies(g) : []);

  const members = [];
  const memberById = new Map();
  const groupsByCompany = new Map();

  K.groups.forEach((g) => {
    g._tier = tierOf(g);
    g._fan = FANCULTURE[g.id] || null;
    g._romance = ROMANCE_GROUP[g.id] || [];
    g._controvAll = ((K.controversies && K.controversies.group) || {})[g.id] || [];
    g._controvReal = realControversies(g);
    g._serious = g._controvReal.some((c) => c.type === 'legal' || c.type === 'allegation');
    g._activeCount = activeCount(g);
    if (!groupsByCompany.has(g.company)) groupsByCompany.set(g.company, []);
    groupsByCompany.get(g.company).push(g);
    g.members.forEach((mem, idx) => {
      mem.id = g.id + '-' + idx;
      mem.groupId = g.id;
      mem.group = g;
      mem.gen = g.gen;
      mem.companyId = g.company;
      mem._hasPhoto = Boolean(PHOTOS[mem.wiki || mem.stage]);
      mem._active = K.isActiveMember ? K.isActiveMember(mem) : true;
      members.push(mem);
      memberById.set(mem.id, mem);
    });
  });

  function allGroupsForCompany(id) {
    const direct = groupsByCompany.get(id) || [];
    const children = K.companies.filter((c) => c.parent === id);
    const seen = new Set();
    const out = [];
    direct.concat(children.flatMap((c) => allGroupsForCompany(c.id))).forEach((g) => {
      if (!seen.has(g.id)) { seen.add(g.id); out.push(g); }
    });
    return out.sort((a, b) => a.gen - b.gen || String(a.debut).localeCompare(String(b.debut)));
  }

  // Search haystacks
  K.companies.forEach((c) => {
    c._h = [c.name, c.short, c.kind, c.camp, c.founder, c.tagline, c.story].join(' ').toLowerCase();
  });
  K.groups.forEach((g) => {
    g._h = [
      g.name, g.en, companyShort(g.company), companyFull(g.company), g.debut, g.type, g.fandom,
      g.tagline, g.story, g._tier + '级',
      (g.works || []).map((w) => w.t + ' ' + w.n).join(' '),
      g._fan ? g._fan.join(' ') : '',
      g.members.map((m) => m.stage + ' ' + m.real).join(' ')
    ].join(' ').toLowerCase();
  });
  members.forEach((m) => {
    m._h = [m.stage, m.real, m.role, m.nat, m.solo, m.group.name, m.group.en].join(' ').toLowerCase();
  });

  /* ---------- Storage (Favorites & Gacha Album) ---------- */
  const loadSet = (key) => {
    try { return new Set(JSON.parse(localStorage.getItem(key) || '[]')); } catch (e) { return new Set(); }
  };
  const saveSet = (key, set) => {
    try { localStorage.setItem(key, JSON.stringify(Array.from(set))); } catch (e) {}
  };
  const favGroups = loadSet('ka2_fav_groups');
  const favMembers = loadSet('ka2_fav_members');
  const albumSet = loadSet('ka2_album');

  /* ---------- State ---------- */
  const state = {
    view: 'home',
    heroGen: 3,
    eraGen: 4,
    tlIndex: 0,
    camp: 'ALL',
    compKind: '全部',
    groupMode: 'wall',
    groupGen: 0,
    groupTier: '',
    groupCompany: '',
    groupType: '',
    groupState: '',
    groupSort: 'tier',
    groupQuery: '',
    groupScenario: '',
    memberGen: 0,
    memberGroup: '',
    memberTier: '',
    memberQuery: '',
    memberPhotoOnly: false,
    memberFavOnly: false,
    memberLimit: 36,
    rateMode: 'tier',
    rateGen: 0,
    rateType: '',
    rateTierFocus: '',
    relTab: 'radar',
    radarFocus: 'bts',
    radarTypes: new Set(['owner', 'label', 'capital', 'lineage', 'rival', 'compare', 'alumni', 'survival']),
    romFilter: 'all',
    playTab: 'gacha',
    pkA: 'twice',
    pkB: 'blackpink',
    quizStreak: 0,
    quizTotal: 0,
    quizCorrect: 0,
    quizCurrent: null,
    drawerStack: [],
    drawerTab: 'overview'
  };

  /* ---------- Accent & Photo Helpers ---------- */
  function setAmbient(c1, c2) {
    document.documentElement.style.setProperty('--accent', c1 || '#ff5ca8');
    if (c2) document.documentElement.style.setProperty('--accent-2', c2);
  }

  function photoHTML(title, label, color, eager) {
    const src = PHOTOS[title];
    return '<div class="photo" style="--c:' + esc(color || '#ff5ca8') + '">' +
      '<span class="photo-mono">' + esc(initialOf(label)) + '</span>' +
      (src ? '<img src="' + esc(src) + '" alt="' + esc(label) + '" loading="' + (eager ? 'eager' : 'lazy') + '" decoding="async"' + (eager ? ' fetchpriority="high"' : '') + '>' : '') +
    '</div>';
  }

  function hydratePhotos(root) {
    $$('.photo img', root || document).forEach((img) => {
      if (img.complete && img.naturalWidth > 0) {
        img.classList.add('is-loaded');
        return;
      }
      if (img.dataset.bound) return;
      img.dataset.bound = '1';
      img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true });
      img.addEventListener('error', () => { img.remove(); }, { once: true });
    });
  }

  function biliMVLink(g, w) {
    const m = String(w.n || '').match(/《([^《》]+)》/);
    const q = [g.name, m ? m[1] : w.t, 'MV'].join(' ').replace(/[《》]/g, '').trim();
    return '<a class="d-mv-link" href="https://search.bilibili.com/all?keyword=' + encodeURIComponent(q) + '" target="_blank" rel="noopener noreferrer">▶ B 站找 MV</a>';
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2200);
  }

  /* ---------- Router ---------- */
  const VALID_VIEWS = ['home', 'generations', 'companies', 'groups', 'ratings', 'members', 'relations', 'play', 'career'];
  function navigate(hash, push) {
    const clean = String(hash || '#/home').replace(/^#\/?/, '');
    const parts = clean.split('/').filter(Boolean);
    let view = parts[0] || 'home';
    const sub = parts[1] || '';

    if (view === 'play' && ['gacha', 'pk', 'quiz'].includes(sub)) {
      state.playTab = sub;
    } else if (view === 'relations' && ['radar', 'survival', 'romance'].includes(sub)) {
      state.relTab = sub;
    }
    if (!VALID_VIEWS.includes(view)) view = 'home';
    state.view = view;

    if (push !== false) {
      const targetHash = '#/' + view + (view === 'play' ? '/' + state.playTab : view === 'relations' ? '/' + state.relTab : '');
      if (window.location.hash !== targetHash) history.replaceState(null, '', targetHash);
    }

    $$('.view').forEach((sec) => {
      const active = sec.getAttribute('data-view') === view;
      sec.hidden = !active;
      sec.classList.toggle('is-active', active);
    });
    $$('[data-nav]').forEach((a) => {
      a.classList.toggle('is-active', a.getAttribute('data-nav') === view);
    });

    if (view === 'home') {
      const g = genById.get(state.heroGen);
      setAmbient(g ? g.accent : '#ff5ca8', '#7c5cff');
    } else if (view === 'generations') {
      const g = genById.get(state.eraGen);
      setAmbient(g ? g.accent : '#3ef2b2', '#7c5cff');
      renderGenerations();
    } else if (view === 'companies') {
      setAmbient('#619dff', '#c084ff');
      renderCompanies();
    } else if (view === 'groups') {
      setAmbient(state.groupGen ? genColor(state.groupGen) : '#ff5ca8', '#7c5cff');
      renderGroups();
    } else if (view === 'ratings') {
      setAmbient('#ffd452', '#ff5ca8');
      renderRatings();
    } else if (view === 'members') {
      setAmbient(state.memberGen ? genColor(state.memberGen) : '#c084ff', '#3ef2b2');
      renderMembers();
    } else if (view === 'relations') {
      setAmbient('#3ef2b2', '#619dff');
      switchRelTab(state.relTab);
    } else if (view === 'play') {
      setAmbient('#ffd452', '#ff5ca8');
      switchPlayTab(state.playTab);
    }
    document.body.dataset.view = view;
    window.dispatchEvent(new CustomEvent('kpop:view', { detail: { view, sub } }));
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  /* ---------- HOME ---------- */
  function renderHome() {
    const statInline = $('#hero-stat-inline');
    if (statInline) statInline.textContent = K.groups.length + ' 组团体 / ' + members.length + ' 位成员 / ' + K.companies.length + ' 家公司';

    // Slanted photo mosaic from real local group photos
    const mosaic = $('#hero-mosaic');
    if (mosaic) {
      const withPhotos = K.groups.filter((g) => PHOTOS[g.wiki || g.name]);
      const sample = withPhotos.slice(0, 24);
      mosaic.innerHTML = sample.map((g) =>
        '<div class="mosaic-tile"><img src="' + esc(PHOTOS[g.wiki || g.name]) + '" alt="" loading="lazy"></div>'
      ).join('');
    }

    renderHeroSpotlight();

    const portals = [
      { num: '01', view: 'generations', title: '世代', stat: '5 个世代 · 1996→2026', color: '#ffd452' },
      { num: '02', view: 'companies', title: '公司', stat: K.companies.length + ' 家巨头与厂牌', color: '#619dff' },
      { num: '03', view: 'groups', title: '团体', stat: K.groups.length + ' 组海报档案', color: '#ff5ca8' },
      { num: '04', view: 'ratings', title: '评级', stat: 'S/A/B/C 综合实力榜', color: '#ff9a3c' },
      { num: '05', view: 'members', title: '成员', stat: members.length + ' 张 3D 小卡', color: '#c084ff' },
      { num: '06', view: 'relations', title: '关系', stat: '最短路径 + 雷达', color: '#3ef2b2' }
    ];
    const grid = $('#home-portal-grid');
    if (grid) {
      grid.innerHTML = portals.map((p) =>
        '<a class="portal-card" href="#/' + p.view + '" style="--c:' + p.color + '">' +
          '<span class="portal-num">' + p.num + '</span>' +
          '<h3>' + p.title + '</h3>' +
          '<div class="portal-stat">' + esc(p.stat) + '</div>' +
          '<span class="portal-arrow">进入展厅 →</span>' +
        '</a>'
      ).join('');
    }
  }

  function renderHeroSpotlight() {
    const gen = genById.get(state.heroGen) || K.generations[2];
    const coverGroup = (gen.icons || []).map((id) => groupById.get(id)).find((g) => g && PHOTOS[g.wiki || g.name]) || K.groups.find((g) => g.gen === gen.id);
    const cover = $('#spotlight-cover');
    const meta = $('#spotlight-meta');
    const tabs = $('#spotlight-tabs');
    setAmbient(gen.accent, '#7c5cff');

    if (cover && coverGroup) {
      cover.innerHTML = photoHTML(coverGroup.wiki || coverGroup.name, coverGroup.name, gen.accent, true);
      hydratePhotos(cover);
    }
    if (meta) {
      meta.style.setProperty('--c', gen.accent);
      meta.innerHTML = '<div class="spot-kicker">GEN 0' + gen.id + ' · ' + esc(gen.years) + '</div>' +
        '<h3 class="spot-title">' + esc(gen.name) + ' · ' + esc(gen.label) + '</h3>' +
        '<p class="spot-sub">' + esc(gen.sub) + '</p>' +
        '<a class="spot-go" href="#/groups" data-jump-gen="' + gen.id + '">直接看这代团体 →</a>';
    }
    if (tabs) {
      tabs.innerHTML = K.generations.map((g) =>
        '<button type="button" class="' + (g.id === gen.id ? 'is-active' : '') + '" data-hero-gen="' + g.id + '" style="--c:' + g.accent + '">' +
          '<b>0' + g.id + '</b><span>' + esc(g.years.slice(0, 4)) + '</span>' +
        '</button>'
      ).join('');
    }
  }

  /* ---------- GENERATIONS ---------- */
  function renderGenerations() {
    const gen = genById.get(state.eraGen) || K.generations[3];
    setAmbient(gen.accent, '#7c5cff');

    const tabs = $('#era-tabs');
    if (tabs) {
      tabs.innerHTML = K.generations.map((g) =>
        '<button type="button" class="era-tab' + (g.id === gen.id ? ' is-active' : '') + '" data-era-gen="' + g.id + '" style="--c:' + g.accent + '">' +
          '<span class="et-num">GEN 0' + g.id + '</span>' +
          '<strong>' + esc(g.label) + '</strong>' +
          '<span>' + esc(g.years) + '</span>' +
        '</button>'
      ).join('');
    }

    const showcase = $('#era-showcase');
    if (showcase) {
      const repGroups = (gen.icons || []).map((id) => groupById.get(id)).filter(Boolean);
      const genGroupTotal = K.groups.filter((g) => g.gen === gen.id).length;
      showcase.style.setProperty('--c', gen.accent);
      showcase.innerHTML =
        '<div class="era-top-grid">' +
          '<div>' +
            '<div class="era-year-big">' + esc(gen.years) + '</div>' +
            '<h2>' + esc(gen.name) + ' · ' + esc(gen.label) + '</h2>' +
            '<p class="era-summary">' + esc(gen.summary) + '</p>' +
            '<div class="era-traits">' + (gen.traits || []).slice(0, 4).map((t) => '<span>' + esc(t) + '</span>').join('') + '</div>' +
          '</div>' +
          '<div class="era-right-panel">' +
            '<div class="era-shift">' + esc(gen.shift) + '</div>' +
            '<div class="era-comp-chips">' + (gen.companies || []).map((cid) => '<button type="button" data-open-company="' + cid + '">' + esc(companyShort(cid)) + '</button>').join('') + '</div>' +
            '<a class="btn-solid small" href="#/groups" data-jump-gen="' + gen.id + '">查看全部 ' + genGroupTotal + ' 组' + esc(gen.name) + '团体 →</a>' +
          '</div>' +
        '</div>' +
        '<div class="era-group-row">' +
          repGroups.map((g) =>
            '<button type="button" class="era-mini-poster" data-open-group="' + g.id + '" style="--c:' + gen.accent + '">' +
              photoHTML(g.wiki || g.name, g.name, gen.accent) +
              '<div class="era-mini-info"><strong>' + esc(g.name) + '</strong><span>' + esc(companyShort(g.company)) + ' · ' + esc(g.debut.slice(0, 4)) + '</span></div>' +
            '</button>'
          ).join('') +
        '</div>';
      hydratePhotos(showcase);
    }

    renderTimeline();
    window.dispatchEvent(new CustomEvent('kpop:generation', { detail: { gen } }));
  }

  function renderTimeline() {
    const items = K.timeline || [];
    if (!items.length) return;
    state.tlIndex = Math.max(0, Math.min(items.length - 1, state.tlIndex));
    const cur = items[state.tlIndex];
    const yearsEl = $('#tl-years');
    const stageEl = $('#tl-stage');
    if (yearsEl) {
      yearsEl.innerHTML = items.map((t, i) =>
        '<button type="button" class="tl-year-chip' + (i === state.tlIndex ? ' is-active' : '') + '" data-tl-index="' + i + '">' + esc(t.y) + '</button>'
      ).join('');
      const activeBtn = $('.tl-year-chip.is-active', yearsEl);
      if (activeBtn) activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    if (stageEl) {
      stageEl.innerHTML =
        '<div class="tl-stage-year">' + esc(cur.y) + '</div>' +
        '<div class="tl-stage-copy"><h3>' + esc(cur.title) + '</h3><p>' + esc(cur.text) + '</p>' +
        '<div class="tl-stage-index">转折节点 ' + (state.tlIndex + 1) + ' / ' + items.length + '</div></div>';
    }
  }

  /* ---------- COMPANIES ---------- */
  const CAMPS = [
    { key: 'ALL', label: '全部阵营', ids: null },
    { key: 'HYBE', label: 'HYBE 多厂牌', ids: ['hybe', 'bighit', 'pledis', 'belift', 'source', 'ador', 'koz'] },
    { key: 'KAKAO', label: 'Kakao / SM 系', ids: ['sm', 'starship', 'highup', 'ist'] },
    { key: 'CJ', label: 'CJ ENM', ids: ['wakeone'] },
    { key: 'RBW', label: 'RBW 集团', ids: ['rbw', 'dsp', 'wm'] },
    { key: 'IND', label: '独立 / 中小强社', ids: ['jyp', 'yg', 'theblacklabel', 'cube', 'fnc', 'kq', 's2', 'fantagio', 'drmusic', 'woollim', 'jellyfish', 'mbk', 'modhaus', 'brave', 'yuehua', 'attrakt', 'topmedia', 'mystic', 'vlast', 'indie'] }
  ];

  function renderCompanies() {
    const campTabs = $('#company-camp-tabs');
    if (campTabs) {
      campTabs.innerHTML = CAMPS.map((c) =>
        '<button type="button" class="camp-tab' + (state.camp === c.key ? ' is-active' : '') + '" data-camp="' + c.key + '">' + esc(c.label) + '</button>'
      ).join('');
    }
    const kinds = ['全部', '巨头', '厂牌', '中型', '平台', '小型'];
    const kindChips = $('#company-kind-chips');
    if (kindChips) {
      kindChips.innerHTML = kinds.map((k) =>
        '<button type="button" class="' + (state.compKind === k ? 'is-active' : '') + '" data-comp-kind="' + k + '">' + esc(k) + '</button>'
      ).join('');
    }
    const activeCamp = CAMPS.find((c) => c.key === state.camp) || CAMPS[0];
    const list = K.companies.filter((c) => {
      if (activeCamp.ids && !activeCamp.ids.includes(c.id)) return false;
      if (state.compKind !== '全部' && c.kind !== state.compKind) return false;
      return true;
    });
    const count = $('#company-count');
    if (count) count.innerHTML = '共 <b>' + list.length + '</b> 家公司 / 厂牌';

    const wall = $('#company-wall');
    if (wall) {
      wall.innerHTML = list.map((c) => {
        const gs = allGroupsForCompany(c.id);
        const tally = { S: 0, A: 0, B: 0, C: 0 };
        gs.forEach((g) => { tally[g._tier] = (tally[g._tier] || 0) + 1; });
        const tierPills = TIER_ORDER.filter((lv) => tally[lv]).map((lv) => '<span class="ct-pill" style="--tc:' + tierColor(lv) + '">' + lv + '×' + tally[lv] + '</span>').join('');
        const photos = gs.map((g) => PHOTOS[g.wiki || g.name]).filter(Boolean).slice(0, 4);
        const mediaHTML = photos.length
          ? '<div class="comp-media"><div class="comp-media-grid">' + photos.map((src) => '<span><img src="' + esc(src) + '" alt="" loading="lazy"></span>').join('') + '</div><i>旗下团体</i></div>'
          : '';
        const logo = (K.companyLogos || {})[c.id];
        const markHTML = logo
          ? '<div class="comp-mono comp-logo"><img src="' + esc(logo) + '" alt=""></div>'
          : '<div class="comp-mono">' + esc(c.monogram) + '</div>';
        return '<button type="button" class="comp-tile" data-open-company="' + c.id + '" style="--c:' + c.color + '">' +
          mediaHTML +
          '<div class="comp-tile-top">' + markHTML + '<span class="pill-tag">' + esc(c.kind) + '</span></div>' +
          '<h3>' + esc(c.name) + '</h3>' +
          '<p class="comp-tag">' + esc(c.tagline) + '</p>' +
          (tierPills ? '<div class="comp-tier-pills">' + tierPills + '</div>' : '') +
          '<div class="comp-foot"><span>' + esc(c.founded.slice(0, 4)) + ' · ' + esc(c.camp.split(' ')[0]) + '</span><b>' + gs.length + ' 组 →</b></div>' +
        '</button>';
      }).join('');
    }

    const extras = $('#extras-grid');
    if (extras && !extras.innerHTML) {
      extras.innerHTML = (K.extras || []).map((e) =>
        '<div class="extra-tile"><strong>' + esc(e.name) + '</strong><span>' + esc(e.note) + '</span></div>'
      ).join('');
    }
  }

  /* ---------- GROUPS ---------- */
  function populateSelectsOnce() {
    const gComp = $('#group-company-select');
    if (gComp && gComp.options.length <= 1) {
      const comps = K.companies.filter((c) => (groupsByCompany.get(c.id) || []).length).sort((a, b) => a.name.localeCompare(b.name));
      gComp.innerHTML = '<option value="">全部公司</option>' + comps.map((c) => '<option value="' + c.id + '">' + esc(c.short) + ' · ' + esc(c.name) + '</option>').join('');
    }
    const mGroup = $('#member-group-select');
    if (mGroup && mGroup.options.length <= 1) {
      let html = '<option value="">全部团体</option>';
      K.generations.forEach((gen) => {
        const gs = K.groups.filter((g) => g.gen === gen.id);
        html += '<optgroup label="' + esc(gen.name) + '">' + gs.map((g) => '<option value="' + g.id + '">' + esc(g.name) + '</option>').join('') + '</optgroup>';
      });
      mGroup.innerHTML = html;
    }
    const nodeOpts =
      '<optgroup label="公司 / 厂牌">' + K.companies.map((c) => '<option value="' + c.id + '">' + esc(c.name) + '</option>').join('') + '</optgroup>' +
      '<optgroup label="团体">' + K.groups.map((g) => '<option value="' + g.id + '">' + esc(g.name) + '</option>').join('') + '</optgroup>' +
      '<optgroup label="其他节点">' + (K.external || []).map((e) => '<option value="' + e.id + '">' + esc(e.name) + '</option>').join('') + '</optgroup>';
    ['#radar-select', '#pf-a', '#pf-b'].forEach((sel) => {
      const el = $(sel);
      if (el && !el.innerHTML) el.innerHTML = nodeOpts;
    });
    if ($('#pf-a')) $('#pf-a').value = 'hot';
    if ($('#pf-b')) $('#pf-b').value = 'riize';

    const gOpts = K.groups.slice().sort((a, b) => a.gen - b.gen || a.name.localeCompare(b.name))
      .map((g) => '<option value="' + g.id + '">GEN 0' + g.gen + ' · ' + esc(g.name) + '</option>').join('');
    ['#pk-a', '#pk-b'].forEach((sel) => {
      const el = $(sel);
      if (el && !el.innerHTML) el.innerHTML = gOpts;
    });
    if ($('#pk-a')) $('#pk-a').value = state.pkA;
    if ($('#pk-b')) $('#pk-b').value = state.pkB;
  }

  function filteredGroups() {
    const q = norm(state.groupQuery).trim();
    const list = K.groups.filter((g) => {
      if (state.groupGen && g.gen !== state.groupGen) return false;
      if (state.groupTier && g._tier !== state.groupTier) return false;
      if (state.groupCompany && g.company !== state.groupCompany) return false;
      if (state.groupType && g.type !== state.groupType) return false;
      if (state.groupState && g.state !== state.groupState) return false;
      if (state.groupScenario === 'top' && g._tier !== 'S') return false;
      if (state.groupScenario === 'girl' && g.type !== '女团') return false;
      if (state.groupScenario === 'boy' && g.type !== '男团') return false;
      if (state.groupScenario === 'romance' && !g._romance.length) return false;
      if (state.groupScenario === 'serious' && !g._serious) return false;
      if (state.groupScenario === 'fav' && !favGroups.has(g.id)) return false;
      if (q && g._h.indexOf(q) === -1) return false;
      return true;
    });
    if (state.groupSort === 'debut') list.sort((a, b) => String(a.debut).localeCompare(String(b.debut)));
    else if (state.groupSort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    else if (state.groupSort === 'members') list.sort((a, b) => b._activeCount - a._activeCount);
    else list.sort((a, b) => TIER_ORDER.indexOf(a._tier) - TIER_ORDER.indexOf(b._tier) || String(a.debut).localeCompare(String(b.debut)));
    return list;
  }

  function renderGroups() {
    const pills = $('#group-gen-pills');
    if (pills) {
      pills.innerHTML = '<button type="button" class="' + (!state.groupGen ? 'is-active' : '') + '" data-g-gen="0">全部</button>' +
        K.generations.map((g) => '<button type="button" style="--c:' + g.accent + '" class="' + (state.groupGen === g.id ? 'is-active' : '') + '" data-g-gen="' + g.id + '">' + g.id + '代</button>').join('');
    }
    const tierBar = $('#group-tier-bar');
    if (tierBar) {
      const cnt = { S: 0, A: 0, B: 0, C: 0 };
      K.groups.forEach((g) => { cnt[g._tier] = (cnt[g._tier] || 0) + 1; });
      tierBar.innerHTML =
        TIER_ORDER.map((lv) =>
          '<button type="button" class="tier-bar-pill' + (state.groupTier === lv ? ' is-active' : '') + '" data-g-tier="' + lv + '" style="--tc:' + tierColor(lv) + '"><b>' + lv + ' 级</b> ' + cnt[lv] + ' 组</button>'
        ).join('') +
        '<a href="#/ratings" class="tier-bar-pill" style="--tc:#ffd452;margin-left:auto">打开完整评级大厅 →</a>';
    }
    $$('#group-scenario-chips button').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-scenario') === state.groupScenario);
    });
    $$('#group-mode-switch button').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-group-mode') === state.groupMode);
    });
    $('#group-wall-wrap').hidden = state.groupMode !== 'wall';
    $('#group-tier-wrap').hidden = state.groupMode !== 'tier';

    // Active filter badge count
    const extraCount = [state.groupTier, state.groupCompany, state.groupType, state.groupState].filter(Boolean).length;
    const dot = $('#group-active-filter-count');
    if (dot) { dot.hidden = extraCount === 0; dot.textContent = extraCount; }

    // Sync select values
    if ($('#group-tier-select')) $('#group-tier-select').value = state.groupTier;
    if ($('#group-company-select')) $('#group-company-select').value = state.groupCompany;
    if ($('#group-type-select')) $('#group-type-select').value = state.groupType;
    if ($('#group-state-select')) $('#group-state-select').value = state.groupState;
    if ($('#group-sort-select')) $('#group-sort-select').value = state.groupSort;
    if ($('#group-search') && $('#group-search').value !== state.groupQuery) $('#group-search').value = state.groupQuery;

    const list = filteredGroups();
    const count = $('#group-count');
    if (count) count.innerHTML = '显示 <b>' + list.length + '</b> / ' + K.groups.length + ' 组团体';

    const empty = $('#group-empty');
    if (empty) empty.hidden = list.length > 0;

    if (state.groupMode === 'wall') {
      const grid = $('#group-grid');
      if (grid) {
        grid.innerHTML = list.map((g) => {
          const [fc, fc2] = fanPair(g);
          const fav = favGroups.has(g.id);
          const memLabel = g._activeCount === g.members.length ? g.members.length + '人' : '现' + g._activeCount + '/历' + g.members.length;
          return '<div class="poster-card" role="button" tabindex="0" data-open-group="' + g.id + '" style="--c:' + genColor(g.gen) + ';--fc:' + fc + ';--fc2:' + fc2 + ';--tc:' + tierColor(g._tier) + '">' +
            photoHTML(g.wiki || g.name, g.name, fc) +
            '<div class="poster-top">' +
              '<div class="poster-badges"><span class="p-badge">0' + g.gen + '</span><span class="p-badge p-badge-tier">' + g._tier + '</span></div>' +
              '<button type="button" class="poster-fav' + (fav ? ' is-fav' : '') + '" data-fav-group="' + g.id + '" aria-label="收藏">' + (fav ? '★' : '☆') + '</button>' +
            '</div>' +
            '<div class="poster-info">' +
              '<div class="poster-meta"><i class="swatch-dot" style="background:' + fc + ';color:' + fc + '"></i>' + esc(companyShort(g.company)) + ' · ' + esc(g.debut.slice(0, 4)) + '</div>' +
              '<h3>' + esc(g.name) + '</h3>' +
              '<p class="poster-tag">' + esc(g.tagline) + '</p>' +
              '<div class="poster-mini-foot"><span>' + memLabel + '</span>' + (g._controvReal.length ? '<span>争议 ' + g._controvReal.length + '</span>' : '') + (g._romance.length ? '<span>恋/婚 ' + g._romance.length + '</span>' : '') + '</div>' +
            '</div>' +
          '</div>';
        }).join('');
        hydratePhotos(grid);
      }
    } else {
      const wall = $('#tier-wall');
      if (wall) {
        wall.innerHTML = TIER_ORDER.map((level) => {
          const gs = list.filter((g) => g._tier === level);
          if (!gs.length) return '';
          return '<div class="tier-lane" style="--c:' + tierColor(level) + '">' +
            '<div class="tier-lane-head"><div class="tier-lane-letter">' + level + '</div><strong>' + esc(tierName(level)) + '</strong><span>' + gs.length + ' 组</span></div>' +
            '<div class="tier-lane-grid">' + gs.map((g) =>
              '<button type="button" class="tier-chip-btn" data-open-group="' + g.id + '">' +
                photoHTML(g.wiki || g.name, g.name, fanPair(g)[0]) +
                '<span>' + esc(g.name) + '</span>' +
              '</button>'
            ).join('') + '</div>' +
          '</div>';
        }).join('');
        hydratePhotos(wall);
      }
    }
  }

  /* ---------- RATINGS HALL ---------- */
  function renderRatings() {
    $$('#rating-mode-switch button').forEach((b) => b.classList.toggle('is-active', b.dataset.rateMode === state.rateMode));
    $$('#rate-type-switch button').forEach((b) => b.classList.toggle('is-active', b.dataset.rateType === state.rateType));

    const baseList = K.groups.filter((g) => {
      if (state.rateGen && g.gen !== state.rateGen) return false;
      if (state.rateType && g.type !== state.rateType) return false;
      return true;
    });

    const summary = $('#rate-summary-strip');
    if (summary) {
      const counts = { S: 0, A: 0, B: 0, C: 0 };
      baseList.forEach((g) => { counts[g._tier] = (counts[g._tier] || 0) + 1; });
      summary.innerHTML = TIER_ORDER.map((lv) => {
        const meta = (TIER_META.levels || {})[lv] || {};
        const pct = baseList.length ? Math.round(counts[lv] / baseList.length * 100) : 0;
        return '<button type="button" class="rate-stat-card' + (state.rateTierFocus === lv ? ' is-active' : '') + '" data-rate-focus="' + lv + '" style="--c:' + tierColor(lv) + '">' +
          '<div class="rate-stat-letter">' + lv + '</div>' +
          '<div class="rate-stat-meta"><strong>' + esc(meta.name || lv) + '</strong><span>' + counts[lv] + ' 组 · 占 ' + pct + '%</span></div>' +
        '</button>';
      }).join('');
    }

    const genPills = $('#rate-gen-pills');
    if (genPills) {
      genPills.innerHTML = '<button type="button" class="' + (!state.rateGen ? 'is-active' : '') + '" data-r-gen="0">全部世代</button>' +
        K.generations.map((g) => '<button type="button" style="--c:' + g.accent + '" class="' + (state.rateGen === g.id ? 'is-active' : '') + '" data-r-gen="' + g.id + '">' + g.id + '代</button>').join('');
    }

    const container = $('#rating-content');
    if (!container) return;

    if (state.rateMode === 'tier') {
      const tiers = state.rateTierFocus ? [state.rateTierFocus] : TIER_ORDER;
      container.innerHTML = tiers.map((lv) => {
        const meta = (TIER_META.levels || {})[lv] || {};
        const gs = baseList.filter((g) => g._tier === lv).sort((a, b) => a.gen - b.gen || String(a.debut).localeCompare(String(b.debut)));
        return '<div class="rate-lane" style="--c:' + tierColor(lv) + '">' +
          '<div class="rate-lane-head"><div class="rl-big">' + lv + '</div><strong>' + esc(meta.name || lv) + ' · ' + gs.length + ' 组</strong><small>' + esc(meta.desc || '') + '</small></div>' +
          '<div class="rate-lane-grid">' + gs.map((g) =>
            '<button type="button" class="rate-poster" data-open-group="' + g.id + '" style="--c:' + tierColor(lv) + '">' +
              photoHTML(g.wiki || g.name, g.name, fanPair(g)[0]) +
              '<div class="rate-poster-lbl"><strong>' + esc(g.name) + '</strong><span>0' + g.gen + ' · ' + esc(companyShort(g.company)) + '</span></div>' +
            '</button>'
          ).join('') + '</div>' +
        '</div>';
      }).join('');
      hydratePhotos(container);
    } else if (state.rateMode === 'gen') {
      const gens = state.rateGen ? [genById.get(state.rateGen)] : K.generations;
      container.innerHTML = '<div class="rate-gen-grid">' + gens.filter(Boolean).map((gen) => {
        const gs = baseList.filter((g) => g.gen === gen.id);
        return '<div class="rate-gen-card" style="--c:' + gen.accent + '">' +
          '<div class="rate-gen-head"><h3>' + esc(gen.name) + ' · ' + esc(gen.label) + '</h3><span class="count-label">' + esc(gen.years) + ' · 共 ' + gs.length + ' 组</span></div>' +
          '<div class="rate-gen-rows">' + TIER_ORDER.map((lv) => {
            const sub = gs.filter((g) => g._tier === lv);
            return '<div class="rate-gen-col" style="--tc:' + tierColor(lv) + '">' +
              '<div class="rate-gen-col-head"><span>' + lv + ' 级</span><span>' + sub.length + '</span></div>' +
              '<div class="rate-mini-chips">' + (sub.length ? sub.map((g) => '<button type="button" data-open-group="' + g.id + '">' + esc(g.name) + '</button>').join('') : '<span style="color:var(--dim);font-size:11px">—</span>') + '</div>' +
            '</div>';
          }).join('') + '</div>' +
        '</div>';
      }).join('') + '</div>';
    } else {
      const rows = K.companies.map((c) => {
        const gs = allGroupsForCompany(c.id).filter((g) => {
          if (state.rateGen && g.gen !== state.rateGen) return false;
          if (state.rateType && g.type !== state.rateType) return false;
          return true;
        });
        const tally = { S: 0, A: 0, B: 0, C: 0 };
        gs.forEach((g) => { tally[g._tier] = (tally[g._tier] || 0) + 1; });
        const score = tally.S * 10 + tally.A * 5 + tally.B * 2 + tally.C * 1;
        return { c, gs, tally, score };
      }).filter((r) => r.gs.length > 0).sort((a, b) => b.score - a.score || b.gs.length - a.gs.length);

      const maxTotal = Math.max(1, ...rows.map((r) => r.gs.length));
      container.innerHTML = '<div class="rate-comp-list">' + rows.map((r, i) =>
        '<button type="button" class="rate-comp-row" data-open-company="' + r.c.id + '" style="--c:' + r.c.color + '">' +
          '<div class="rc-rank">' + (i + 1) + '</div>' +
          '<div class="rc-name"><strong>' + esc(r.c.name) + '</strong><span>' + esc(r.c.kind) + ' · 积分 ' + r.score + '</span></div>' +
          '<div class="rc-bar">' + TIER_ORDER.map((lv) => r.tally[lv] ? '<div class="rc-seg" style="width:' + (r.tally[lv] / maxTotal * 100).toFixed(1) + '%;background:' + tierColor(lv) + '" title="' + lv + '级 ' + r.tally[lv] + '组"></div>' : '').join('') + '</div>' +
          '<div class="rc-tally">' + TIER_ORDER.filter((lv) => r.tally[lv]).map((lv) => lv + '×' + r.tally[lv]).join(' · ') + '</div>' +
        '</button>'
      ).join('') + '</div>';
    }
  }

  /* ---------- MEMBERS: 3D HOLOGRAPHIC PHOTOCARDS ---------- */
  function renderMembers() {
    const pills = $('#member-gen-pills');
    if (pills) {
      pills.innerHTML = '<button type="button" class="' + (!state.memberGen ? 'is-active' : '') + '" data-m-gen="0">全部</button>' +
        K.generations.map((g) => '<button type="button" style="--c:' + g.accent + '" class="' + (state.memberGen === g.id ? 'is-active' : '') + '" data-m-gen="' + g.id + '">' + g.id + '代</button>').join('');
    }
    const q = norm(state.memberQuery).trim();
    const list = members.filter((m) => {
      if (state.memberGen && m.gen !== state.memberGen) return false;
      if (state.memberGroup && m.groupId !== state.memberGroup) return false;
      if (state.memberTier && m.group._tier !== state.memberTier) return false;
      if (state.memberPhotoOnly && !m._hasPhoto) return false;
      if (state.memberFavOnly && !favMembers.has(m.id)) return false;
      if (q && m._h.indexOf(q) === -1) return false;
      return true;
    });
    const count = $('#member-count');
    if (count) count.innerHTML = '显示 <b>' + Math.min(state.memberLimit, list.length) + '</b> / ' + list.length + ' 张小卡';

    const grid = $('#member-grid');
    const slice = list.slice(0, state.memberLimit);
    if (grid) {
      grid.innerHTML = slice.map((m) => {
        const fc = fanPair(m.group)[0];
        const fav = favMembers.has(m.id);
        return '<div class="photocard" role="button" tabindex="0" data-open-member="' + m.id + '" style="--c:' + fc + '">' +
          '<div class="photocard-foil"></div>' +
          '<div class="photocard-img">' +
            photoHTML(m.wiki || m.stage, m.stage, fc) +
            '<span class="pc-tier-badge" style="--tc:' + tierColor(m.group._tier) + '">' + m.group._tier + '</span>' +
            (m.flag ? '<span class="photocard-status" style="left:auto;right:8px;top:40px">' + esc(m.flag) + '</span>' : '') +
            '<button type="button" class="photocard-fav' + (fav ? ' is-fav' : '') + '" data-fav-member="' + m.id + '" aria-label="收藏成员">' + (fav ? '★' : '☆') + '</button>' +
          '</div>' +
          '<div class="photocard-caption">' +
            '<div class="photocard-stage">' + esc(m.stage) + '</div>' +
            '<div class="photocard-group">' + esc(m.group.name) + ' · ' + m.group._tier + '</div>' +
          '</div>' +
        '</div>';
      }).join('');
      hydratePhotos(grid);
    }

    const more = $('#member-load-more');
    if (more) {
      more.hidden = list.length <= state.memberLimit;
      more.textContent = '加载更多小卡（剩余 ' + (list.length - state.memberLimit) + '）';
    }
    const empty = $('#member-empty');
    if (empty) empty.hidden = list.length > 0;
  }

  // Smooth 3D tilt for holographic photocards
  document.addEventListener('pointermove', (e) => {
    const card = e.target instanceof Element ? e.target.closest('.photocard') : null;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    card.style.setProperty('--rx', ((0.5 - py) * 14).toFixed(2) + 'deg');
    card.style.setProperty('--ry', ((px - 0.5) * 14).toFixed(2) + 'deg');
    card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
    card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
  });
  document.addEventListener('pointerout', (e) => {
    const card = e.target instanceof Element ? e.target.closest('.photocard') : null;
    if (!card) return;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  });

  /* ---------- RELATIONS + BFS SHORTEST PATH ---------- */
  const REL_META = {
    owner: { label: '同门', color: '#8f8c9f' },
    label: { label: '厂牌', color: '#c8ff4f' },
    capital: { label: '资本', color: '#ffd452' },
    lineage: { label: '谱系', color: '#619dff' },
    rival: { label: '对垒', color: '#ff5e5e' },
    compare: { label: '对照', color: '#3ef2b2' },
    alumni: { label: '流转', color: '#ff9a3c' },
    survival: { label: '选秀', color: '#c084ff' }
  };

  function nodeInfo(id) {
    if (companyById.has(id)) {
      const c = companyById.get(id);
      return { id, kind: 'company', name: c.name, label: c.short, color: c.color, wiki: c.wiki || c.name, sub: c.kind + ' · ' + c.camp, desc: c.story };
    }
    if (groupById.has(id)) {
      const g = groupById.get(id);
      return { id, kind: 'group', name: g.name, label: g.name, color: fanPair(g)[0], wiki: g.wiki || g.name, sub: 'GEN 0' + g.gen + ' · ' + companyShort(g.company) + ' · ' + g._tier + '级', desc: g.tagline };
    }
    if (externalById.has(id)) {
      const e = externalById.get(id);
      return { id, kind: 'external', name: e.name, label: e.name, color: e.color || '#a6a3b0', wiki: e.name, sub: e.kind + ' · ' + e.years, desc: e.note };
    }
    return null;
  }

  function buildAdjacency() {
    const adj = new Map();
    const pushEdge = (a, b, type, label, note) => {
      if (!a || !b || a === b || !nodeInfo(a) || !nodeInfo(b)) return;
      if (!adj.has(a)) adj.set(a, []);
      if (!adj.has(b)) adj.set(b, []);
      adj.get(a).push({ to: b, type, label, note });
      adj.get(b).push({ to: a, type, label, note });
    };
    K.groups.forEach((g) => pushEdge(g.id, g.company, 'owner', '所属公司', companyShort(g.company)));
    K.companies.forEach((c) => { if (c.parent) pushEdge(c.id, c.parent, 'label', '母公司', companyShort(c.parent)); });
    (K.relations || []).forEach((r) => pushEdge(r.a, r.b, r.type, r.label, r.note));
    return adj;
  }
  const ADJ = buildAdjacency();

  function shortestPath(start, goal) {
    if (start === goal) return [{ id: start }];
    const queue = [[{ id: start }]];
    const seen = new Set([start]);
    while (queue.length) {
      const path = queue.shift();
      const last = path[path.length - 1].id;
      const edges = ADJ.get(last) || [];
      for (const e of edges) {
        if (seen.has(e.to)) continue;
        const next = path.concat([{ id: e.to, type: e.type, label: e.label }]);
        if (e.to === goal) return next;
        seen.add(e.to);
        if (next.length <= 7) queue.push(next);
      }
    }
    return null;
  }

  function runPathFinder() {
    const a = $('#pf-a').value;
    const b = $('#pf-b').value;
    const box = $('#pf-result');
    if (!box) return;
    box.hidden = false;
    const path = shortestPath(a, b);
    if (!path) {
      box.innerHTML = '<span style="color:var(--muted)">这两个节点之间暂时没有找到直接路径。</span>';
      return;
    }
    box.innerHTML = '<div class="pf-chain">' + path.map((step, i) => {
      const info = nodeInfo(step.id);
      const edgeHTML = i === 0 ? '' : '<span class="pf-edge" style="--c:' + (REL_META[step.type] ? REL_META[step.type].color : '#999') + '"><b>' + esc(step.label || (REL_META[step.type] ? REL_META[step.type].label : '')) + '</b><span>──→</span></span>';
      return edgeHTML + '<button type="button" class="pf-node" data-radar-go="' + info.id + '" style="--c:' + info.color + '">' + esc(info.label) + '</button>';
    }).join('') + '</div>';
  }

  function switchRelTab(tab) {
    state.relTab = tab;
    $$('#rel-subtab-switch button').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-rel-tab') === tab));
    $$('.rel-pane').forEach((p) => { p.hidden = p.getAttribute('data-rel-pane') !== tab; });
    if (tab === 'radar') renderRadar();
    else if (tab === 'survival') renderSurvival();
    else if (tab === 'romance') renderRomance();
  }

  function renderRadar() {
    const presets = ['bts', 'blackpink', 'sm', 'hybe', 'newjeans', 'exo', 'twice', 'riize', 'zerobaseone'];
    const pEl = $('#radar-presets');
    if (pEl) {
      pEl.innerHTML = presets.map((id) => {
        const info = nodeInfo(id);
        return '<button type="button" class="' + (state.radarFocus === id ? 'is-active' : '') + '" data-radar-focus="' + id + '">' + esc(info ? info.label : id) + '</button>';
      }).join('');
    }
    const tf = $('#radar-type-filters');
    if (tf) {
      tf.innerHTML = Object.entries(REL_META).map(([k, v]) =>
        '<button type="button" class="rt-chip' + (state.radarTypes.has(k) ? ' is-active' : '') + '" data-rt="' + k + '" style="--c:' + v.color + '"><i></i>' + esc(v.label) + '</button>'
      ).join('');
    }
    if ($('#radar-select')) $('#radar-select').value = state.radarFocus;

    const center = nodeInfo(state.radarFocus) || nodeInfo('bts');
    const rawEdges = ADJ.get(center.id) || [];
    const seen = new Set();
    const neighbors = [];
    rawEdges.forEach((e) => {
      if (!state.radarTypes.has(e.type)) return;
      if (seen.has(e.to)) return;
      seen.add(e.to);
      neighbors.push(e);
    });
    const shown = neighbors.slice(0, 18);

    const cx = 480, cy = 300;
    let svg = '';
    let nodes = '<button type="button" class="r-node is-center" data-open-node="' + center.id + '" style="left:50%;top:50%;--c:' + center.color + '">' +
      '<span class="r-orb">' + photoHTML(center.wiki, center.label, center.color) + '</span>' +
      '<span class="r-lbl">' + esc(center.label) + '</span></button>';

    shown.forEach((e, idx) => {
      const other = nodeInfo(e.to);
      const twoRings = shown.length > 10;
      const ring = twoRings && idx % 2 === 1 ? 248 : 178;
      const angle = -Math.PI / 2 + (Math.PI * 2 * idx) / shown.length;
      const x = cx + Math.cos(angle) * ring;
      const y = cy + Math.sin(angle) * ring;
      const meta = REL_META[e.type] || { color: '#8f8c9f' };
      svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="' + meta.color + '" stroke-width="1.8" stroke-opacity="' + (e.type === 'owner' ? '0.32' : '0.7') + '"></line>';
      nodes += '<button type="button" class="r-node' + (other.kind === 'external' ? ' is-ext' : '') + '" data-radar-focus="' + other.id + '" style="left:' + (x / 960 * 100).toFixed(2) + '%;top:' + (y / 600 * 100).toFixed(2) + '%;--c:' + other.color + '">' +
        '<span class="r-orb">' + photoHTML(other.wiki, other.label, other.color) + '</span>' +
        '<span class="r-lbl">' + esc(other.label) + '</span></button>';
    });

    if ($('#radar-svg')) $('#radar-svg').innerHTML = svg;
    if ($('#radar-nodes')) {
      $('#radar-nodes').innerHTML = nodes;
      hydratePhotos($('#radar-nodes'));
    }

    const ins = $('#radar-inspector');
    if (ins) {
      ins.innerHTML =
        '<span class="v-kicker" style="color:' + center.color + '">' + esc(center.kind.toUpperCase()) + '</span>' +
        '<h3>' + esc(center.name) + '</h3>' +
        '<div class="ins-sub">' + esc(center.sub) + '</div>' +
        '<p>' + esc(center.desc) + '</p>' +
        '<button type="button" class="btn-solid small" data-open-node="' + center.id + '">打开完整档案 ↗</button>' +
        '<div class="ins-rels">' +
          (shown.length ? shown.map((e) => {
            const o = nodeInfo(e.to);
            const m = REL_META[e.type] || { color: '#8f8c9f', label: e.type };
            return '<button type="button" class="ins-rel-btn" data-radar-focus="' + o.id + '" style="--c:' + m.color + '"><i></i><span><strong>' + esc(o.label) + ' · ' + esc(e.label || m.label) + '</strong><small>' + esc(e.note || '') + '</small></span></button>';
          }).join('') : '<p style="color:var(--dim)">当前筛选下没有连线。</p>') +
        '</div>';
    }
  }

  function renderSurvival() {
    const el = $('#survival-grid');
    if (!el || el.innerHTML) return;
    el.innerHTML = (K.showLineage || []).map((s) =>
      '<article class="surv-card">' +
        '<div class="surv-top"><span>' + esc(s.show) + '</span><span>' + esc(s.year) + '</span></div>' +
        '<h3><button type="button" data-open-node="' + esc(s.link) + '">' + esc(s.group) + ' ↗</button></h3>' +
        '<div class="surv-members">' + (s.members || []).map((m) => '<span>' + esc(m) + '</span>').join('') + '</div>' +
        '<p>' + esc(s.note) + '</p>' +
      '</article>'
    ).join('');
  }

  function renderRomance() {
    $$('#romance-filters button').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-rom-filter') === state.romFilter));
    const el = $('#romance-grid');
    if (!el) return;
    const rows = [];
    K.groups.forEach((g) => {
      g._romance.forEach((r) => {
        const kind = r.status.indexOf('已婚') === 0 && r.status.indexOf('离婚') === -1 ? 'married'
          : r.status.indexOf('公开恋爱') === 0 ? 'dating' : 'split';
        if (state.romFilter !== 'all' && state.romFilter !== kind) return;
        rows.push({ g, r, kind });
      });
    });
    el.innerHTML = rows.map(({ g, r, kind }) =>
      '<article class="rom-card">' +
        '<div class="rom-head"><button type="button" data-open-group="' + g.id + '">' + esc(g.name) + '</button><span class="rom-status s-' + kind + '">' + esc(r.status) + '</span></div>' +
        '<div class="rom-pair">' + esc(r.member) + ' × ' + esc(r.partner) + '</div>' +
        '<div class="rom-years">' + esc(r.years) + '</div>' +
        '<p>' + esc(r.note) + '</p>' +
      '</article>'
    ).join('');
  }

  /* ---------- PLAYGROUND: GACHA / PK / QUIZ ---------- */
  const RARITY = { S: { tag: 'UR · S级', color: '#ffd452' }, A: { tag: 'SSR · A级', color: '#ff5ca8' }, B: { tag: 'SR · B级', color: '#619dff' }, C: { tag: 'R · C级', color: '#3ef2b2' } };

  function switchPlayTab(tab) {
    state.playTab = tab;
    $$('#play-subtab-switch button').forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-play-tab') === tab));
    $$('.play-pane').forEach((p) => { p.hidden = p.getAttribute('data-play-pane') !== tab; });
    if (tab === 'gacha') renderAlbum();
    else if (tab === 'pk') renderPK();
    else if (tab === 'quiz') { if (!state.quizCurrent) nextQuiz(); }
  }

  function pickRandomMember() {
    const pool = members.filter((m) => m._hasPhoto);
    const arr = pool.length ? pool : members;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function showGachaCard(mem) {
    const card = $('#gacha-card');
    const front = $('#gacha-front');
    if (!card || !front) return;
    const r = RARITY[mem.group._tier] || RARITY.B;
    front.style.setProperty('--rc', r.color);
    front.innerHTML =
      photoHTML(mem.wiki || mem.stage, mem.stage, r.color) +
      '<span class="gacha-rarity">' + r.tag + '</span>' +
      '<div class="gacha-front-info"><h3>' + esc(mem.stage) + '</h3>' +
      '<div class="gf-sub">' + esc(mem.group.name) + ' · ' + esc(mem.real || '') + '</div>' +
      '<div class="gf-role">' + esc(mem.role) + '</div></div>';
    front.onclick = () => openDrawer('member', mem.id);
    hydratePhotos(front);
    card.classList.remove('is-flipped');
    requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('is-flipped')));
    albumSet.add(mem.id);
    saveSet('ka2_album', albumSet);
    renderAlbum();
  }

  function renderAlbum() {
    const total = members.filter((m) => m._hasPhoto).length || members.length;
    const prog = $('#album-progress');
    const fill = $('#album-bar-fill');
    const grid = $('#album-grid');
    if (prog) prog.textContent = albumSet.size + ' / ' + total;
    if (fill) fill.style.width = Math.min(100, (albumSet.size / total) * 100).toFixed(1) + '%';
    if (grid) {
      const list = Array.from(albumSet).map((id) => memberById.get(id)).filter(Boolean).reverse();
      grid.innerHTML = list.length ? list.map((m) => {
        const r = RARITY[m.group._tier] || RARITY.B;
        return '<button type="button" class="album-thumb" data-open-member="' + m.id + '" style="--rc:' + r.color + '">' +
          photoHTML(m.wiki || m.stage, m.stage, r.color) + '<span>' + esc(m.stage) + '</span></button>';
      }).join('') : '<p style="grid-column:1/-1;color:var(--dim);font-size:12.5px;margin:0">还没抽卡，快点左边“抽一张小卡”！</p>';
      hydratePhotos(grid);
    }
  }

  function renderPK() {
    const ga = groupById.get(state.pkA) || K.groups[0];
    const gb = groupById.get(state.pkB) || K.groups[1];
    if ($('#pk-a')) $('#pk-a').value = ga.id;
    if ($('#pk-b')) $('#pk-b').value = gb.id;
    const path = shortestPath(ga.id, gb.id);
    const sideHTML = (g) => {
      const [fc, fc2] = fanPair(g);
      return '<div class="pk-side" style="--fc:' + fc + ';--fc2:' + fc2 + '">' +
        '<div class="pk-swatch"></div>' +
        '<div class="pk-cover">' + photoHTML(g.wiki || g.name, g.name, fc) + '</div>' +
        '<div class="pk-head"><span>GEN 0' + g.gen + ' · ' + esc(g._tier) + ' 级</span><h3>' + esc(g.name) + '</h3></div>' +
        '<div class="pk-stats">' +
          '<div class="pk-stat-row"><span>出道</span><b>' + esc(g.debut) + '</b></div>' +
          '<div class="pk-stat-row"><span>公司</span><b>' + esc(companyShort(g.company)) + '</b></div>' +
          '<div class="pk-stat-row"><span>粉丝名</span><b>' + esc(g.fandom || '—') + '</b></div>' +
          '<div class="pk-stat-row"><span>人数</span><b>现 ' + g._activeCount + ' / 历 ' + g.members.length + '</b></div>' +
          '<div class="pk-stat-row"><span>代表作</span><b>' + (g.works || []).length + ' 条</b></div>' +
          '<div class="pk-stat-row"><span>争议记录</span><b>' + g._controvReal.length + '</b></div>' +
          '<div class="pk-stat-row"><span>公开恋/婚</span><b>' + g._romance.length + '</b></div>' +
        '</div>' +
      '</div>';
    };
    const board = $('#pk-board');
    if (board) {
      const hops = path ? path.length - 1 : null;
      board.innerHTML = sideHTML(ga) +
        '<div class="pk-center"><div class="pk-center-badge">VS</div><p>' +
        (hops != null ? '关系距离：<b>' + hops + ' 跳</b>' : '暂无直连边') +
        '</p>' + (path ? '<button type="button" class="btn-glass small" id="pk-see-path">看关系链</button>' : '') + '</div>' +
        sideHTML(gb);
      hydratePhotos(board);
      const seeBtn = $('#pk-see-path');
      if (seeBtn) seeBtn.onclick = () => {
        $('#pf-a').value = ga.id;
        $('#pf-b').value = gb.id;
        navigate('#/relations/radar');
        runPathFinder();
      };
    }
  }

  function makeQuizQuestion() {
    const mode = Math.floor(Math.random() * 4);
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const shuffle = (arr) => arr.slice().sort(() => Math.random() - 0.5);

    if (mode === 0) {
      const pool = K.groups.filter((g) => g.fandom && g.fandom !== '—');
      const target = pick(pool);
      const opts = shuffle([target].concat(shuffle(pool.filter((x) => x.id !== target.id)).slice(0, 3)));
      return { q: '官方粉丝名是 “' + target.fandom + '” 的团体是？', answer: target.name, options: opts.map((x) => x.name), hint: target.name + ' · GEN 0' + target.gen };
    }
    if (mode === 1) {
      const a = pick(K.groups);
      const b = pick(K.groups.filter((x) => x.id !== a.id && x.debut.slice(0, 4) !== a.debut.slice(0, 4)));
      const earlier = a.debut < b.debut ? a : b;
      return { q: '以下哪一组出道时间更早？', answer: earlier.name, options: [a.name, b.name], hint: a.name + ' (' + a.debut.slice(0, 4) + ') vs ' + b.name + ' (' + b.debut.slice(0, 4) + ')' };
    }
    if (mode === 2) {
      const pool = K.groups.filter((g) => g.company);
      const target = pick(pool);
      const comps = shuffle(Array.from(new Set([companyShort(target.company)].concat(shuffle(K.companies).map((c) => c.short))))).slice(0, 4);
      if (!comps.includes(companyShort(target.company))) comps[0] = companyShort(target.company);
      return { q: target.name + ' 的主要所属公司 / 厂牌是？', answer: companyShort(target.company), options: shuffle(comps), hint: companyFull(target.company) };
    }
    const target = pick(members.filter((m) => m.group._tier === 'S' || m.group._tier === 'A'));
    const opts = shuffle([target.group.name].concat(shuffle(K.groups.filter((g) => g.id !== target.groupId)).slice(0, 3).map((g) => g.name)));
    return { q: '成员 “' + target.stage + (target.real ? '（' + target.real + '）' : '') + '” 所属的团体是？', answer: target.group.name, options: opts, hint: target.stage + ' · ' + target.role };
  }

  function nextQuiz() {
    state.quizCurrent = makeQuizQuestion();
    const box = $('#quiz-box');
    if (!box) return;
    const q = state.quizCurrent;
    box.innerHTML =
      '<div class="quiz-top"><span>已答 ' + state.quizTotal + ' 题 · 正确率 ' + (state.quizTotal ? Math.round(state.quizCorrect / state.quizTotal * 100) : 0) + '%</span><span class="quiz-streak">🔥 连胜 ' + state.quizStreak + '</span></div>' +
      '<h3 class="quiz-q">' + esc(q.q) + '</h3>' +
      '<div class="quiz-options">' + q.options.map((opt) => '<button type="button" class="quiz-opt" data-quiz-opt="' + esc(opt) + '">' + esc(opt) + '</button>').join('') + '</div>' +
      '<div class="quiz-feedback" id="quiz-feedback" hidden></div>';
  }

  /* ---------- TABBED DRAWER ---------- */
  function openDrawer(type, id, tab, push) {
    if (push !== false) state.drawerStack.push({ type, id });
    state.drawerTab = tab || 'overview';
    const layer = $('#drawer-layer');
    const drawer = $('#drawer');
    if (!layer || !drawer) return;

    let c1 = '#ff5ca8', c2 = '#7c5cff', crumb = 'ARCHIVE';
    if (type === 'group') {
      const g = groupById.get(id); if (!g) return;
      [c1, c2] = fanPair(g); crumb = 'GROUP · GEN 0' + g.gen;
    } else if (type === 'company') {
      const c = companyById.get(id); if (!c) return;
      c1 = c.color; c2 = '#7c5cff'; crumb = 'COMPANY · ' + c.kind;
    } else if (type === 'member') {
      const m = memberById.get(id); if (!m) return;
      [c1, c2] = fanPair(m.group); crumb = 'MEMBER · ' + m.group.name;
    } else if (type === 'external') {
      const e = externalById.get(id); if (!e) return;
      c1 = e.color || '#a6a3b0'; crumb = 'NODE · ' + e.kind;
    }

    drawer.style.setProperty('--dc', c1);
    drawer.style.setProperty('--dc2', c2);
    $('#drawer-crumb').textContent = crumb;
    $('#drawer-back').hidden = state.drawerStack.length <= 1;

    const favBtn = $('#drawer-fav');
    if (type === 'group' || type === 'member') {
      favBtn.hidden = false;
      const isFav = type === 'group' ? favGroups.has(id) : favMembers.has(id);
      favBtn.textContent = isFav ? '★' : '☆';
      favBtn.classList.toggle('is-fav', isFav);
      favBtn.onclick = () => toggleFav(type, id);
    } else {
      favBtn.hidden = true;
    }

    renderDrawerContent(type, id);
    layer.hidden = false;
    document.body.classList.add('lock-scroll');
    $('#drawer-scroll').scrollTop = 0;
  }

  function closeDrawer() {
    $('#drawer-layer').hidden = true;
    document.body.classList.remove('lock-scroll');
    state.drawerStack = [];
  }

  function renderDrawerContent(type, id) {
    const scroll = $('#drawer-scroll');
    if (type === 'group') scroll.innerHTML = groupDrawerHTML(groupById.get(id));
    else if (type === 'company') scroll.innerHTML = companyDrawerHTML(companyById.get(id));
    else if (type === 'member') scroll.innerHTML = memberDrawerHTML(memberById.get(id));
    else if (type === 'external') scroll.innerHTML = externalDrawerHTML(externalById.get(id));
    hydratePhotos(scroll);
  }

  function groupDrawerHTML(g) {
    const tab = state.drawerTab;
    const tabs = [
      ['overview', '速览'],
      ['members', '成员 (' + g.members.length + ')'],
      ['works', '代表作 (' + (g.works || []).length + ')'],
      ['fan', '应援文化'],
      ['issues', '争议与感情']
    ];
    let body = '';
    if (tab === 'overview') {
      const rels = ADJ.get(g.id) || [];
      const dims = K.ratingDims || ['全球影响', '大众认知', '产业地位', '代表作力'];
      const scores = K.tierBreakdown ? K.tierBreakdown(g) : [80, 80, 80, 80];
      const tc = tierColor(g._tier);
      body =
        '<div class="d-stats-row">' +
          '<div class="d-stat"><span>出道</span><strong>' + esc(g.debut) + '</strong></div>' +
          '<div class="d-stat"><span>公司</span><strong>' + esc(companyShort(g.company)) + '</strong></div>' +
          '<div class="d-stat"><span>知名度</span><strong style="color:' + tc + '">' + g._tier + ' 级 · ' + esc(tierName(g._tier)) + '</strong></div>' +
          '<div class="d-stat"><span>成员</span><strong>现 ' + g._activeCount + ' / 历 ' + g.members.length + '</strong></div>' +
        '</div>' +
        '<div class="d-rating-box" style="--tc:' + tc + '">' +
          '<div class="d-rating-head"><div class="d-rating-letter">' + g._tier + '</div><div><strong>编辑评级 · ' + esc(tierName(g._tier)) + '</strong><div style="font-size:11.5px;color:var(--muted)">四维参考指数（非官方榜单）</div></div></div>' +
          '<div class="d-rating-bars">' + dims.map((label, i) => '<div class="dr-bar-row"><span>' + label + '</span><div class="dr-track"><div class="dr-fill" style="width:' + scores[i] + '%"></div></div><b>' + scores[i] + '</b></div>').join('') + '</div>' +
        '</div>' +
        String(g.story || '').split(/\n+/).map((p) => '<p class="d-prose">' + esc(p) + '</p>').join('') +
        (g.facts && g.facts.length ? '<ul class="d-facts">' + g.facts.map((f) => '<li>' + esc(f) + '</li>').join('') + '</ul>' : '') +
        '<div style="margin-top:22px;display:flex;gap:10px;flex-wrap:wrap">' +
          '<button type="button" class="btn-solid small" data-open-company="' + g.company + '">看所属公司 ' + esc(companyShort(g.company)) + '</button>' +
          '<button type="button" class="btn-glass small" data-radar-jump="' + g.id + '">在关系雷达打开 (' + rels.length + ')</button>' +
          '<button type="button" class="btn-glass small" data-pk-jump="' + g.id + '">拉去 PK 对比</button>' +
        '</div>';
    } else if (tab === 'members') {
      body = '<div class="d-roster">' + g.members.map((m) =>
        '<button type="button" class="d-mem" data-open-member="' + m.id + '">' +
          photoHTML(m.wiki || m.stage, m.stage, fanPair(g)[0]) +
          '<div class="d-mem-info"><strong>' + esc(m.stage) + '</strong><span>' + esc(m.real || m.role) + '</span>' + (m.flag ? '<em>' + esc(m.flag) + '</em>' : '') + '</div>' +
        '</button>'
      ).join('') + '</div>';
    } else if (tab === 'works') {
      body = '<div class="d-list">' + (g.works || []).map((w) =>
        '<div class="d-item"><div class="d-item-top"><span>' + esc(w.y) + '</span></div><strong>' + esc(w.t) + '</strong><p>' + esc(w.n) + '</p>' + biliMVLink(g, w) + '</div>'
      ).join('') + '</div>';
    } else if (tab === 'fan') {
      const f = g._fan || ['—', '—', '—', '', ''];
      body =
        '<div class="d-stats-row">' +
          '<div class="d-stat"><span>官方粉丝名</span><strong>' + esc(g.fandom || '—') + '</strong></div>' +
          '<div class="d-stat"><span>中文爱称</span><strong>' + esc(f[0] || '—') + '</strong></div>' +
          '<div class="d-stat"><span>应援色</span><strong>' + esc(f[1] || '—') + '</strong></div>' +
          '<div class="d-stat"><span>应援棒</span><strong>' + esc(f[2] || '—') + '</strong></div>' +
        '</div>' +
        (f[4] ? '<p class="d-prose">' + esc(f[4]) + '</p>' : '') +
        (f[3] ? '<div class="d-item"><div class="d-item-top"><span>成员常见称呼</span></div><p>' + esc(f[3]) + '</p></div>' : '');
    } else if (tab === 'issues') {
      const cont = g._controvReal;
      const rom = g._romance;
      body =
        '<h4 style="margin:0 0 10px;color:var(--dc);font-size:13px">争议与低潮（' + cont.length + '）</h4>' +
        (cont.length ? '<div class="d-list">' + cont.map((c) =>
          '<div class="d-item"><div class="d-item-top"><span>' + esc(c.y) + '</span><span>' + esc(CONTROVERSY_KINDS[c.type] || c.type) + '</span></div><strong>' + esc(c.title) + '</strong><p>' + esc(c.text) + '</p></div>'
        ).join('') + '</div>' : '<p class="d-prose" style="color:var(--dim)">暂无重大公开争议或司法记录。</p>') +
        '<h4 style="margin:22px 0 10px;color:var(--pink);font-size:13px">公开恋爱与婚姻（' + rom.length + '）</h4>' +
        (rom.length ? '<div class="d-list">' + rom.map((r) =>
          '<div class="d-item"><div class="d-item-top"><span>' + esc(r.years) + '</span><span>' + esc(r.status) + '</span></div><strong>' + esc(r.member) + ' × ' + esc(r.partner) + '</strong><p>' + esc(r.note) + '</p></div>'
        ).join('') + '</div>' : '<p class="d-prose" style="color:var(--dim)">暂无本人或公司公开确认的恋爱、婚姻记录。</p>');
    }

    return '<div class="d-hero"><div class="d-hero-swatch"></div>' +
      photoHTML(g.wiki || g.name, g.name, fanPair(g)[0]) +
      '<div class="d-hero-content"><span class="v-kicker" style="color:var(--dc)">GEN 0' + g.gen + ' · ' + g._tier + ' 级 · ' + esc(statusLabel(g.state)) + '</span><h2>' + esc(g.name) + '</h2><p>' + esc(g.tagline) + '</p></div>' +
    '</div>' +
    '<div class="d-tabs">' + tabs.map(([k, l]) => '<button type="button" class="' + (tab === k ? 'is-active' : '') + '" data-dtab="' + k + '">' + l + '</button>').join('') + '</div>' +
    '<div class="d-body">' + body + '</div>';
  }

  function companyDrawerHTML(c) {
    const tab = state.drawerTab;
    const gs = allGroupsForCompany(c.id);
    const tabs = [['overview', '概览'], ['groups', '旗下团体 (' + gs.length + ')'], ['timeline', '时间线']];
    let body = '';
    if (tab === 'overview') {
      body =
        '<div class="d-stats-row">' +
          '<div class="d-stat"><span>成立</span><strong>' + esc(c.founded) + '</strong></div>' +
          '<div class="d-stat"><span>创始人</span><strong>' + esc(c.founder) + '</strong></div>' +
          '<div class="d-stat"><span>阵营</span><strong>' + esc(c.camp) + '</strong></div>' +
          '<div class="d-stat"><span>类型</span><strong>' + esc(c.kind) + '</strong></div>' +
        '</div>' +
        '<p class="d-prose">' + esc(c.story) + '</p>' +
        '<div class="d-solo-tags">' + (c.strategy || []).map((s) => '<span>' + esc(s) + '</span>').join('') + '</div>' +
        '<div style="margin-top:20px"><button type="button" class="btn-glass small" data-radar-jump="' + c.id + '">在关系雷达打开</button></div>';
    } else if (tab === 'groups') {
      body = '<div class="d-list">' + gs.map((g) =>
        '<button type="button" class="d-item" data-open-group="' + g.id + '" style="text-align:left;width:100%"><div class="d-item-top"><span>GEN 0' + g.gen + ' · ' + g._tier + '级</span><span>' + esc(g.debut) + '</span></div><strong>' + esc(g.name) + '</strong><p>' + esc(g.tagline) + '</p></button>'
      ).join('') + '</div>';
    } else {
      body = '<div class="d-list">' + (c.timeline || []).map((t) =>
        '<div class="d-item"><div class="d-item-top"><span>' + esc(t[0]) + '</span></div><strong>' + esc(t[1]) + '</strong></div>'
      ).join('') + '</div>';
    }
    return '<div class="d-hero"><div class="d-hero-swatch"></div>' +
      photoHTML(c.wiki || c.name, c.monogram, c.color) +
      '<div class="d-hero-content"><span class="v-kicker" style="color:var(--dc)">' + esc(c.kind) + ' · ' + esc(c.camp) + '</span><h2>' + esc(c.name) + '</h2><p>' + esc(c.tagline) + '</p></div>' +
    '</div>' +
    '<div class="d-tabs">' + tabs.map(([k, l]) => '<button type="button" class="' + (tab === k ? 'is-active' : '') + '" data-dtab="' + k + '">' + l + '</button>').join('') + '</div>' +
    '<div class="d-body">' + body + '</div>';
  }

  function memberDrawerHTML(m) {
    const g = m.group;
    const solo = String(m.solo || '').split(/\s*[;；]\s*/).filter(Boolean);
    return '<div class="d-mem-hero">' +
      photoHTML(m.wiki || m.stage, m.stage, fanPair(g)[0]) +
      '<div>' +
        '<span class="v-kicker" style="color:var(--dc)">GEN 0' + m.gen + ' · ' + esc(g.name) + '</span>' +
        '<h2>' + esc(m.stage) + '</h2>' +
        '<p style="color:var(--muted);margin:0 0 12px">' + esc(m.real || '本名未公开') + ' · ' + esc(m.nat || '') + (m.flag ? ' · ' + esc(m.flag) : '') + '</p>' +
        '<p style="margin:0 0 14px;font-size:14px"><b>队内定位：</b>' + esc(m.role) + '</p>' +
        '<button type="button" class="btn-solid small" data-open-group="' + g.id + '">查看团体 ' + esc(g.name) + ' →</button>' +
      '</div>' +
    '</div>' +
    '<div class="d-body">' +
      '<h4 style="margin:0 0 10px;color:var(--dc);font-size:13px">个人活动与代表作</h4>' +
      (solo.length ? '<div class="d-solo-tags">' + solo.map((s) => '<span>' + esc(s) + '</span>').join('') + '</div>' : '<p class="d-prose" style="color:var(--dim)">以团体活动为主。</p>') +
      '<h4 style="margin:24px 0 10px;color:var(--dc);font-size:13px">团体代表作</h4>' +
      '<div class="d-list">' + (g.works || []).slice(0, 5).map((w) =>
        '<div class="d-item"><div class="d-item-top"><span>' + esc(w.y) + '</span></div><strong>' + esc(w.t) + '</strong><p>' + esc(w.n) + '</p>' + biliMVLink(g, w) + '</div>'
      ).join('') + '</div>' +
      '<p style="margin-top:20px;font-size:12px;color:var(--dim)">资料参考：<a href="' + wikiUrl(m.wiki || m.stage) + '" target="_blank" rel="noopener" style="text-decoration:underline">Wikipedia ↗</a></p>' +
    '</div>';
  }

  function externalDrawerHTML(e) {
    return '<div class="d-body" style="padding-top:34px">' +
      '<span class="v-kicker" style="color:var(--dc)">' + esc(e.kind) + ' · ' + esc(e.years) + '</span>' +
      '<h2 style="margin:6px 0 12px;font-size:36px;font-weight:900">' + esc(e.name) + '</h2>' +
      '<p class="d-prose">' + esc(e.note) + '</p>' +
      '<button type="button" class="btn-glass small" data-radar-jump="' + e.id + '">在关系雷达打开</button>' +
    '</div>';
  }

  /* ---------- Favorites ---------- */
  function toggleFav(type, id) {
    const set = type === 'group' ? favGroups : favMembers;
    const key = type === 'group' ? 'ka2_fav_groups' : 'ka2_fav_members';
    if (set.has(id)) { set.delete(id); showToast('已取消收藏'); }
    else { set.add(id); showToast('★ 已加入收藏'); }
    saveSet(key, set);
    const cur = state.drawerStack[state.drawerStack.length - 1];
    if (cur && cur.type === type && cur.id === id) {
      const btn = $('#drawer-fav');
      if (btn) {
        const f = set.has(id);
        btn.textContent = f ? '★' : '☆';
        btn.classList.toggle('is-fav', f);
      }
    }
    if (state.view === 'groups') renderGroups();
    if (state.view === 'members') renderMembers();
  }

  /* ---------- Search ---------- */
  function renderSearch(query) {
    const listEl = $('#search-list');
    if (!listEl) return;
    const q = norm(query).trim();
    const out = [];
    if (!q) {
      ['bts', 'blackpink', 'newjeans', 'sm', 'hybe', 'riize', 'ive'].forEach((id) => {
        if (groupById.has(id)) { const g = groupById.get(id); out.push({ kind: '团体', type: 'group', id, title: g.name, sub: companyShort(g.company) + ' · GEN 0' + g.gen, color: fanPair(g)[0] }); }
        else if (companyById.has(id)) { const c = companyById.get(id); out.push({ kind: '公司', type: 'company', id, title: c.name, sub: c.kind, color: c.color }); }
      });
    } else {
      K.companies.forEach((c) => { if (c._h.includes(q)) out.push({ kind: '公司', type: 'company', id: c.id, title: c.name, sub: c.tagline, color: c.color }); });
      K.groups.forEach((g) => { if (g._h.includes(q)) out.push({ kind: '团体', type: 'group', id: g.id, title: g.name, sub: companyShort(g.company) + ' · ' + g.fandom, color: fanPair(g)[0] }); });
      members.forEach((m) => { if (m._h.includes(q)) out.push({ kind: '成员', type: 'member', id: m.id, title: m.stage, sub: (m.real || '') + ' · ' + m.group.name, color: fanPair(m.group)[0] }); });
    }
    listEl.innerHTML = out.slice(0, 32).map((x) =>
      '<button type="button" class="sr-btn" data-sr-type="' + x.type + '" data-sr-id="' + x.id + '">' +
        '<span class="sr-kind" style="--c:' + x.color + '">' + x.kind + '</span>' +
        '<span class="sr-main"><strong>' + esc(x.title) + '</strong><span>' + esc(x.sub) + '</span></span>' +
      '</button>'
    ).join('') || '<p style="text-align:center;color:var(--dim);padding:24px">没有找到匹配结果</p>';
  }

  /* ---------- About Modal ---------- */
  function renderAbout() {
    const body = $('#about-body');
    if (!body) return;
    body.innerHTML =
      '<p>K/ARCHIVE 2.0 保留原有「世代、公司、团体、成员、关系」五类数据，拆成独立展厅呈现，并新增抽卡、双团 PK、快问快答与关系最短路径。</p>' +
      '<h4>相比原版已修复的已知问题</h4>' +
      '<ul>' +
        '<li>自动屏蔽 11 组重复/错配或将团体合影误作单人肖像的图片（如风景照、同名棋手、跨团撞图）。</li>' +
        '<li>修正 xikers（roadY）、Hearts2Hearts（S2U）、CORTIS（COER）、TWS（42）、TWICE（杏色+霓虹洋红）、Shinhwa/KickFlip 出道日、Rora/Jiwoo 本名、KOZ 收购年份等。</li>' +
        '<li>校正具荷拉×龙俊亨（2011—2013）、Jisoo×安普贤（2023.08—10）等恋情时间，移除不当归类的司法案件条目。</li>' +
        '<li>剥离“无重大公开争议”占位记录，避免卡片上误标“争议 1”；明确区分“现任 / 历任”成员数。</li>' +
        '<li>修复 <code>family</code> 未定义关系类型与 <code>--display</code> CSS 变量问题。</li>' +
      '</ul>' +
      '<h4>旧版保留说明</h4>' +
      '<p>你的旧版网页和全部原始数据文件均未删除或改动，可在版本首页切换查看。资料截止 2026.12.27。</p>';
  }

  /* ---------- Events ---------- */
  function bindEvents() {
    window.addEventListener('hashchange', () => navigate(window.location.hash, false));

    document.addEventListener('click', (e) => {
      const t = e.target instanceof Element ? e.target : null;
      if (!t) return;

      const heroGen = t.closest('[data-hero-gen]');
      if (heroGen) { state.heroGen = Number(heroGen.dataset.heroGen); renderHeroSpotlight(); return; }

      const jumpGen = t.closest('[data-jump-gen]');
      if (jumpGen) { state.groupGen = Number(jumpGen.dataset.jumpGen); state.groupScenario = ''; navigate('#/groups'); return; }

      const eraGen = t.closest('[data-era-gen]');
      if (eraGen) { state.eraGen = Number(eraGen.dataset.eraGen); renderGenerations(); return; }

      const tlIdx = t.closest('[data-tl-index]');
      if (tlIdx) { state.tlIndex = Number(tlIdx.dataset.tlIndex); renderTimeline(); return; }

      const camp = t.closest('[data-camp]');
      if (camp) { state.camp = camp.dataset.camp; renderCompanies(); return; }

      const ck = t.closest('[data-comp-kind]');
      if (ck) { state.compKind = ck.dataset.compKind; renderCompanies(); return; }

      const gm = t.closest('[data-group-mode]');
      if (gm) { state.groupMode = gm.dataset.groupMode; renderGroups(); return; }

      const gg = t.closest('[data-g-gen]');
      if (gg) { state.groupGen = Number(gg.dataset.gGen); setAmbient(state.groupGen ? genColor(state.groupGen) : '#ff5ca8'); renderGroups(); return; }

      const gt = t.closest('[data-g-tier]');
      if (gt) { state.groupTier = state.groupTier === gt.dataset.gTier ? '' : gt.dataset.gTier; renderGroups(); return; }

      const rm = t.closest('[data-rate-mode]');
      if (rm) { state.rateMode = rm.dataset.rateMode; renderRatings(); return; }

      const rg = t.closest('[data-r-gen]');
      if (rg) { state.rateGen = Number(rg.dataset.rGen); renderRatings(); return; }

      const rtType = t.closest('[data-rate-type]');
      if (rtType) { state.rateType = rtType.dataset.rateType; renderRatings(); return; }

      const rFocus = t.closest('[data-rate-focus]');
      if (rFocus) { state.rateTierFocus = state.rateTierFocus === rFocus.dataset.rateFocus ? '' : rFocus.dataset.rateFocus; renderRatings(); return; }

      const sc = t.closest('[data-scenario]');
      if (sc) {
        const val = sc.dataset.scenario;
        state.groupScenario = state.groupScenario === val ? '' : val;
        renderGroups(); return;
      }

      const fg = t.closest('[data-fav-group]');
      if (fg) { e.stopPropagation(); toggleFav('group', fg.dataset.favGroup); return; }

      const fm = t.closest('[data-fav-member]');
      if (fm) { e.stopPropagation(); toggleFav('member', fm.dataset.favMember); return; }

      const mg = t.closest('[data-m-gen]');
      if (mg) { state.memberGen = Number(mg.dataset.mGen); state.memberLimit = 36; setAmbient(state.memberGen ? genColor(state.memberGen) : '#c084ff'); renderMembers(); return; }

      const relTab = t.closest('[data-rel-tab]');
      if (relTab) { navigate('#/relations/' + relTab.dataset.relTab); return; }

      const pfPre = t.closest('[data-pf]');
      if (pfPre) {
        const [a, b] = pfPre.dataset.pf.split(',');
        $('#pf-a').value = a; $('#pf-b').value = b; runPathFinder(); return;
      }

      const rf = t.closest('[data-radar-focus]');
      if (rf) { state.radarFocus = rf.dataset.radarFocus; renderRadar(); return; }

      const rgo = t.closest('[data-radar-go]');
      if (rgo) { state.radarFocus = rgo.dataset.radarGo; renderRadar(); return; }

      const rt = t.closest('[data-rt]');
      if (rt) {
        const k = rt.dataset.rt;
        if (state.radarTypes.has(k)) state.radarTypes.delete(k); else state.radarTypes.add(k);
        renderRadar(); return;
      }

      const romF = t.closest('[data-rom-filter]');
      if (romF) { state.romFilter = romF.dataset.romFilter; renderRomance(); return; }

      const playTab = t.closest('[data-play-tab]');
      if (playTab) { navigate('#/play/' + playTab.dataset.playTab); return; }

      const pkPre = t.closest('[data-pk]');
      if (pkPre) {
        const [a, b] = pkPre.dataset.pk.split(',');
        state.pkA = a; state.pkB = b; renderPK(); return;
      }

      const qOpt = t.closest('[data-quiz-opt]');
      if (qOpt && state.quizCurrent && !qOpt.disabled) {
        const picked = qOpt.dataset.quizOpt;
        const ok = picked === state.quizCurrent.answer;
        state.quizTotal += 1;
        if (ok) { state.quizCorrect += 1; state.quizStreak += 1; } else { state.quizStreak = 0; }
        $$('.quiz-opt').forEach((b) => {
          b.disabled = true;
          if (b.dataset.quizOpt === state.quizCurrent.answer) b.classList.add('is-correct');
          else if (b === qOpt) b.classList.add('is-wrong');
        });
        const fb = $('#quiz-feedback');
        fb.hidden = false;
        fb.innerHTML = '<span>' + (ok ? '✅ 答对了！' : '❌ 差一点！') + ' ' + esc(state.quizCurrent.hint) + '</span><button type="button" class="btn-solid small" id="quiz-next-btn">下一题 →</button>';
        $('#quiz-next-btn').onclick = nextQuiz;
        return;
      }

      const dtab = t.closest('[data-dtab]');
      if (dtab) {
        const cur = state.drawerStack[state.drawerStack.length - 1];
        if (cur) { state.drawerTab = dtab.dataset.dtab; renderDrawerContent(cur.type, cur.id); $('#drawer-scroll').scrollTop = 0; }
        return;
      }

      const rJump = t.closest('[data-radar-jump]');
      if (rJump) { closeDrawer(); state.radarFocus = rJump.dataset.radarJump; navigate('#/relations/radar'); return; }

      const pkJump = t.closest('[data-pk-jump]');
      if (pkJump) { closeDrawer(); state.pkA = pkJump.dataset.pkJump; navigate('#/play/pk'); return; }

      const og = t.closest('[data-open-group]');
      if (og) { openDrawer('group', og.dataset.openGroup); return; }

      const oc = t.closest('[data-open-company]');
      if (oc) { openDrawer('company', oc.dataset.openCompany); return; }

      const om = t.closest('[data-open-member]');
      if (om) { openDrawer('member', om.dataset.openMember); return; }

      const on = t.closest('[data-open-node]');
      if (on) {
        const id = on.dataset.openNode;
        if (groupById.has(id)) openDrawer('group', id);
        else if (companyById.has(id)) openDrawer('company', id);
        else if (externalById.has(id)) openDrawer('external', id);
        return;
      }

      const sr = t.closest('[data-sr-type]');
      if (sr) { $('#search-overlay').hidden = true; openDrawer(sr.dataset.srType, sr.dataset.srId); return; }

      const sq = t.closest('[data-sq]');
      if (sq) { $('#search-input').value = sq.dataset.sq; renderSearch(sq.dataset.sq); return; }

      if (t.closest('[data-close-drawer]') || t.closest('#drawer-close')) closeDrawer();
      if (t.closest('[data-close-search]')) $('#search-overlay').hidden = true;
      if (t.closest('[data-close-about]') || t.closest('#close-about')) $('#about-layer').hidden = true;
    });

    // Buttons & controls
    $('#tl-prev').onclick = () => { state.tlIndex = (state.tlIndex - 1 + K.timeline.length) % K.timeline.length; renderTimeline(); };
    $('#tl-next').onclick = () => { state.tlIndex = (state.tlIndex + 1) % K.timeline.length; renderTimeline(); };
    $('#extras-toggle').onclick = () => {
      const grid = $('#extras-grid');
      const open = !grid.hidden;
      grid.hidden = open;
      $('#extras-toggle').setAttribute('aria-expanded', String(!open));
      $('#extras-arrow').textContent = open ? '+' : '−';
    };
    $('#group-filter-toggle').onclick = () => {
      const dr = $('#group-filter-drawer');
      const open = !dr.hidden;
      dr.hidden = open;
      $('#group-filter-toggle').setAttribute('aria-expanded', String(!open));
    };
    $('#group-search').addEventListener('input', (e) => { state.groupQuery = e.target.value; renderGroups(); });
    $('#group-tier-select').addEventListener('change', (e) => { state.groupTier = e.target.value; renderGroups(); });
    $('#group-company-select').addEventListener('change', (e) => { state.groupCompany = e.target.value; renderGroups(); });
    $('#group-type-select').addEventListener('change', (e) => { state.groupType = e.target.value; renderGroups(); });
    $('#group-state-select').addEventListener('change', (e) => { state.groupState = e.target.value; renderGroups(); });
    $('#group-sort-select').addEventListener('change', (e) => { state.groupSort = e.target.value; renderGroups(); });
    const resetGroups = () => {
      Object.assign(state, { groupGen: 0, groupTier: '', groupCompany: '', groupType: '', groupState: '', groupQuery: '', groupScenario: '', groupSort: 'tier' });
      renderGroups();
    };
    $('#group-reset').onclick = resetGroups;
    $('#group-empty-reset').onclick = resetGroups;

    $('#member-search').addEventListener('input', (e) => { state.memberQuery = e.target.value; state.memberLimit = 36; renderMembers(); });
    $('#member-tier-select').addEventListener('change', (e) => { state.memberTier = e.target.value; state.memberLimit = 36; renderMembers(); });
    $('#member-group-select').addEventListener('change', (e) => { state.memberGroup = e.target.value; state.memberLimit = 36; renderMembers(); });
    $('#member-photo-only').addEventListener('change', (e) => { state.memberPhotoOnly = e.target.checked; state.memberLimit = 36; renderMembers(); });
    $('#member-fav-only').addEventListener('change', (e) => { state.memberFavOnly = e.target.checked; state.memberLimit = 36; renderMembers(); });
    $('#member-load-more').onclick = () => { state.memberLimit += 36; renderMembers(); };
    const resetMembers = () => {
      Object.assign(state, { memberGen: 0, memberGroup: '', memberTier: '', memberQuery: '', memberPhotoOnly: false, memberFavOnly: false, memberLimit: 36 });
      $('#member-search').value = '';
      $('#member-tier-select').value = '';
      $('#member-group-select').value = '';
      $('#member-photo-only').checked = false;
      $('#member-fav-only').checked = false;
      renderMembers();
    };
    $('#member-reset').onclick = resetMembers;
    $('#member-empty-reset').onclick = resetMembers;

    $('#pf-run').onclick = runPathFinder;
    $('#radar-select').addEventListener('change', (e) => { state.radarFocus = e.target.value; renderRadar(); });

    $('#gacha-pull').onclick = () => { $('#gacha-five-strip').hidden = true; showGachaCard(pickRandomMember()); };
    $('#gacha-slot').onclick = () => { showGachaCard(pickRandomMember()); };
    $('#gacha-pull5').onclick = () => {
      const picks = [0, 1, 2, 3, 4].map(() => pickRandomMember());
      showGachaCard(picks[0]);
      const strip = $('#gacha-five-strip');
      strip.hidden = false;
      strip.innerHTML = picks.map((m) => {
        const r = RARITY[m.group._tier] || RARITY.B;
        albumSet.add(m.id);
        return '<button type="button" class="gacha-mini" data-open-member="' + m.id + '" style="--rc:' + r.color + '">' +
          photoHTML(m.wiki || m.stage, m.stage, r.color) + '<span>' + esc(m.stage) + '</span></button>';
      }).join('');
      saveSet('ka2_album', albumSet);
      hydratePhotos(strip);
      renderAlbum();
    };
    $('#album-clear').onclick = () => { albumSet.clear(); saveSet('ka2_album', albumSet); renderAlbum(); showToast('卡册已清空'); };

    $('#pk-a').addEventListener('change', (e) => { state.pkA = e.target.value; renderPK(); });
    $('#pk-b').addEventListener('change', (e) => { state.pkB = e.target.value; renderPK(); });
    $('#pk-random').onclick = () => {
      const a = K.groups[Math.floor(Math.random() * K.groups.length)];
      let b = K.groups[Math.floor(Math.random() * K.groups.length)];
      if (b.id === a.id) b = K.groups[0];
      state.pkA = a.id; state.pkB = b.id; renderPK();
    };

    $('#drawer-back').onclick = () => {
      state.drawerStack.pop();
      const prev = state.drawerStack[state.drawerStack.length - 1];
      if (!prev) closeDrawer();
      else openDrawer(prev.type, prev.id, 'overview', false);
    };

    $('#open-search').onclick = () => { $('#search-overlay').hidden = false; $('#search-input').value = ''; renderSearch(''); setTimeout(() => $('#search-input').focus(), 30); };
    $('#search-input').addEventListener('input', (e) => renderSearch(e.target.value));
    $('#open-about').onclick = () => { renderAbout(); $('#about-layer').hidden = false; };

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        $('#search-overlay').hidden = !$('#search-overlay').hidden;
        if (!$('#search-overlay').hidden) { $('#search-input').value = ''; renderSearch(''); setTimeout(() => $('#search-input').focus(), 30); }
      } else if (e.key === 'Escape') {
        if (!$('#search-overlay').hidden) $('#search-overlay').hidden = true;
        else if (!$('#about-layer').hidden) $('#about-layer').hidden = true;
        else if (!$('#drawer-layer').hidden) closeDrawer();
      } else if ((e.key === 'Enter' || e.key === ' ') && e.target instanceof Element) {
        const card = e.target.closest('.poster-card, .photocard');
        if (card && !e.target.closest('button')) {
          e.preventDefault();
          card.click();
        }
      }
    });
  }

  /* ---------- Init ---------- */
  function init() {
    populateSelectsOnce();
    renderHome();
    bindEvents();
    navigate(window.location.hash || '#/home', false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
