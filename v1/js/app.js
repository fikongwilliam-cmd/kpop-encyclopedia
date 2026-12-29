/* ==========================================================================
   K/ARCHIVE — 交互层
   ========================================================================== */
(function () {
  'use strict';

  const K = window.KPOP;
  if (!K || !Array.isArray(K.groups)) return;

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ---------- 基础工具 ---------- */
  const escapeMap = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => escapeMap[ch]);
  const norm = (value) => String(value == null ? '' : value).toLowerCase();
  const initialOf = (label) => {
    const cleaned = String(label || '').replace(/[^\p{L}\p{N}]+/gu, '');
    const chars = Array.from(cleaned);
    return (chars.slice(0, 2).join('') || 'K').toUpperCase();
  };
  const wikiUrl = (title) => 'https://en.wikipedia.org/wiki/' + encodeURIComponent(String(title || '').replace(/ /g, '_'));
  const scrollToId = (id) => {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /* ---------- 索引 ---------- */
  const genById = new Map(K.generations.map((g) => [g.id, g]));
  const companyById = new Map(K.companies.map((c) => [c.id, c]));
  const groupById = new Map(K.groups.map((g) => [g.id, g]));
  const externalById = new Map((K.external || []).map((e) => [e.id, e]));
  const genColor = (id) => (genById.get(Number(id)) || {}).accent || '#d7ff3f';
  const companyShort = (id) => (companyById.get(id) || {}).short || (companyById.get(id) || {}).name || id;
  const companyFull = (id) => (companyById.get(id) || {}).name || id;

  /* ---------- 知名度等级 ---------- */
  const TIER_META = (K.tiers && K.tiers.meta) || { levels: {}, order: ['S', 'A', 'B', 'C'] };
  const TIER_LEVELS = TIER_META.levels || {};
  const TIER_ORDER = TIER_META.order || ['S', 'A', 'B', 'C'];
  const GROUP_TIER = (K.tiers && K.tiers.group) || {};
  const tierOf = (g) => GROUP_TIER[g.id] || 'B';
  const tierColor = (tier) => (TIER_LEVELS[tier] || {}).color || '#b7b3a8';
  const tierName = (tier) => (TIER_LEVELS[tier] || {}).name || '';
  const tierBadge = (tier, extraClass) => '<span class="badge badge-tier tier-' + tier + (extraClass ? ' ' + extraClass : '') + '" style="--c:' + tierColor(tier) + '">' + tier + ' 级</span>';
  const CONTROVERSY_GROUP = (K.controversies && K.controversies.group) || {};
  const CONTROVERSY_KINDS = (K.controversies && K.controversies.kinds) || {};
  const CONTROVERSY_NOTE = (K.controversies && K.controversies.note) || '';
  const FANCULTURE = K.fanculture || {};
  const ROMANCE_GROUP = (K.romance && K.romance.group) || {};
  const ROMANCE_NOTE = (K.romance && K.romance.note) || '';
  K.groups.forEach((g) => {
    g._tier = tierOf(g);
    g._controversies = CONTROVERSY_GROUP[g.id] || [];
    g._serious = g._controversies.some((c) => c.type === 'legal' || c.type === 'allegation');
    g._fan = FANCULTURE[g.id] || null;
    g._romance = ROMANCE_GROUP[g.id] || [];
  });

  const groupsByCompany = new Map();
  K.groups.forEach((g) => {
    if (!groupsByCompany.has(g.company)) groupsByCompany.set(g.company, []);
    groupsByCompany.get(g.company).push(g);
  });

  const members = [];
  const memberById = new Map();
  K.groups.forEach((g) => {
    g.members.forEach((mem, index) => {
      mem.id = g.id + '-' + index;
      mem.groupId = g.id;
      mem.group = g;
      mem.gen = g.gen;
      mem.companyId = g.company;
      members.push(mem);
      memberById.set(mem.id, mem);
    });
  });

  const genGroups = (genId) => K.groups.filter((g) => g.gen === genId);
  const totalWorks = K.groups.reduce((sum, g) => sum + (g.works ? g.works.length : 0), 0);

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

  /* ---------- 搜索文本 ---------- */
  const buildHaystack = (parts) => parts.filter(Boolean).join(' ').toLowerCase();
  K.companies.forEach((c) => {
    c._haystack = buildHaystack([c.name, c.short, c.kind, c.camp, c.founded, c.founder, c.tagline, c.story, c.strategy, c.labels, c.current]);
  });
  K.groups.forEach((g) => {
    g._haystack = buildHaystack([
      g.name, g.en, g.name.replace(/[^a-z0-9]+/gi, ''), companyShort(g.company), companyFull(g.company),
      genById.get(g.gen) ? genById.get(g.gen).name : '', g.debut, g.type, g.fandom, g.tagline, g.story,
      g.origin, g.status, g._tier + '级 ' + tierName(g._tier), (g.works || []).map((w) => w.t + ' ' + w.n).join(' '),
      g.members.map((mem) => mem.stage + ' ' + mem.real + ' ' + mem.role + ' ' + mem.solo).join(' '),
      g.facts ? g.facts.join(' ') : '',
      g._controversies.length ? '争议 黑料 低潮' : '',
      g._controversies.map((c) => c.title + ' ' + c.text + ' ' + (CONTROVERSY_KINDS[c.type] || '')).join(' '),
      g._fan ? '粉丝 应援 粉丝名 应援色 应援棒 ' + [g._fan[0], g._fan[1], g._fan[2], g._fan[3], g._fan[4]].filter(Boolean).join(' ') : '',
      g._romance.length ? '恋爱 婚姻 公开恋爱 桃色 ' : '',
      g._romance.map((r) => r.member + ' ' + r.partner + ' ' + r.years + ' ' + r.status + ' ' + r.note).join(' ')
    ]);
  });
  members.forEach((mem) => {
    mem._haystack = buildHaystack([
      mem.stage, mem.real, mem.role, mem.nat, mem.solo, mem.note, mem.flag,
      mem.group.name, mem.group.tagline, mem.group.en,
      (mem.group.works || []).map((w) => w.t + ' ' + w.n).join(' ')
    ]);
  });
  (K.external || []).forEach((e) => {
    e._haystack = buildHaystack([e.name, e.kind, e.years, e.note]);
  });

  /* ---------- 全局状态 ---------- */
  const state = {
    gen: 0,
    company: '',
    groupType: '',
    groupState: '',
    groupControversy: '',
    groupTier: '',
    groupQuery: '',
    groupSort: 'tier',
    companyKind: '全部',
    memberGen: 0,
    memberGroup: '',
    memberTier: '',
    memberQuery: '',
    memberLimit: 48,
    radarFocus: 'sm',
    searchSelected: 0
  };

  const searchItems = [];
  K.companies.forEach((c) => {
    searchItems.push({ kind: '公司', nodeType: 'company', id: c.id, title: c.name, sub: c.kind + ' · ' + c.tagline, color: c.color, haystack: c._haystack });
  });
  K.groups.forEach((g) => {
    searchItems.push({ kind: '团体', nodeType: 'group', id: g.id, title: g.name, sub: companyShort(g.company) + ' · ' + g.debut + ' · ' + g._tier + ' 级', color: genColor(g.gen), haystack: g._haystack });
  });
  members.forEach((mem) => {
    searchItems.push({ kind: '成员', nodeType: 'member', id: mem.id, title: mem.stage, sub: (mem.real || '本名未公开') + ' · ' + mem.group.name + ' · ' + mem.role + ' · ' + mem.group._tier + ' 级团', color: genColor(mem.gen), haystack: mem._haystack });
  });
  (K.external || []).forEach((e) => {
    searchItems.push({ kind: '节点', nodeType: 'external', id: e.id, title: e.name, sub: e.kind + ' · ' + e.years, color: e.color, haystack: e._haystack });
  });
  const SEARCH_KIND_ORDER = ['公司', '团体', '成员', '节点'];
  const POPULAR_IDS = ['sm', 'hybe', 'bts', 'blackpink', 'newjeans', 'seventeen', 'riize'];

  /* ---------- 照片加载 ---------- */
  const photoTitles = Array.from(new Set([
    ...K.companies.map((c) => c.wiki || c.name),
    ...K.groups.map((g) => g.wiki || g.name),
    ...members.map((mem) => mem.wiki || mem.stage)
  ]));
  const LOCAL_PHOTOS = K.photos || {};
  const localPhotoMode = Object.keys(LOCAL_PHOTOS).length > 0;
  const photoMap = new Map(Object.entries(LOCAL_PHOTOS));
  let photoDone = 0;
  let photoBatchDone = 0;
  let photoBatchTotal = 0;
  let photoLoaded = 0;
  let photoOffline = false;
  const photoStatusEl = $('#photo-status');

  function photoHTML(title, label, color) {
    return '<div class="photo" style="--c:' + esc(color || '#d7ff3f') + '">' +
      '<span class="photo-mono">' + esc(initialOf(label)) + '</span>' +
      '<img data-photo-title="' + esc(title || label) + '" alt="' + esc(label) + '" loading="lazy" decoding="async" referrerpolicy="no-referrer">' +
      '</div>';
  }

  function applyPhotos() {
    $$('img[data-photo-title]:not([data-photo-set])').forEach((img) => {
      const title = img.getAttribute('data-photo-title');
      const src = photoMap.get(title);
      if (!src) return;
      img.setAttribute('data-photo-set', '1');
      img.addEventListener('load', () => img.classList.add('is-loaded'), { once: true });
      img.addEventListener('error', () => {
        img.classList.remove('is-loaded');
        const holder = img.closest('.photo');
        if (holder) holder.classList.add('photo-missing');
      }, { once: true });
      img.src = src;
    });
  }

  function updatePhotoStatus() {
    if (!photoStatusEl) return;
    const text = photoStatusEl.querySelector('span');
    if (photoOffline) {
      photoStatusEl.classList.add('offline');
      if (text) text.textContent = '照片离线 · 使用字母占位';
      return;
    }
    photoStatusEl.classList.remove('offline');
    if (text) {
      if (localPhotoMode) text.textContent = '本地肖像包 · ' + photoLoaded + ' 张';
      else if (photoBatchTotal === 0) text.textContent = '照片加载中…';
      else if (photoBatchDone < photoBatchTotal) text.textContent = '正在加载照片…';
      else if (photoLoaded > 0) text.textContent = '已索引 ' + photoLoaded + ' 张肖像';
      else text.textContent = '暂未找到公开肖像 · 使用占位';
    }
  }

  let jsonpSeq = 0;
  function jsonpRequest(url, timeout) {
    return new Promise((resolve, reject) => {
      const cb = '__kpopPhotoCb' + (++jsonpSeq);
      let settled = false;
      let timer = null;
      const cleanup = () => {
        if (timer) clearTimeout(timer);
        const el = document.getElementById(cb + '_script');
        if (el && el.parentNode) el.parentNode.removeChild(el);
      };
      const done = (data) => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(data);
      };
      const fail = () => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error('JSONP request failed'));
      };
      window[cb] = done;
      const script = document.createElement('script');
      script.id = cb + '_script';
      script.async = true;
      script.src = url + (url.indexOf('?') === -1 ? '?' : '&') + 'callback=' + encodeURIComponent(cb);
      script.onerror = fail;
      timer = setTimeout(fail, timeout || 14000);
      document.head.appendChild(script);
    });
  }

  async function loadPhotoChunk(chunk) {
    const params = new URLSearchParams({
      action: 'query', format: 'json', prop: 'pageimages', piprop: 'thumbnail',
      pithumbsize: '500', pilicense: 'any', redirects: '1', titles: chunk.join('|')
    });
    try {
      const data = await jsonpRequest('https://en.wikipedia.org/w/api.php?' + params.toString(), 14000);
      const pages = data && data.query && data.query.pages ? Object.values(data.query.pages) : [];
      const pageByTitle = new Map(pages.map((p) => [String(p.title || '').toLowerCase(), p]));
      const normal = (data.query && data.query.normalized) || [];
      const redirects = (data.query && data.query.redirects) || [];
      const resolve = (title) => {
        let current = title;
        for (let i = 0; i < 3; i++) {
          const n = normal.find((x) => x.from === current);
          if (n) { current = n.to; continue; }
          const r = redirects.find((x) => x.from === current);
          if (r) { current = r.to; continue; }
          break;
        }
        return current;
      };
      chunk.forEach((title) => {
        const page = pageByTitle.get(resolve(title).toLowerCase());
        if (page && page.thumbnail && page.thumbnail.source) {
          photoMap.set(title, page.thumbnail.source);
          photoLoaded += 1;
        }
      });
    } catch (err) {
      photoOffline = true;
    }
  }

  async function initPhotos() {
    if (localPhotoMode) {
      photoLoaded = photoMap.size;
      photoBatchTotal = 1;
      photoBatchDone = 1;
      photoDone = 1;
      if (photoStatusEl) photoStatusEl.title = '本地肖像包；肖像来源：Wikipedia / Wikimedia Commons';
      applyPhotos();
      updatePhotoStatus();
      return;
    }
    updatePhotoStatus();
    const chunks = [];
    for (let i = 0; i < photoTitles.length; i += 40) chunks.push(photoTitles.slice(i, i + 40));
    photoBatchTotal = chunks.length;
    photoBatchDone = 0;
    photoDone = 0;
    let cursor = 0;
    const worker = async () => {
      while (cursor < chunks.length) {
        if (photoOffline) break;
        const chunk = chunks[cursor++];
        await loadPhotoChunk(chunk);
        photoBatchDone += 1;
        photoDone = photoBatchDone;
        applyPhotos();
        updatePhotoStatus();
      }
    };
    await Promise.all([worker(), worker(), worker()]);
    applyPhotos();
    updatePhotoStatus();
  }

  /* ---------- 通用渲染 ---------- */
  function fillStats() {
    const map = { groups: K.groups.length, members: members.length, companies: K.companies.length, works: totalWorks };
    $$('[data-stat]').forEach((el) => {
      const key = el.getAttribute('data-stat');
      if (Object.prototype.hasOwnProperty.call(map, key)) el.textContent = map[key];
    });
  }

  function statusLabel(value) {
    return ({ active: '活跃', hiatus: '停止 / 间歇', disbanded: '解散', reunion: '重组', special: '特殊状态' })[value] || value || '';
  }

  function flagBadge(flag) {
    if (!flag) return '';
    return '<span class="badge badge-flag">' + esc(flag) + '</span>';
  }

  function renderHero() {
    const stack = $('#hero-gen-stack');
    if (stack) {
      stack.innerHTML = K.generations.map((g) =>
        '<button class="hero-gen-row" type="button" data-gen-jump="' + g.id + '" style="--c:' + g.accent + '">' +
          '<span class="hero-gen-num">0' + g.id + '</span>' +
          '<span class="hero-gen-main"><strong>' + esc(g.name) + ' · ' + esc(g.label) + '</strong><span>' + esc(g.years) + ' · ' + esc(g.sub) + '</span></span>' +
          '<span class="hero-gen-arrow">↗</span>' +
        '</button>'
      ).join('');
    }
    const marquee = $('#hero-marquee');
    if (marquee) {
      const names = K.groups.map((g) => g.name);
      const loop = names.map((name) => '<span>' + esc(name) + '</span>').join('');
      marquee.innerHTML = loop + loop;
    }
    fillStats();
  }

  function renderGenerations() {
    const rail = $('#generation-rail');
    if (!rail) return;
    rail.innerHTML = K.generations.map((g) => {
      const gs = genGroups(g.id);
      const comps = (g.companies || []).map((id) => companyShort(id)).filter(Boolean);
      const icons = (g.icons || []).map((id) => groupById.get(id)).filter(Boolean);
      return '<article class="gen-card' + (state.gen === g.id ? ' active' : '') + '" data-gen-card="' + g.id + '" data-num="0' + g.id + '" tabindex="0" role="button" aria-label="筛选' + esc(g.name) + '团体" style="--c:' + g.accent + '">' +
        '<div class="gen-card-top"><span class="gen-code">' + esc(g.code) + '</span><span class="gen-years">' + esc(g.years) + '</span></div>' +
        '<div class="gen-label">' + esc(g.name) + '</div>' +
        '<div class="gen-sub">' + esc(g.sub) + '</div>' +
        '<p class="gen-summary">' + esc(g.summary) + '</p>' +
        '<div class="gen-traits">' + g.traits.slice(0, 3).map((t) => '<span>' + esc(t) + '</span>').join('') + '</div>' +
        '<div class="gen-comps">' + esc(comps.slice(0, 3).join(' / ')) + ' · ' + gs.length + ' 组档案</div>' +
        '<div class="gen-icons">' + icons.map((x) => '<button type="button" data-group-id="' + x.id + '">' + esc(x.name) + '</button>').join('') + '</div>' +
        '<div class="gen-open"><span>查看该世代团体</span><i>↗</i></div>' +
      '</article>';
    }).join('');
    const timeline = $('#timeline');
    if (timeline) {
      timeline.innerHTML = K.timeline.map((t) =>
        '<article class="timeline-item reveal">' +
          '<div class="t-year">' + esc(t.y) + '</div>' +
          '<div><h4>' + esc(t.title) + '</h4><p>' + esc(t.text) + '</p></div>' +
        '</article>'
      ).join('');
      observeReveals(timeline);
    }
  }

  const CAMPS = [
    { label: 'HYBE', title: '一个集团，六个厂牌', desc: 'BigHit、Pledis、BELIFT、SOURCE、ADOR、KOZ 各自掌握制作与艺人。母公司提供资本、平台与发行。', ids: ['hybe', 'bighit', 'pledis', 'belift', 'source', 'ador', 'koz'] },
    { label: 'KAKAO', title: '资本把三家放到同一张表上', desc: 'SM 为最大股东，Starship 与 High Up 为子公司/关联厂牌；发行、平台与 IP 形成协同。', ids: ['kakao', 'sm', 'starship', 'highup'] },
    { label: 'CJ ENM / MNET', title: '选秀节目的产业接口', desc: 'WAKEONE 承接 Mnet 的企划团，把节目流量转换为专辑、巡演与商业合约。', ids: ['cjenm', 'wakeone'] },
    { label: 'RBW GROUP', title: '用收购把旧巨头纳入版图', desc: 'RBW 以 MAMAMOO 起家，2021 年收购 WM、2022 年收购 DSP，形成中型集团。', ids: ['rbw', 'dsp', 'wm'] },
    { label: 'INDEPENDENT', title: '没有母公司，也能靠一个厂牌活', desc: 'JYP、YG、Cube、FNC、KQ、S2、Fantagio、DR Music 等选择独立运营或保持家族式管理。', ids: ['jyp', 'yg', 'cube', 'fnc', 'kq', 's2', 'fantagio', 'drmusic'] }
  ];

  function renderCampBand() {
    const el = $('#camp-band');
    if (!el) return;
    el.innerHTML = CAMPS.map((camp) =>
      '<article class="camp-card">' +
        '<div class="camp-card-label">' + esc(camp.label) + '</div>' +
        '<h4>' + esc(camp.title) + '</h4>' +
        '<p>' + esc(camp.desc) + '</p>' +
        '<div class="camp-chips">' + camp.ids.map((id) => {
          const name = companyById.has(id) ? companyShort(id) : (externalById.get(id) || {}).name || id;
          return '<button type="button" data-node-id="' + id + '">' + esc(name) + '</button>';
        }).join('') + '</div>' +
      '</article>'
    ).join('');
  }

  /* ---------- 公司 ---------- */
  const COMPANY_KINDS = ['全部', '巨头', '中型', '平台', '厂牌', '小型'];

  function renderCompanyFilters() {
    const chips = $('#company-kind-chips');
    if (!chips) return;
    const counts = {};
    K.companies.forEach((c) => { counts[c.kind] = (counts[c.kind] || 0) + 1; });
    chips.innerHTML = COMPANY_KINDS.map((kind) => {
      const count = kind === '全部' ? K.companies.length : (counts[kind] || 0);
      return '<button class="chip' + (state.companyKind === kind ? ' is-active' : '') + '" type="button" data-company-kind="' + kind + '">' + esc(kind) + ' <span class="chip-count">' + count + '</span></button>';
    }).join('');
  }

  function renderCompanies() {
    const grid = $('#company-grid');
    if (!grid) return;
    const list = K.companies.filter((c) => state.companyKind === '全部' || c.kind === state.companyKind);
    const count = $('#company-count');
    if (count) count.innerHTML = '<b>' + list.length + '</b> 家公司 / 厂牌';
    if (!list.length) {
      grid.innerHTML = '<div class="empty-state"><div class="empty-mark">∅</div><h3>没有匹配的公司</h3></div>';
      return;
    }
    grid.innerHTML = list.map((c) => {
      const gs = allGroupsForCompany(c.id);
      const chips = gs.slice(0, 4).map((g) => '<span>' + esc(g.name) + '</span>').join('') + (gs.length > 4 ? '<span class="more">+' + (gs.length - 4) + '</span>' : '');
      return '<article class="company-card" data-company-id="' + c.id + '" tabindex="0" role="button" aria-label="' + esc(c.name) + '" style="--c:' + c.color + '">' +
        '<div class="company-top"><div class="company-mono">' + esc(c.monogram) + '</div><span class="company-kind">' + esc(c.kind) + '</span></div>' +
        '<h3>' + esc(c.name) + '</h3>' +
        '<div class="company-sub">' + esc(c.founded) + ' · ' + esc(c.camp) + '</div>' +
        '<p>' + esc(c.story) + '</p>' +
        '<div class="company-groups">' + chips + '</div>' +
      '</article>';
    }).join('');
  }

  function renderExtras() {
    const el = $('#extra-list');
    if (!el) return;
    el.innerHTML = (K.extras || []).map((e) => '<div class="extra-item"><strong>' + esc(e.name) + '</strong><span>' + esc(e.note) + '</span></div>').join('');
  }

  /* ---------- 团体 ---------- */
  function renderGroupFilters() {
    const chips = $('#group-gen-chips');
    if (!chips) return;
    const counts = {};
    K.groups.forEach((g) => { counts[g.gen] = (counts[g.gen] || 0) + 1; });
    chips.innerHTML = '<button class="chip' + (!state.gen ? ' is-active' : '') + '" type="button" data-gen-filter="0">全部</button>' +
      K.generations.map((g) => '<button class="chip' + (state.gen === g.id ? ' is-active' : '') + '" type="button" data-gen-filter="' + g.id + '"><i class="chip-dot" style="--c:' + g.accent + '"></i>' + esc(g.name) + ' <span class="chip-count">' + (counts[g.id] || 0) + '</span></button>').join('');

    const tierChips = $('#group-tier-chips');
    if (tierChips) {
      const tierCounts = {};
      K.groups.forEach((g) => { tierCounts[g._tier] = (tierCounts[g._tier] || 0) + 1; });
      tierChips.innerHTML = '<button class="chip' + (!state.groupTier ? ' is-active' : '') + '" type="button" data-tier-filter="">全部</button>' +
        TIER_ORDER.map((level) => '<button class="chip tier-chip tier-' + level + (state.groupTier === level ? ' is-active' : '') + '" type="button" data-tier-filter="' + level + '" style="--c:' + tierColor(level) + '"><i class="chip-dot"></i>' + level + ' 级 <span class="chip-count">' + (tierCounts[level] || 0) + '</span></button>').join('');
    }

    const select = $('#group-company-select');
    if (select && select.options.length <= 1) {
      const companies = Array.from(companyById.values()).filter((c) => (groupsByCompany.get(c.id) || []).length).sort((a, b) => a.name.localeCompare(b.name));
      select.innerHTML = '<option value="">全部公司</option>' + companies.map((c) => '<option value="' + c.id + '">' + esc(c.name) + '</option>').join('');
    }
    if (select) select.value = state.company;
    const type = $('#group-type-select');
    if (type) type.value = state.groupType;
    const gs = $('#group-state-select');
    if (gs) gs.value = state.groupState;
    const gc = $('#group-controversy-select');
    if (gc) gc.value = state.groupControversy;
    const tierSort = $('#group-sort-select');
    if (tierSort && state.groupSort === 'tier') tierSort.value = 'tier';
    const sort = $('#group-sort-select');
    if (sort) sort.value = state.groupSort;
    const search = $('#group-search');
    if (search && search.value !== state.groupQuery) search.value = state.groupQuery;
  }

  function tokensOf(value) {
    return norm(value).split(/\s+/).filter(Boolean);
  }

  function matchesQuery(haystack, query) {
    const tokens = tokensOf(query);
    if (!tokens.length) return true;
    return tokens.every((token) => haystack.indexOf(token) !== -1);
  }

  function sortGroups(list) {
    const byDebut = (a, b) => String(a.debut).localeCompare(String(b.debut));
    const byName = (a, b) => a.name.localeCompare(b.name);
    if (state.groupSort === 'name') return list.slice().sort(byName);
    if (state.groupSort === 'gen') return list.slice().sort((a, b) => a.gen - b.gen || byDebut(a, b));
    if (state.groupSort === 'members') return list.slice().sort((a, b) => b.members.length - a.members.length || byDebut(a, b));
    if (state.groupSort === 'tier') return list.slice().sort((a, b) => TIER_ORDER.indexOf(a._tier) - TIER_ORDER.indexOf(b._tier) || byDebut(a, b));
    return list.slice().sort(byDebut);
  }

  function tierGroups(level) {
    return K.groups.filter((g) => g._tier === level).sort((a, b) => String(a.debut).localeCompare(String(b.debut)));
  }

  function renderTierBoard() {
    const el = $('#tier-board');
    if (!el) return;
    el.innerHTML = '<div class="tier-board-head">' +
        '<div><div class="tier-board-kicker">FAME INDEX · 知名度梯队</div><h3>他们被认识的程度，也分梯队</h3></div>' +
        '<p>以截至 2026 年的累计大众认知为主，兼顾全球影响、产业位置、代表作品与粉丝规模。点击梯队标题筛选，点击团体名打开档案；成员不单独排名，成员页标注所属团体等级。</p>' +
      '</div>' +
      TIER_ORDER.map((level) => {
        const meta = TIER_LEVELS[level] || { name: level, desc: '' };
        const gs = tierGroups(level);
        return '<div class="tier-row' + (state.groupTier === level ? ' is-active' : '') + '" style="--c:' + tierColor(level) + '">' +
          '<button class="tier-row-head" type="button" data-tier-filter="' + level + '">' +
            '<span class="tier-letter">' + level + '</span>' +
            '<span class="tier-info"><strong>' + esc(meta.name || level) + '</strong><span>' + esc(meta.desc || '') + '</span></span>' +
            '<em>' + gs.length + ' 组</em>' +
          '</button>' +
          '<div class="tier-group-chips">' + gs.map((g) => '<button class="tier-group-chip" type="button" data-group-id="' + g.id + '">' + esc(g.name) + '</button>').join('') + '</div>' +
        '</div>';
      }).join('') +
      '<p class="tier-note">' + esc(TIER_META.note || '') + '</p>';
  }

  function updateTierBoardActive() {
    $$('#tier-board .tier-row').forEach((row) => {
      const level = row.querySelector('.tier-row-head') && row.querySelector('.tier-row-head').getAttribute('data-tier-filter');
      row.classList.toggle('is-active', !!state.groupTier && level === state.groupTier);
    });
  }

  function setGroupTier(level) {
    state.groupTier = level || '';
    renderGroupFilters();
    renderGroups();
    updateTierBoardActive();
  }

  function biliMVLink(g, w, compact) {
    const noteSong = String(w.n || '').match(/《([^《》]+)》/);
    const subject = noteSong ? noteSong[1] : w.t;
    const query = [g.name, subject, 'MV'].join(' ').replace(/[《》]/g, '').replace(/\s+/g, ' ').trim();
    const href = 'https://search.bilibili.com/all?keyword=' + encodeURIComponent(query);
    return '<a class="work-mv-link' + (compact ? ' is-compact' : '') + '" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer" title="在 B 站搜索这支代表作 MV">▶ ' + (compact ? 'B站' : 'B站 MV') + '</a>';
  }

  function groupCard(g) {
    const color = genColor(g.gen);
    const works = (g.works || []).slice(0, 2).map((w) => '<div class="group-work"><b>' + esc(w.y) + '</b><span>' + esc(w.t) + '</span>' + biliMVLink(g, w, true) + '</div>').join('');
    return '<article class="group-card" data-group-id="' + g.id + '" tabindex="0" role="button" aria-label="' + esc(g.name) + '" style="--c:' + color + '">' +
      '<div class="group-cover">' + photoHTML(g.wiki || g.name, g.name, color) +
        '<div class="group-cover-top"><span class="group-badge-row"><span class="badge badge-gen">GEN 0' + g.gen + '</span>' + tierBadge(g._tier) + '</span><span class="badge">' + esc(companyShort(g.company)) + '</span></div>' +
        '<div class="group-cover-bottom"><span class="group-debut">' + esc(g.debut) + '</span><span class="group-type">' + esc(g.type) + '</span></div>' +
      '</div>' +
      '<div class="group-body">' +
        '<div class="group-company">' + esc(companyShort(g.company)) + ' · ' + esc(statusLabel(g.state)) + (g.fandom && g.fandom !== '—' ? ' · ' + esc(g.fandom) : '') + '</div>' +
        '<h3>' + esc(g.name) + '</h3>' +
        '<p class="group-tagline">' + esc(g.tagline) + '</p>' +
        '<div class="group-works">' + works + '</div>' +
        '<div class="group-foot"><span class="member-count"><b>' + g.members.length + '</b> 位成员 · ' + esc(g.type) + (g._controversies.length ? ' · <span class="controversy-count">争议 ' + g._controversies.length + '</span>' : '') + (g._romance.length ? ' · <span class="romance-count">恋爱 ' + g._romance.length + '</span>' : '') + '</span><span class="open-link">查看档案 <i>↗</i></span></div>' +
      '</div>' +
    '</article>';
  }

  function renderGroups() {
    const grid = $('#group-grid');
    if (!grid) return;
    const list = K.groups.filter((g) => {
      if (state.gen && g.gen !== state.gen) return false;
      if (state.company && g.company !== state.company) return false;
      if (state.groupType && g.type !== state.groupType) return false;
      if (state.groupState && g.state !== state.groupState) return false;
      if (state.groupTier && g._tier !== state.groupTier) return false;
      if (state.groupControversy === 'serious' && !g._serious) return false;
      if (state.groupControversy === 'low' && g._serious) return false;
      return matchesQuery(g._haystack, state.groupQuery);
    });
    const sorted = sortGroups(list);
    const count = $('#group-count');
    if (count) count.innerHTML = '显示 <b>' + sorted.length + '</b> / ' + K.groups.length + ' 组团体';
    grid.innerHTML = sorted.map(groupCard).join('');
    const empty = $('#group-empty');
    if (empty) empty.hidden = sorted.length > 0;
    applyPhotos();
  }

  /* ---------- 成员 ---------- */
  function renderMemberFilters() {
    const chips = $('#member-gen-chips');
    if (!chips) return;
    const perGen = {};
    members.forEach((mem) => { perGen[mem.gen] = (perGen[mem.gen] || 0) + 1; });
    chips.innerHTML = '<button class="chip' + (!state.memberGen ? ' is-active' : '') + '" type="button" data-member-gen="0">全部</button>' +
      K.generations.map((g) => '<button class="chip' + (state.memberGen === g.id ? ' is-active' : '') + '" type="button" data-member-gen="' + g.id + '"><i class="chip-dot" style="--c:' + g.accent + '"></i>' + esc(g.name) + ' <span class="chip-count">' + (perGen[g.id] || 0) + '</span></button>').join('');

    const select = $('#member-group-select');
    if (select && select.options.length <= 1) {
      const sorted = K.groups.slice().sort((a, b) => a.gen - b.gen || String(a.debut).localeCompare(String(b.debut)));
      let html = '<option value="">全部团体</option>';
      K.generations.forEach((gen) => {
        const gs = sorted.filter((g) => g.gen === gen.id);
        if (!gs.length) return;
        html += '<optgroup label="' + esc(gen.name) + '">' + gs.map((g) => '<option value="' + g.id + '">' + esc(g.name) + '</option>').join('') + '</optgroup>';
      });
      select.innerHTML = html;
    }
    if (select) select.value = state.memberGroup;
    const tierSelect = $('#member-tier-select');
    if (tierSelect) tierSelect.value = state.memberTier;
    const search = $('#member-search');
    if (search && search.value !== state.memberQuery) search.value = state.memberQuery;
  }

  function memberCard(mem) {
    const color = genColor(mem.gen);
    return '<article class="member-card" data-member-id="' + mem.id + '" tabindex="0" role="button" aria-label="' + esc(mem.stage) + '" style="--c:' + color + '">' +
      '<div class="member-photo">' + photoHTML(mem.wiki || mem.stage, mem.stage, color) +
        (mem.flag ? '<span class="member-flag">' + flagBadge(mem.flag) + '</span>' : '') +
      '</div>' +
      '<div class="member-body">' +
        '<div class="member-stage">' + esc(mem.stage) + '</div>' +
        '<div class="member-real">' + esc(mem.real || '本名未公开') + '</div>' +
        '<div class="member-group">' + esc(mem.group.name) + ' · ' + mem.group._tier + ' 级</div>' +
        '<div class="member-role">' + esc(mem.role) + '</div>' +
      '</div>' +
    '</article>';
  }

  function renderMembers() {
    const grid = $('#member-grid');
    if (!grid) return;
    const list = members.filter((mem) => {
      if (state.memberGen && mem.gen !== state.memberGen) return false;
      if (state.memberGroup && mem.groupId !== state.memberGroup) return false;
      if (state.memberTier && mem.group._tier !== state.memberTier) return false;
      return matchesQuery(mem._haystack, state.memberQuery);
    });
    const count = $('#member-count');
    if (count) count.innerHTML = '显示 <b>' + Math.min(state.memberLimit, list.length) + '</b> / ' + list.length + ' 位成员（全部 ' + members.length + ' 位）';
    const slice = list.slice(0, state.memberLimit);
    grid.innerHTML = slice.map(memberCard).join('');
    const more = $('#member-load-more');
    if (more) {
      more.hidden = list.length <= state.memberLimit;
      more.textContent = list.length > state.memberLimit ? '加载更多成员（剩余 ' + (list.length - state.memberLimit) + '）' : '已显示全部';
    }
    const empty = $('#member-empty');
    if (empty) empty.hidden = list.length > 0;
    applyPhotos();
  }

  /* ---------- 关系 ---------- */
  const REL_META = {
    owner: { label: '同门 / 所属', color: '#6d6b64', desc: '公司—团体归属' },
    label: { label: '厂牌', color: '#d7ff3f', desc: '母公司 / 厂牌' },
    capital: { label: '资本', color: '#d7ff3f', desc: '收购 / 控股' },
    lineage: { label: '谱系', color: '#6c8cff', desc: '同门代际传承' },
    rival: { label: '对垒', color: '#ff6b6b', desc: '同期竞争关系' },
    compare: { label: '对照', color: '#3ddc97', desc: '路线 / 审美对照' },
    alumni: { label: '流转', color: '#f2c14e', desc: '成员流动 / 重组' },
    survival: { label: '选秀', color: '#c58cff', desc: '节目 / 企划团谱系' }
  };
  const REL_ORDER = { owner: 0, label: 1, capital: 2, lineage: 3, rival: 4, compare: 5, alumni: 6, survival: 7 };
  const REL_LEGEND = [
    ['owner', 'solid'], ['label', 'dash'], ['lineage', 'solid'], ['rival', 'solid'], ['compare', 'solid'], ['alumni', 'solid'], ['survival', 'solid']
  ];

  function nodeInfo(id) {
    if (companyById.has(id)) {
      const c = companyById.get(id);
      return { id, kind: 'company', name: c.name, label: c.short || c.name, color: c.color, wiki: c.wiki || c.name, sub: c.kind + ' · ' + c.camp, tagline: c.tagline, raw: c };
    }
    if (groupById.has(id)) {
      const g = groupById.get(id);
      return { id, kind: 'group', name: g.name, label: g.name, color: genColor(g.gen), wiki: g.wiki || g.name, sub: 'GEN 0' + g.gen + ' · ' + companyShort(g.company) + ' · ' + g._tier + ' 级', tagline: g.tagline, raw: g };
    }
    if (externalById.has(id)) {
      const e = externalById.get(id);
      return { id, kind: 'external', name: e.name, label: e.name, color: e.color || '#9d9a92', wiki: e.name, sub: e.kind + ' · ' + e.years, tagline: e.note, raw: e };
    }
    return null;
  }

  function relationsFor(id) {
    return (K.relations || []).filter((r) => r.a === id || r.b === id).map((r) => ({
      r,
      otherId: r.a === id ? r.b : r.a,
      type: r.type
    }));
  }

  function relationCard(rel) {
    const info = nodeInfo(rel.otherId);
    if (!info) return '';
    const meta = REL_META[rel.type] || { label: rel.type, color: '#9d9a92' };
    return '<button class="relation-card" type="button" data-node-id="' + info.id + '" style="--c:' + meta.color + '">' +
      '<span class="rc-dot"></span>' +
      '<span><strong>' + esc(info.name) + '<em>' + esc(rel.r.label || meta.label) + '</em></strong><span>' + esc(rel.r.note || '') + '</span></span>' +
    '</button>';
  }

  function renderRadarLegend() {
    const el = $('#radar-legend');
    if (!el) return;
    el.innerHTML = REL_LEGEND.map(([key, style]) => {
      const meta = REL_META[key];
      return '<span><i class="line' + (style === 'dash' ? ' dash' : '') + '" style="--c:' + meta.color + '"></i>' + esc(meta.label) + '</span>';
    }).join('') + '<span><i style="--c:#9d9a92"></i> 节点：公司 / 团体 / 节点</span>';
  }

  function radarNeighbors(focusId) {
    const info = nodeInfo(focusId);
    if (!info) return [];
    const map = new Map();
    const add = (id, type, label, note) => {
      if (!id || id === focusId || !nodeInfo(id) || map.has(id)) return;
      map.set(id, { id, type, label, note });
    };
    if (info.kind === 'company') {
      const gs = groupsByCompany.get(focusId) || [];
      gs.slice().sort((a, b) => a.gen - b.gen || String(a.debut).localeCompare(String(b.debut))).forEach((g) => add(g.id, 'owner', '同门团体', '所属 ' + companyShort(focusId)));
      const c = info.raw;
      if (c.parent) add(c.parent, 'label', '母公司', companyShort(focusId) + ' 的母公司');
      relationsFor(focusId).forEach((rel) => add(rel.otherId, rel.type, rel.r.label, rel.r.note));
    } else if (info.kind === 'group') {
      const g = info.raw;
      add(g.company, 'owner', '所属公司', companyShort(g.company));
      relationsFor(focusId).forEach((rel) => add(rel.otherId, rel.type, rel.r.label, rel.r.note));
    } else {
      relationsFor(focusId).forEach((rel) => add(rel.otherId, rel.type, rel.r.label, rel.r.note));
    }
    return Array.from(map.values()).sort((a, b) => {
      const ao = a.type === 'owner' ? -1 : (REL_ORDER[a.type] == null ? 99 : REL_ORDER[a.type]);
      const bo = b.type === 'owner' ? -1 : (REL_ORDER[b.type] == null ? 99 : REL_ORDER[b.type]);
      return ao - bo || String(nodeInfo(a.id).name).localeCompare(String(nodeInfo(b.id).name));
    });
  }

  function radarLayout(count) {
    if (count <= 0) return [];
    const cx = 490, cy = 310;
    const positions = [];
    if (count <= 12) {
      const radius = 215;
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.PI * 2 * i) / count;
        positions.push({ x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius });
      }
      return positions;
    }
    const innerCount = Math.ceil(count / 2);
    const outerCount = count - innerCount;
    const innerRadius = 160;
    const outerRadius = 255;
    for (let i = 0; i < innerCount; i++) {
      const angle = -Math.PI / 2 + (Math.PI * 2 * i) / innerCount;
      positions.push({ x: cx + Math.cos(angle) * innerRadius, y: cy + Math.sin(angle) * innerRadius });
    }
    for (let i = 0; i < outerCount; i++) {
      const angle = -Math.PI / 2 + (Math.PI * 2 * i) / outerCount + Math.PI / outerCount;
      positions.push({ x: cx + Math.cos(angle) * outerRadius, y: cy + Math.sin(angle) * outerRadius });
    }
    return positions;
  }

  function renderRadarPresets() {
    const el = $('#radar-presets');
    if (!el) return;
    const presets = [
      ['sm', 'SM'], ['hybe', 'HYBE'], ['jyp', 'JYP'], ['yg', 'YG'], ['bts', 'BTS'], ['blackpink', 'BLACKPINK'], ['newjeans', 'NewJeans'], ['zerobaseone', 'ZB1'], ['riize', 'RIIZE']
    ];
    el.innerHTML = presets.map(([id, label]) => '<button class="chip' + (state.radarFocus === id ? ' is-active' : '') + '" type="button" data-radar-focus="' + id + '">' + esc(label) + '</button>').join('');
  }

  function renderRadarSelect() {
    const select = $('#radar-select');
    if (!select) return;
    let html = '<optgroup label="公司 / 厂牌 / 平台">' + K.companies.map((c) => '<option value="' + c.id + '">' + esc(c.name) + '</option>').join('') + '</optgroup>';
    html += '<optgroup label="团体">' + K.groups.map((g) => '<option value="' + g.id + '">' + esc(g.name) + '</option>').join('') + '</optgroup>';
    html += '<optgroup label="其他节点">' + (K.external || []).map((e) => '<option value="' + e.id + '">' + esc(e.name) + ' · ' + esc(e.kind) + '</option>').join('') + '</optgroup>';
    select.innerHTML = html;
    select.value = state.radarFocus;
  }

  function radarSideHTML(info, neighbors) {
    const color = info.color;
    const meta = REL_META;
    let html = '<div class="radar-side-kicker" style="--c:' + color + '"><i></i>' + (info.kind === 'company' ? 'COMPANY' : info.kind === 'group' ? 'GROUP' : 'NODE') + ' · ' + esc(info.sub) + '</div>';
    html += '<h3>' + esc(info.name) + '</h3>';
    html += '<div class="side-sub">' + esc(info.tagline || '') + '</div>';
    if (info.kind === 'company') {
      const c = info.raw;
      html += '<p>' + esc(c.story) + '</p>';
      html += '<div class="side-actions"><button type="button" data-open-entity="company" data-entity-id="' + c.id + '">查看公司档案 ↗</button></div>';
      const companyGroupList = allGroupsForCompany(c.id);
      html += '<div class="side-section"><div class="side-section-title">集团内团体（' + companyGroupList.length + '）</div><div class="side-group-chips">' + companyGroupList.map((g) => '<button type="button" data-radar-focus="' + g.id + '">' + esc(g.name) + '</button>').join('') + '</div></div>';
    } else if (info.kind === 'group') {
      const g = info.raw;
      html += '<p>' + esc(g.story) + '</p>';
      html += '<div class="side-actions"><button type="button" data-open-entity="group" data-entity-id="' + g.id + '">查看团体档案 ↗</button><button type="button" data-open-entity="company" data-entity-id="' + g.company + '">查看所属公司</button></div>';
      html += '<div class="side-section"><div class="side-section-title">成员（' + g.members.length + '）</div><div class="side-group-chips">' + g.members.slice(0, 8).map((mem) => '<button type="button" data-open-entity="member" data-entity-id="' + mem.id + '">' + esc(mem.stage) + '</button>').join('') + (g.members.length > 8 ? '<button type="button" data-open-entity="group" data-entity-id="' + g.id + '">+' + (g.members.length - 8) + '</button>' : '') + '</div></div>';
    } else {
      const e = info.raw;
      html += '<p>' + esc(e.note) + '</p>';
      html += '<div class="side-actions"><button type="button" data-open-entity="external" data-entity-id="' + e.id + '">查看节点说明 ↗</button></div>';
    }
    const rels = neighbors.filter((n) => n.type !== 'owner');
    if (rels.length) {
      html += '<div class="side-section"><div class="side-section-title">直接关系（' + rels.length + '）</div><div class="side-rel-list">' + rels.map((n) => {
        const other = nodeInfo(n.id);
        const m = meta[n.type] || { color: '#9d9a92', label: n.type };
        return '<button class="relation-card" type="button" data-node-id="' + n.id + '" style="--c:' + m.color + '"><span class="rc-dot"></span><span><strong>' + esc(other.name) + '<em>' + esc(n.label || m.label) + '</em></strong><span>' + esc(n.note || '') + '</span></span></button>';
      }).join('') + '</div></div>';
    } else {
      html += '<div class="side-section"><div class="side-section-title">直接关系</div><p class="muted">这是一个只有所属关系的节点；点击中心节点或切换视角继续探索。</p></div>';
    }
    return html;
  }

  function renderRadar() {
    const stage = $('#radar-stage');
    const nodesEl = $('#radar-nodes');
    const linksEl = $('#radar-links');
    const sideEl = $('#radar-side');
    if (!stage || !nodesEl || !linksEl || !sideEl) return;
    let info = nodeInfo(state.radarFocus);
    if (!info) { state.radarFocus = 'sm'; info = nodeInfo('sm'); }
    const neighbors = radarNeighbors(info.id);
    const positions = radarLayout(neighbors.length);
    const cx = 490, cy = 310;
    let links = '';
    let nodes = '';
    nodes += '<button class="radar-node center kind-' + info.kind + '" type="button" data-radar-focus="' + info.id + '" style="left:50%;top:50%;--c:' + info.color + '">' +
      '<span class="node-orb">' + photoHTML(info.wiki, info.label, info.color) + '</span><span class="node-label">' + esc(info.label) + '</span></button>';
    neighbors.forEach((n, index) => {
      const other = nodeInfo(n.id);
      const pos = positions[index];
      const meta = REL_META[n.type] || { color: '#6d6b64' };
      const dash = n.type === 'label' || n.type === 'capital';
      links += '<line x1="' + cx + '" y1="' + cy + '" x2="' + pos.x.toFixed(1) + '" y2="' + pos.y.toFixed(1) + '" stroke="' + meta.color + '" stroke-width="1" stroke-opacity="' + (n.type === 'owner' ? '0.18' : '0.48') + '"' + (dash ? ' stroke-dasharray="4 5"' : '') + '></line>';
      nodes += '<button class="radar-node kind-' + other.kind + '" type="button" data-radar-focus="' + other.id + '" style="left:' + ((pos.x / 980) * 100).toFixed(2) + '%;top:' + ((pos.y / 620) * 100).toFixed(2) + '%;--c:' + other.color + '">' +
        '<span class="node-orb">' + photoHTML(other.wiki, other.label, other.color) + '</span><span class="node-label">' + esc(other.label) + '</span></button>';
    });
    linksEl.innerHTML = links;
    nodesEl.innerHTML = nodes;
    sideEl.innerHTML = radarSideHTML(info, neighbors);
    const select = $('#radar-select');
    if (select) select.value = info.id;
    renderRadarPresets();
    applyPhotos();
  }

  function setRadarFocus(id, scroll) {
    if (!nodeInfo(id)) return;
    state.radarFocus = id;
    renderRadar();
    if (scroll) {
      const section = $('#relations');
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function renderLineage() {
    const el = $('#lineage-track');
    if (!el) return;
    el.innerHTML = (K.showLineage || []).map((item) =>
      '<article class="lineage-card">' +
        '<div class="lineage-top"><span class="lineage-show">' + esc(item.show) + '</span><span class="lineage-year">' + esc(item.year) + '</span></div>' +
        '<h4><button type="button" data-node-id="' + esc(item.link) + '">' + esc(item.group) + ' ↗</button></h4>' +
        '<div class="lineage-members">' + (item.members || []).map((m) => '<span>' + esc(m) + '</span>').join('') + '</div>' +
        '<p class="lineage-note">' + esc(item.note) + '</p>' +
      '</article>'
    ).join('');
  }

  function renderRomanceBoard() {
    const el = $('#romance-board');
    if (!el) return;
    const list = K.groups.filter((g) => g._romance.length).sort((a, b) => a.gen - b.gen || String(a.debut).localeCompare(String(b.debut)));
    if (!list.length) {
      el.innerHTML = '<p class="romance-empty">暂无公开确认记录。</p>';
      return;
    }
    const statusClass = (status) => status.indexOf('已婚') === 0 ? 'married' : status.indexOf('已分手') === 0 ? 'split' : 'dating';
    el.innerHTML = list.map((g) =>
      '<article class="romance-card" style="--c:' + genColor(g.gen) + '">' +
        '<div class="romance-card-head"><button class="romance-group" type="button" data-group-id="' + g.id + '"><span>GEN 0' + g.gen + '</span><strong>' + esc(g.name) + '</strong></button>' + tierBadge(g._tier) + '</div>' +
        '<div class="romance-list">' + g._romance.map((r) => '<div class="romance-item"><div class="romance-item-top"><span class="romance-status r-' + statusClass(r.status) + '">' + esc(r.status) + '</span><span class="romance-years">' + esc(r.years) + '</span></div><strong>' + esc(r.member) + ' × ' + esc(r.partner) + '</strong><p>' + esc(r.note) + '</p></div>').join('') + '</div>' +
      '</article>'
    ).join('') + '<p class="romance-board-note">' + esc(ROMANCE_NOTE) + '</p>';
  }

  function renderSources() {
    const el = $('#sources-grid');
    if (!el) return;
    el.innerHTML = (K.sources || []).map((s, index) =>
      '<a class="source-link" href="' + esc(s.url) + '" target="_blank" rel="noopener"><span class="source-index">' + String(index + 1).padStart(2, '0') + '</span><span>' + esc(s.label) + '</span><span class="source-arrow">↗</span></a>'
    ).join('');
  }

  /* ---------- 搜索 ---------- */
  function openSearch() {
    const overlay = $('#search-overlay');
    const input = $('#search-overlay-input');
    if (!overlay) return;
    const drawerLayer = $('#drawer-layer');
    if (drawerLayer && !drawerLayer.hidden) closeDrawer();
    overlay.hidden = false;
    document.body.classList.add('search-open');
    state.searchSelected = 0;
    if (input) { input.value = ''; }
    renderSearch('');
    setTimeout(() => { if (input) input.focus(); }, 30);
  }

  function closeSearch() {
    const overlay = $('#search-overlay');
    if (!overlay) return;
    overlay.hidden = true;
    document.body.classList.remove('search-open');
  }

  function popularResults() {
    const out = [];
    POPULAR_IDS.forEach((id) => {
      const item = searchItems.find((x) => x.id === id && (x.nodeType === 'company' || x.nodeType === 'group'));
      if (item) out.push(item);
    });
    return out;
  }

  function renderSearch(query) {
    const resultsEl = $('#search-results');
    if (!resultsEl) return;
    const q = String(query || '').trim();
    let items;
    if (!q) {
      items = popularResults();
    } else {
      const tokens = tokensOf(q);
      const qn = norm(q);
      const score = (item) => {
        const title = norm(item.title);
        if (title === qn) return 0;
        if (title.indexOf(qn) === 0) return 1;
        if (title.indexOf(qn) !== -1) return 2;
        if (norm(item.sub).indexOf(qn) !== -1) return 3;
        return 4;
      };
      items = searchItems.filter((item) => tokens.every((token) => item.haystack.indexOf(token) !== -1));
      items.sort((a, b) => score(a) - score(b) || SEARCH_KIND_ORDER.indexOf(a.kind) - SEARCH_KIND_ORDER.indexOf(b.kind) || a.title.localeCompare(b.title));
      if (q.length < 2) items = items.slice(0, 12);
    }
    items = items.slice(0, 40);
    state.searchSelected = 0;
    state.searchItems = items;
    if (!items.length) {
      resultsEl.innerHTML = '<div class="search-no-result">没有找到“' + esc(q) + '”。试试更短的关键词，或输入英文名。</div>';
      return;
    }
    if (!q) {
      resultsEl.innerHTML = '<div class="search-group-label">热门入口</div>' + items.map((item, index) => searchResultHTML(item, index, 0)).join('');
      return;
    }
    let html = '';
    let lastKind = '';
    items.forEach((item, index) => {
      if (item.kind !== lastKind) {
        html += '<div class="search-group-label">' + esc(item.kind) + '</div>';
        lastKind = item.kind;
      }
      html += searchResultHTML(item, index, 0);
    });
    resultsEl.innerHTML = html;
    updateSearchSelection();
  }

  function searchResultHTML(item, index, selected) {
    return '<button class="search-result' + (selected ? ' is-selected' : '') + '" type="button" data-search-index="' + index + '" style="--c:' + item.color + '">' +
      '<span class="sr-type">' + esc(item.kind) + '</span>' +
      '<span class="sr-main"><strong>' + esc(item.title) + '</strong><span>' + esc(item.sub) + '</span></span>' +
      '<span class="sr-arrow">↗</span>' +
    '</button>';
  }

  function updateSearchSelection() {
    const items = state.searchItems || [];
    $$('#search-results .search-result').forEach((el) => {
      const index = Number(el.getAttribute('data-search-index'));
      el.classList.toggle('is-selected', index === state.searchSelected);
    });
    const selected = $('#search-results .search-result.is-selected');
    if (selected) selected.scrollIntoView({ block: 'nearest' });
  }

  function openSearchItem(index) {
    const item = (state.searchItems || [])[index];
    if (!item) return;
    closeSearch();
    openEntity(item.nodeType, item.id);
  }

  /* ---------- 抽屉 ---------- */
  let drawerStack = [];

  function openEntity(type, id, push) {
    if (type === 'company' && !companyById.has(id)) return;
    if (type === 'group' && !groupById.has(id)) return;
    if (type === 'member' && !memberById.has(id)) return;
    if (type === 'external' && !externalById.has(id)) return;
    if (push !== false) {
      const last = drawerStack[drawerStack.length - 1];
      if (!last || last.type !== type || last.id !== id) drawerStack.push({ type, id });
    } else {
      drawerStack = [{ type, id }];
    }
    const layer = $('#drawer-layer');
    const drawer = $('#drawer');
    const scroll = $('#drawer-scroll');
    if (!layer || !drawer || !scroll) return;
    updateDrawerKicker(type, id);
    renderDrawer(type, id);
    layer.hidden = false;
    document.body.classList.add('drawer-open');
    $('#drawer-back').hidden = drawerStack.length <= 1;
    scroll.scrollTop = 0;
    const closeBtn = $('#drawer-close');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function closeDrawer() {
    const layer = $('#drawer-layer');
    if (!layer) return;
    layer.hidden = true;
    document.body.classList.remove('drawer-open');
    drawerStack = [];
  }

  function goBack() {
    if (drawerStack.length <= 1) { closeDrawer(); return; }
    drawerStack.pop();
    const item = drawerStack[drawerStack.length - 1];
    updateDrawerKicker(item.type, item.id);
    renderDrawer(item.type, item.id);
    const scroll = $('#drawer-scroll');
    if (scroll) scroll.scrollTop = 0;
    const back = $('#drawer-back');
    if (back) back.hidden = drawerStack.length <= 1;
  }

  function openNode(id, push) {
    if (companyById.has(id)) openEntity('company', id, push);
    else if (groupById.has(id)) openEntity('group', id, push);
    else if (externalById.has(id)) openEntity('external', id, push);
  }

  function renderDrawer(type, id) {
    const scroll = $('#drawer-scroll');
    if (!scroll) return;
    if (type === 'group') scroll.innerHTML = groupDrawerHTML(groupById.get(id));
    else if (type === 'member') scroll.innerHTML = memberDrawerHTML(memberById.get(id));
    else if (type === 'company') scroll.innerHTML = companyDrawerHTML(companyById.get(id));
    else if (type === 'external') scroll.innerHTML = externalDrawerHTML(externalById.get(id));
    applyPhotos();
  }

  function sourceNote(title, extra) {
    return '<div class="source-note">' + (extra || '图片索引与基础资料：') + '<a href="' + wikiUrl(title) + '" target="_blank" rel="noopener">Wikipedia · ' + esc(title) + ' ↗</a>。照片来自 Wikimedia Commons，版权归原作者所有。</div>';
  }

  function fanSectionHTML(g) {
    const f = g._fan;
    if (!f) return '';
    const cn = f[0] || '—';
    const colors = f[1] || '—';
    const lightstick = f[2] || '—';
    const memberCall = f[3] || '';
    const note = f[4] || '';
    return '<div class="detail-section fan-section"><h4>粉丝文化</h4>' +
      '<div class="fan-grid">' +
        '<div class="fan-cell"><span>官方粉丝名</span><strong>' + esc(g.fandom || '—') + '</strong><small>中文爱称：' + esc(cn) + '</small></div>' +
        '<div class="fan-cell"><span>应援色</span><strong>' + esc(colors) + '</strong></div>' +
        '<div class="fan-cell"><span>应援棒</span><strong>' + esc(lightstick) + '</strong></div>' +
      '</div>' +
      (memberCall ? '<div class="fan-call"><span>粉丝怎么叫成员</span><p>' + esc(memberCall) + '</p></div>' : '') +
      (note ? '<p class="fan-note">' + esc(note) + '</p>' : '') +
      '<p class="fan-disclaimer">应援色、应援棒与粉丝名以官方粉丝俱乐部公告为准；新团未推出官方应援棒时以“—”表示。</p>' +
    '</div>';
  }

  function romanceSectionHTML(g) {
    const rows = g._romance || [];
    const statusClass = (status) => status.indexOf('已婚') === 0 ? 'married' : status.indexOf('已分手') === 0 ? 'split' : 'dating';
    const body = rows.length
      ? '<div class="romance-list">' + rows.map((r) => '<div class="romance-item"><div class="romance-item-top"><span class="romance-status r-' + statusClass(r.status) + '">' + esc(r.status) + '</span><span class="romance-years">' + esc(r.years) + '</span></div><strong>' + esc(r.member) + ' × ' + esc(r.partner) + '</strong><p>' + esc(r.note) + '</p></div>').join('') + '</div>'
      : '<p class="romance-empty">暂无公开确认的恋爱、婚姻或子女记录。</p>';
    return '<div class="detail-section romance-section"><h4>恋爱与婚姻（公开确认）<span class="romance-alias">桃色档案</span></h4>' + body + '<p class="romance-note">' + esc(ROMANCE_NOTE) + '</p></div>';
  }

  function groupDrawerHTML(g) {
    if (!g) return '';
    const color = genColor(g.gen);
    const company = companyById.get(g.company);
    const rels = relationsFor(g.id).filter((rel) => nodeInfo(rel.otherId));
    const membersHTML = g.members.map((mem) =>
      '<button class="roster-card" type="button" data-member-id="' + mem.id + '" style="--c:' + color + '">' +
        '<div class="roster-photo">' + photoHTML(mem.wiki || mem.stage, mem.stage, color) + '</div>' +
        '<div class="roster-info"><div class="roster-stage">' + esc(mem.stage) + '</div><div class="roster-role">' + esc(mem.role) + '</div>' + (mem.flag ? '<div class="roster-flag">' + esc(mem.flag) + '</div>' : '') + '</div>' +
      '</button>'
    ).join('');
    const relHTML = rels.length ? '<div class="connection-section"><div class="detail-section"><h4>直接关系（' + rels.length + '）</h4><div class="relation-cards">' + rels.map(relationCard).join('') + '</div></div></div>' : '';
    const companyCard = company ? '<button class="company-mini-card" type="button" data-company-id="' + company.id + '" style="--c:' + company.color + '"><span class="company-mini-mono">' + esc(company.monogram) + '</span><span><strong>' + esc(company.name) + '</strong><span>' + esc(company.kind) + ' · ' + esc(company.camp) + '</span></span></button>' : '';
    const workRows = (g.works || []).map((w) => '<div class="work-row"><div class="work-year">' + esc(w.y) + '</div><div><div class="work-title">' + esc(w.t) + '</div><div class="work-note">' + esc(w.n) + '</div>' + biliMVLink(g, w, false) + '</div></div>').join('');
    return '<div class="drawer-hero" style="--c:' + color + '">' + photoHTML(g.wiki || g.name, g.name, color) +
      '<div class="drawer-hero-content">' +
        '<div class="hero-badges"><span class="badge badge-gen">GEN 0' + g.gen + '</span>' + tierBadge(g._tier) + '<span class="badge">' + esc(g.type) + '</span>' + (g.state === 'active' ? '<span class="badge badge-lime">活跃</span>' : '<span class="badge">' + esc(statusLabel(g.state)) + '</span>') + '</div>' +
        '<h2>' + esc(g.name) + '</h2>' +
        '<p class="hero-tagline">' + esc(g.tagline) + '</p>' +
        '<div class="hero-sub">' + esc(companyShort(g.company)) + ' · 出道 ' + esc(g.debut) + ' · ' + esc(g.fandom || '—') + (g.currentLabel ? ' · 现厂牌：' + esc(g.currentLabel) : '') + '</div>' +
      '</div>' +
    '</div>' +
    '<div class="drawer-body">' +
      '<div class="detail-summary">' +
        '<div><div class="ds-label">出道</div><div class="ds-value">' + esc(g.debut) + '</div></div>' +
        '<div><div class="ds-label">公司 / 厂牌</div><div class="ds-value">' + esc(companyFull(g.company)) + '</div></div>' +
        '<div><div class="ds-label">知名度</div><div class="ds-value">' + esc(g._tier) + ' 级 · ' + esc(tierName(g._tier)) + '</div></div>' +
        '<div><div class="ds-label">状态</div><div class="ds-value">' + esc(g.status || statusLabel(g.state)) + '</div></div>' +
      '</div>' +
      '<div class="detail-section"><h4>知名度等级</h4><div class="tier-detail-row" style="--c:' + tierColor(g._tier) + '"><span class="tier-letter">' + g._tier + '</span><div><strong>' + esc(tierName(g._tier)) + '</strong><p>' + esc((TIER_LEVELS[g._tier] || {}).desc || '') + '</p></div></div></div>' +
      '<div class="detail-section"><h4>团体定位</h4>' + String(g.story || '').split(/\n+/).filter(Boolean).map((p) => '<p>' + esc(p) + '</p>').join('') + '</div>' +
      '<div class="detail-section"><h4>代表作品</h4><div class="works-list">' + workRows + '</div></div>' +
      '<div class="detail-section"><h4>成员（' + g.members.length + '）</h4><div class="roster-grid">' + membersHTML + '</div>' + (g.formerNote ? '<p class="muted" style="margin-top:12px;font-size:10.5px">' + esc(g.formerNote) + '</p>' : '') + '</div>' +
      (g.facts && g.facts.length ? '<div class="detail-section"><h4>为什么重要</h4><ul class="fact-list">' + g.facts.map((f) => '<li>' + esc(f) + '</li>').join('') + '</ul></div>' : '') +
      fanSectionHTML(g) +
      romanceSectionHTML(g) +
      (g._controversies.length ? '<div class="detail-section controversy-section"><h4>争议与低潮（' + g._controversies.length + '）<span class="controversy-alias">粉丝语境里的“黑料”</span></h4><div class="controversy-list">' + g._controversies.map((c) => '<div class="controversy-item ctype-' + esc(c.type) + '"><div class="controversy-top"><span class="controversy-year">' + esc(c.y) + '</span><span class="controversy-kind">' + esc(CONTROVERSY_KINDS[c.type] || c.type) + '</span></div><strong>' + esc(c.title) + '</strong><p>' + esc(c.text) + '</p></div>').join('') + '</div><p class="controversy-note">' + esc(CONTROVERSY_NOTE) + '</p></div>' : '') +
      relHTML +
      '<div class="detail-section"><h4>所属公司 / 厂牌</h4>' + companyCard + '</div>' +
      sourceNote(g.wiki || g.name, '团体资料与图片索引：') +
    '</div>';
  }

  function memberDrawerHTML(mem) {
    if (!mem) return '';
    const color = genColor(mem.gen);
    const g = mem.group;
    const soloParts = String(mem.solo || '').split(/\s*[;；]\s*/).filter(Boolean);
    const soloHTML = soloParts.length
      ? '<div class="solo-list">' + soloParts.map((s) => '<span>' + esc(s) + '</span>').join('') + '</div>'
      : '<p class="muted">目前以团体活动为主；个人代表作可在下方团体作品中查看。</p>';
    const workRows = (g.works || []).map((w) => '<div class="work-row"><div class="work-year">' + esc(w.y) + '</div><div><div class="work-title">' + esc(w.t) + '</div><div class="work-note">' + esc(w.n) + '</div>' + biliMVLink(g, w, false) + '</div></div>').join('');
    return '<div class="member-profile" style="--c:' + color + '">' +
      '<div class="member-profile-photo">' + photoHTML(mem.wiki || mem.stage, mem.stage, color) + '</div>' +
      '<div class="member-profile-info">' +
        '<div class="eyebrow"><span>MEMBER</span><span>GEN 0' + mem.gen + '</span></div>' +
        '<h2>' + esc(mem.stage) + '</h2>' +
        '<div class="member-realname">' + esc(mem.real || '本名未公开') + ' · ' + esc(mem.nat || '—') + '</div>' +
        '<div class="profile-tags"><span class="badge badge-gen" style="--c:' + color + '">' + esc(g.name) + '</span>' + tierBadge(g._tier) + '<span class="badge">' + esc(mem.role) + '</span>' + flagBadge(mem.flag) + '</div>' +
        '<div class="profile-role">队内定位：' + esc(mem.role) + '</div>' +
        '<button class="profile-group-link" type="button" data-open-group="' + g.id + '"><i>GROUP</i> ' + esc(g.name) + ' · ' + esc(companyShort(g.company)) + ' · ' + g._tier + ' 级 →</button>' +
        (mem.note ? '<p class="profile-note">' + esc(mem.note) + '</p>' : '') +
      '</div>' +
    '</div>' +
    '<div class="member-works-section">' +
      '<div class="detail-section"><h4>个人代表作 / 活动</h4>' + soloHTML + '</div>' +
      '<div class="detail-section"><h4>团体代表作 · ' + esc(g.name) + '</h4><div class="works-list">' + workRows + '</div></div>' +
      '<div class="detail-section"><h4>团体位置</h4><p>' + esc(g.story) + '</p></div>' +
      sourceNote(mem.wiki || mem.stage, '成员资料与图片索引：') +
    '</div>';
  }

  function companyDrawerHTML(c) {
    if (!c) return '';
    const gs = allGroupsForCompany(c.id).slice().sort((a, b) => a.gen - b.gen || String(a.debut).localeCompare(String(b.debut)));
    const rels = relationsFor(c.id).filter((rel) => nodeInfo(rel.otherId));
    const groupItems = gs.map((g) =>
      '<button class="company-group-item" type="button" data-group-id="' + g.id + '" style="--c:' + genColor(g.gen) + '">' +
        '<span class="cgi-gen">GEN 0' + g.gen + '</span><strong>' + esc(g.name) + '</strong><span class="cgi-meta">' + esc(g.debut) + ' · ' + g.members.length + ' 人 · ' + g._tier + ' 级</span>' +
      '</button>'
    ).join('');
    const relHTML = rels.length ? '<div class="detail-section"><h4>集团 / 资本关系（' + rels.length + '）</h4><div class="relation-cards">' + rels.map(relationCard).join('') + '</div></div>' : '';
    const timelineRows = (c.timeline || []).map((t) => '<div class="work-row"><div class="work-year">' + esc(t[0]) + '</div><div><div class="work-title">' + esc(t[1]) + '</div></div></div>').join('');
    return '<div class="drawer-hero" style="--c:' + c.color + '">' + photoHTML(c.wiki || c.name, c.monogram, c.color) +
      '<div class="drawer-hero-content">' +
        '<div class="hero-badges"><span class="badge badge-gen">' + esc(c.kind) + '</span><span class="badge">' + esc(c.camp) + '</span></div>' +
        '<h2>' + esc(c.name) + '</h2>' +
        '<p class="hero-tagline">' + esc(c.tagline) + '</p>' +
        '<div class="hero-sub">' + esc(c.founded) + ' · ' + esc(c.founder) + ' · ' + esc(c.hq) + '</div>' +
      '</div>' +
    '</div>' +
    '<div class="drawer-body">' +
      '<div class="detail-summary">' +
        '<div><div class="ds-label">成立</div><div class="ds-value">' + esc(c.founded) + '</div></div>' +
        '<div><div class="ds-label">创始人</div><div class="ds-value">' + esc(c.founder) + '</div></div>' +
        '<div><div class="ds-label">总部</div><div class="ds-value">' + esc(c.hq) + '</div></div>' +
        '<div><div class="ds-label">阵营</div><div class="ds-value">' + esc(c.camp) + '</div></div>' +
      '</div>' +
      '<div class="detail-section"><h4>公司叙事</h4><p>' + esc(c.story) + '</p></div>' +
      '<div class="detail-section"><h4>方法 / 关键词</h4><div class="solo-list">' + (c.strategy || []).map((s) => '<span>' + esc(s) + '</span>').join('') + '</div></div>' +
      '<div class="detail-section"><h4>旗下团体（' + gs.length + '）</h4><div class="company-group-grid">' + groupItems + '</div></div>' +
      '<div class="detail-section"><h4>当前阵容</h4><p>' + esc(c.current) + '</p></div>' +
      '<div class="detail-section"><h4>关键时间线</h4><div class="works-list">' + timelineRows + '</div></div>' +
      relHTML +
      '<div class="detail-section"><h4>厂牌 / 资本网络</h4><p>' + esc(c.labels) + '</p>' + (c.wikiExtra ? '<p class="muted">' + esc(c.wikiExtra) + '</p>' : '') + '</div>' +
      sourceNote(c.wiki || c.name, '公司资料与图片索引：') +
    '</div>';
  }

  function externalDrawerHTML(e) {
    if (!e) return '';
    const rels = relationsFor(e.id).filter((rel) => nodeInfo(rel.otherId));
    const relHTML = rels.length
      ? '<div class="detail-section"><h4>直接关系（' + rels.length + '）</h4><div class="relation-cards">' + rels.map(relationCard).join('') + '</div></div>'
      : '<div class="detail-section"><h4>直接关系</h4><p class="muted">这个节点暂时没有单独展开的关系边。</p></div>';
    return '<div class="external-note">' +
      '<div class="eyebrow"><span>' + esc(e.kind) + '</span><span>' + esc(e.years) + '</span></div>' +
      '<h2>' + esc(e.name) + '</h2>' +
      '<p>' + esc(e.note) + '</p>' +
      relHTML +
      '<div class="source-note">这是产业网络中的辅助节点，未展开完整团体/成员档案。点击上方关系或回到关系雷达继续探索。</div>' +
    '</div>';
  }

  function updateDrawerKicker(type, id) {
    const kicker = $('#drawer-kicker');
    if (!kicker) return;
    let text = 'ARCHIVE';
    if (type === 'group' && groupById.has(id)) {
      const g = groupById.get(id);
      text = 'GROUP / GEN 0' + g.gen;
    } else if (type === 'member' && memberById.has(id)) {
      const mem = memberById.get(id);
      text = 'MEMBER / GEN 0' + mem.gen;
    } else if (type === 'company' && companyById.has(id)) {
      text = 'COMPANY / ' + companyById.get(id).kind;
    } else if (type === 'external') {
      text = 'NODE / EXTERNAL';
    }
    kicker.textContent = text;
  }

  function openEntityWithKicker(type, id, push) {
    updateDrawerKicker(type, id);
    openEntity(type, id, push);
  }

  /* ---------- 交互绑定 ---------- */
  function setGroupGen(genId, scroll) {
    state.gen = Number(genId) || 0;
    renderGroupFilters();
    renderGroups();
    renderGenerations();
    if (scroll) scrollToId('groups');
  }

  function setMemberGen(genId) {
    state.memberGen = Number(genId) || 0;
    state.memberLimit = 48;
    renderMemberFilters();
    renderMembers();
  }

  function bindEvents() {
    document.addEventListener('click', (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      if (target.closest('a[href]')) return;

      const searchSuggestion = target.closest('[data-search-suggestion]');
      if (searchSuggestion) {
        const input = $('#search-overlay-input');
        if (input) { input.value = searchSuggestion.getAttribute('data-search-suggestion'); input.focus(); }
        renderSearch(searchSuggestion.getAttribute('data-search-suggestion'));
        return;
      }

      const searchResult = target.closest('[data-search-index]');
      if (searchResult) {
        openSearchItem(Number(searchResult.getAttribute('data-search-index')));
        return;
      }

      if (target.closest('[data-close-search]')) { closeSearch(); return; }
      if (target.closest('[data-close-drawer]')) { closeDrawer(); return; }

      const genJump = target.closest('[data-gen-jump]');
      if (genJump) { setGroupGen(genJump.getAttribute('data-gen-jump'), true); return; }

      const groupIdEl = target.closest('[data-group-id]');
      if (groupIdEl) {
        const id = groupIdEl.getAttribute('data-group-id');
        if (groupIdEl.matches('.gen-icons button')) {
          event.stopPropagation();
          openEntityWithKicker('group', id);
        } else if (groupIdEl.matches('.company-group-item')) {
          openEntityWithKicker('group', id);
        } else if (groupIdEl.matches('.group-card')) {
          openEntityWithKicker('group', id);
        } else {
          // 其他情况下，data-group-id 也视为打开团体
          openEntityWithKicker('group', id);
        }
        return;
      }

      const genCard = target.closest('[data-gen-card]');
      if (genCard) { setGroupGen(genCard.getAttribute('data-gen-card'), true); return; }

      const genFilter = target.closest('[data-gen-filter]');
      if (genFilter) { setGroupGen(genFilter.getAttribute('data-gen-filter'), false); return; }

      const tierFilter = target.closest('[data-tier-filter]');
      if (tierFilter) { setGroupTier(tierFilter.getAttribute('data-tier-filter')); return; }

      const memberGen = target.closest('[data-member-gen]');
      if (memberGen) { setMemberGen(memberGen.getAttribute('data-member-gen')); return; }

      const memberIdEl = target.closest('[data-member-id]');
      if (memberIdEl) {
        openEntityWithKicker('member', memberIdEl.getAttribute('data-member-id'));
        return;
      }

      const companyIdEl = target.closest('[data-company-id]');
      if (companyIdEl) {
        openEntityWithKicker('company', companyIdEl.getAttribute('data-company-id'));
        return;
      }

      const companyKind = target.closest('[data-company-kind]');
      if (companyKind) {
        state.companyKind = companyKind.getAttribute('data-company-kind');
        renderCompanyFilters();
        renderCompanies();
        return;
      }

      const radarFocus = target.closest('[data-radar-focus]');
      if (radarFocus) { setRadarFocus(radarFocus.getAttribute('data-radar-focus'), false); return; }

      const openEntityBtn = target.closest('[data-open-entity]');
      if (openEntityBtn) {
        const type = openEntityBtn.getAttribute('data-open-entity');
        const id = openEntityBtn.getAttribute('data-entity-id');
        if (type && id) openEntityWithKicker(type, id);
        return;
      }

      const openGroup = target.closest('[data-open-group]');
      if (openGroup) { openEntityWithKicker('group', openGroup.getAttribute('data-open-group')); return; }

      const nodeIdEl = target.closest('[data-node-id]');
      if (nodeIdEl) {
        if (nodeIdEl.matches('.radar-node')) { setRadarFocus(nodeIdEl.getAttribute('data-node-id'), false); return; }
        openNode(nodeIdEl.getAttribute('data-node-id'));
        return;
      }

      if (target.closest('[data-reset-groups]')) { resetGroups(); return; }
      if (target.closest('[data-reset-members]')) { resetMembers(); return; }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        const search = $('#search-overlay');
        if (search && !search.hidden) { closeSearch(); return; }
        const layer = $('#drawer-layer');
        if (layer && !layer.hidden) { closeDrawer(); return; }
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        const search = $('#search-overlay');
        if (search && !search.hidden) closeSearch(); else openSearch();
        return;
      }
      if ((event.key === 'Enter' || event.key === ' ') && event.target instanceof Element) {
        const card = event.target.closest('.group-card, .company-card, .member-card, .gen-card, .roster-card, .relation-card, .company-mini-card, .company-group-item, .profile-group-link, .source-link');
        if (card && !event.target.closest('button, a, input, select')) {
          event.preventDefault();
          card.click();
        }
      }
    });

    const searchInput = $('#search-overlay-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        state.searchSelected = 0;
        renderSearch(searchInput.value);
      });
      searchInput.addEventListener('keydown', (event) => {
        const items = state.searchItems || [];
        if (event.key === 'ArrowDown') {
          event.preventDefault();
          state.searchSelected = Math.min(items.length - 1, state.searchSelected + 1);
          updateSearchSelection();
        } else if (event.key === 'ArrowUp') {
          event.preventDefault();
          state.searchSelected = Math.max(0, state.searchSelected - 1);
          updateSearchSelection();
        } else if (event.key === 'Enter') {
          event.preventDefault();
          openSearchItem(state.searchSelected);
        }
      });
    }

    const openSearchBtn = $('#open-search');
    if (openSearchBtn) openSearchBtn.addEventListener('click', openSearch);

    const menuTrigger = $('#menu-trigger');
    const mainNav = $('#main-nav');
    if (menuTrigger && mainNav) {
      menuTrigger.addEventListener('click', () => {
        const open = mainNav.classList.toggle('is-open');
        menuTrigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      $$('a', mainNav).forEach((a) => a.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        menuTrigger.setAttribute('aria-expanded', 'false');
      }));
    }

    const groupCompany = $('#group-company-select');
    if (groupCompany) groupCompany.addEventListener('change', () => { state.company = groupCompany.value; renderGroups(); });
    const groupType = $('#group-type-select');
    if (groupType) groupType.addEventListener('change', () => { state.groupType = groupType.value; renderGroups(); });
    const groupState = $('#group-state-select');
    if (groupState) groupState.addEventListener('change', () => { state.groupState = groupState.value; renderGroups(); });
    const groupControversy = $('#group-controversy-select');
    if (groupControversy) groupControversy.addEventListener('change', () => { state.groupControversy = groupControversy.value; renderGroups(); });
    const groupSort = $('#group-sort-select');
    if (groupSort) groupSort.addEventListener('change', () => { state.groupSort = groupSort.value; renderGroups(); });
    const groupSearch = $('#group-search');
    if (groupSearch) groupSearch.addEventListener('input', () => { state.groupQuery = groupSearch.value; renderGroups(); });
    const groupReset = $('#group-reset');
    if (groupReset) groupReset.addEventListener('click', resetGroups);

    const memberGroup = $('#member-group-select');
    if (memberGroup) memberGroup.addEventListener('change', () => { state.memberGroup = memberGroup.value; state.memberLimit = 48; renderMembers(); });
    const memberTier = $('#member-tier-select');
    if (memberTier) memberTier.addEventListener('change', () => { state.memberTier = memberTier.value; state.memberLimit = 48; renderMembers(); });
    const memberSearch = $('#member-search');
    if (memberSearch) memberSearch.addEventListener('input', () => { state.memberQuery = memberSearch.value; state.memberLimit = 48; renderMembers(); });
    const memberReset = $('#member-reset');
    if (memberReset) memberReset.addEventListener('click', resetMembers);
    const memberMore = $('#member-load-more');
    if (memberMore) memberMore.addEventListener('click', () => { state.memberLimit += 48; renderMembers(); });

    const radarSelect = $('#radar-select');
    if (radarSelect) radarSelect.addEventListener('change', () => { setRadarFocus(radarSelect.value, false); });

    const drawerClose = $('#drawer-close');
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    const drawerBack = $('#drawer-back');
    if (drawerBack) drawerBack.addEventListener('click', goBack);

    const searchOverlay = $('#search-overlay');
    if (searchOverlay) searchOverlay.addEventListener('click', (event) => {
      if (event.target === searchOverlay) closeSearch();
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => { onScroll(); }, { passive: true });
  }

  function resetGroups() {
    state.gen = 0;
    state.company = '';
    state.groupType = '';
    state.groupState = '';
    state.groupControversy = '';
    state.groupTier = '';
    state.groupQuery = '';
    state.groupSort = 'tier';
    renderGroupFilters();
    renderGroups();
    renderGenerations();
    updateTierBoardActive();
  }

  function resetMembers() {
    state.memberGen = 0;
    state.memberGroup = '';
    state.memberTier = '';
    state.memberQuery = '';
    state.memberLimit = 48;
    renderMemberFilters();
    renderMembers();
  }

  /* ---------- 滚动 / 入场 / 导航高亮 ---------- */
  let ticking = false;
  let revealObserver = null;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      ticking = false;
      const header = $('#site-header');
      if (header) header.classList.toggle('scrolled', window.scrollY > 16);
      const progress = $('#scroll-progress');
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0) + '%';
      }
    });
  }

  function observeReveals(root) {
    const els = $$('.reveal:not(.in)', root || document);
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in')); return; }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -7% 0px' });
    }
    els.forEach((el) => revealObserver.observe(el));
  }

  function initScrollSpy() {
    const links = $$('.main-nav a');
    if (!links.length || !('IntersectionObserver' in window)) return;
    const map = new Map();
    links.forEach((link) => {
      const id = link.getAttribute('href').slice(1);
      const section = document.getElementById(id);
      if (section) map.set(section, link);
    });
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.remove('active'));
        const link = map.get(entry.target);
        if (link) link.classList.add('active');
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    map.forEach((link, section) => spy.observe(section));
  }

  /* ---------- 启动 ---------- */
  function init() {
    renderHero();
    renderGenerations();
    renderCampBand();
    renderCompanyFilters();
    renderCompanies();
    renderExtras();
    renderTierBoard();
    renderGroupFilters();
    renderGroups();
    renderMemberFilters();
    renderMembers();
    renderRadarLegend();
    renderRadarPresets();
    renderRadarSelect();
    renderRadar();
    renderLineage();
    renderRomanceBoard();
    renderSources();
    bindEvents();
    observeReveals();
    onScroll();
    initScrollSpy();
    initPhotos();
    const params = new URLSearchParams(window.location.search);
    const initialTo = params.get('to');
    if (initialTo) {
      setTimeout(() => {
        const target = document.getElementById(initialTo);
        if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 72, behavior: 'auto' });
      }, 450);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
