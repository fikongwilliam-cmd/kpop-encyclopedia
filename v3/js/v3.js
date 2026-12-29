/* ==========================================================================
   K/ARCHIVE 3.0 — Career Sim, Era Dossiers & Editorial Motion
   ========================================================================== */
(function () {
  'use strict';
  const K = window.KPOP;
  if (!K || !K.v3Game) return;
  const G = K.v3Game;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const rand = (min, max) => Math.random() * (max - min) + min;
  const pad2 = (n) => String(n).padStart(2, '0');
  const SAVE_KEY = 'kpop.v3.career';
  const TIER_ORDER = (K.tiers && K.tiers.meta && K.tiers.meta.order) || ['S', 'A', 'B', 'C'];
  const TIER_BASE = { S: 80, A: 70, B: 58, C: 48 };

  let visualReady = false;
  let pendingMode = null;
  let currentGame = loadSave();
  let setupDraft = baseDraft();

  function baseDraft() {
    return {
      mode: null, era: 3, companyName: 'NOVA LAB', groupName: 'LUNARIS',
      groupType: '女团', labelDna: 'concept', stageName: 'RIA',
      gender: '女', companyTier: 'mid', position: 'vocal'
    };
  }
  function ensureDraft() { if (!setupDraft) setupDraft = baseDraft(); else setupDraft = Object.assign(baseDraft(), setupDraft); }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  /* ---------- persistence ---------- */
  function loadSave() {
    try {
      const raw = window.localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const g = JSON.parse(raw);
      if (!g || g.version !== 3 || !g.mode || !g.setup || !g.stats) return null;
      return g;
    } catch (e) { return null; }
  }
  function saveGame() {
    if (!currentGame) return;
    try {
      currentGame.version = 3;
      window.localStorage.setItem(SAVE_KEY, JSON.stringify(currentGame));
    } catch (e) { /* file:// or private mode */ }
  }
  function clearSave() {
    try { window.localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
  }

  /* ---------- labels / stat helpers ---------- */
  function statLabel(key) { return (G.statLabels[key] || [key])[0]; }
  function statCode(key) { return (G.statLabels[key] || ['', key])[1]; }
  function genById(id) { return (K.generations || []).find((g) => g.id === Number(id)) || null; }
  function setupLabel(game) {
    const d = game.setup;
    if (game.mode === 'ceo') {
      const dna = (G.setup.labelDna || []).find((x) => x.id === d.labelDna);
      return dna ? dna.label : '';
    }
    return d.positionLabel || '';
  }
  function modeName(game) { return game.mode === 'ceo' ? 'LABEL CEO' : 'IDOL LIFE'; }
  function companyName(game) {
    if (game.mode === 'ceo') return game.setup.companyName || 'NOVA LAB';
    return game.setup.companyTierLabel ? game.setup.companyTierLabel + '公司' : '中型公司';
  }
  function groupName(game) { return game.setup.groupName || 'LUNARIS'; }
  function initials(name) {
    const clean = String(name || 'K').replace(/[^\p{L}\p{N}]+/gu, '');
    return (Array.from(clean).slice(0, 2).join('') || 'K').toUpperCase();
  }
  function fill(text, game) {
    return String(text == null ? '' : text)
      .replace(/\{group\}/g, groupName(game))
      .replace(/\{company\}/g, companyName(game))
      .replace(/\{name\}/g, game.setup.stageName || groupName(game));
  }
  function fxHTML(fx) {
    const entries = Object.entries(fx || {}).filter(([, v]) => Number(v) !== 0);
    if (!entries.length) return '';
    return '<span class="fx-wrap">' + entries.map(([k, v]) => {
      const n = Number(v);
      return '<span class="fx-chip ' + (n > 0 ? 'is-up' : 'is-down') + '">' + esc(statLabel(k)) + ' ' + (n > 0 ? '+' : '') + esc(n) + '</span>';
    }).join('') + '</span>';
  }
  function barHTML(key, value, max, label) {
    const pct = clamp((Number(value) / max) * 100, 0, 100);
    return '<div class="hud-stat">' +
      '<div class="hud-stat-top"><span>' + esc(label || statLabel(key)) + '</span><b>' + esc(value) + '</b></div>' +
      '<i class="hud-track"><em style="width:' + pct.toFixed(1) + '%"></em></i>' +
      '</div>';
  }

  /* ---------- setup rendering ---------- */
  function optionGroup(label, group, options) {
    return '<div class="cs-options">' +
      '<span class="cs-label">' + esc(label) + '</span>' +
      '<div class="cs-option-row">' + options.map((o) => {
        const active = setupDraft[group] === o.value;
        return '<button type="button" class="cs-option' + (active ? ' is-active' : '') + '" data-career-option="' + esc(group) + '" data-value="' + esc(o.value) + '" aria-pressed="' + active + '">' +
          (o.kicker ? '<span class="cs-option-kicker">' + esc(o.kicker) + '</span>' : '') +
          '<b>' + esc(o.label) + '</b>' +
          (o.sub ? '<em>' + esc(o.sub) + '</em>' : '') +
        '</button>';
      }).join('') + '</div></div>';
  }
  function setupFormHTML(d) {
    const isCeo = d.mode === 'ceo';
    const eras = (G.setup.eras || [2, 3, 4, 5]).map((id) => {
      const g = genById(id);
      return { value: String(id), kicker: g ? 'GEN 0' + g.id : '', label: g ? g.name : id, sub: g ? g.years : '' };
    });
    const dna = (G.setup.labelDna || []).map((x) => ({
      value: x.id, kicker: x.sub, label: x.label, sub: x.desc
    }));
    const tiers = (G.setup.companyTiers || []).map((x) => ({ value: x.id, kicker: x.power + ' PWR', label: x.label, sub: x.sub }));
    const positions = (G.setup.positions || []).map((x) => ({ value: x.id, label: x.label, sub: x.desc }));
    const head = isCeo
      ? { kicker: 'LABEL SETUP', title: '建你的厂牌，签下第一批练习生。', sub: '你不需要先有答案。先把名字和路线写下来。' }
      : { kicker: 'IDOL SETUP', title: '给自己一个名字，然后走进镜头。', sub: '从月末评价开始。公司规模会影响开局资源。' };
    return '<div class="cs-form">' +
      '<div class="cs-form-head"><span class="v-kicker">' + head.kicker + '</span><h2>' + head.title + '</h2><p>' + head.sub + '</p></div>' +
      '<div class="cs-input-grid">' +
        (isCeo
          ? '<label class="cs-input"><span>厂牌名</span><input data-career-input="companyName" value="' + esc(d.companyName) + '" maxlength="20" spellcheck="false" autocomplete="off"></label>'
          : '<label class="cs-input"><span>艺名</span><input data-career-input="stageName" value="' + esc(d.stageName) + '" maxlength="16" spellcheck="false" autocomplete="off"></label>') +
        '<label class="cs-input"><span>组合名</span><input data-career-input="groupName" value="' + esc(d.groupName) + '" maxlength="20" spellcheck="false" autocomplete="off"></label>' +
      '</div>' +
      optionGroup(isCeo ? '组合类型' : '性别', isCeo ? 'groupType' : 'gender',
        isCeo ? [{ value: '男团', label: '男团', sub: 'BOY GROUP' }, { value: '女团', label: '女团', sub: 'GIRL GROUP' }]
              : [{ value: '女', label: '女', sub: 'SHE / HER' }, { value: '男', label: '男', sub: 'HE / HIM' }]) +
      optionGroup('时代', 'era', eras) +
      (isCeo
        ? '<div class="cs-options"><span class="cs-label">厂牌 DNA <em>' + esc(G.setup.labelDnaHint) + '</em></span><div class="cs-dna-grid">' + dna.map((o) => {
            const active = d.labelDna === o.value;
            return '<button type="button" class="cs-dna' + (active ? ' is-active' : '') + '" data-career-option="labelDna" data-value="' + esc(o.value) + '" aria-pressed="' + active + '">' +
              '<span>' + esc(o.kicker) + '</span><b>' + esc(o.label) + '</b><em>' + esc(o.sub) + '</em></button>';
          }).join('') + '</div></div>'
        : '<div class="cs-options"><span class="cs-label">公司规模</span><div class="cs-tier-grid">' + tiers.map((o) => {
            const active = d.companyTier === o.value;
            return '<button type="button" class="cs-tier' + (active ? ' is-active' : '') + '" data-career-option="companyTier" data-value="' + esc(o.value) + '" aria-pressed="' + active + '">' +
              '<span>' + esc(o.kicker) + '</span><b>' + esc(o.label) + '</b><em>' + esc(o.sub) + '</em></button>';
          }).join('') + '</div></div>' +
          optionGroup('定位', 'position', positions)) +
      '<div class="cs-launch-row"><button class="career-launch" type="button" data-career-launch>开始第 1 季 <span>→</span></button>' +
      '<p class="cs-note">12 个季度 · 事件选择 + 策略卡 · 进度自动保存在本机</p></div>' +
    '</div>';
  }
  function renderSetup() {
    ensureDraft();
    const host = $('#career-mount');
    if (!host) return;
    if (pendingMode && !currentGame) {
      setupDraft.mode = pendingMode;
      pendingMode = null;
    }
    const d = setupDraft;
    const modes = [
      { id: 'ceo', num: '01', kicker: 'LABEL CEO', title: '开一家公司', desc: '签练习生、定概念、和同代顶流抢榜单。你的预算和判断，决定谁能站上舞台。', chip: '经营 · 制作 · 资本' },
      { id: 'idol', num: '02', kicker: 'IDOL LIFE', title: '成为爱豆', desc: '从月末评价开始。练唱跳、接综艺、面对镜头，也面对镜头之外的自己。', chip: '训练 · 舞台 · 人生' }
    ];
    host.innerHTML = '<div class="career-setup">' +
      '<div class="cs-hero">' +
        '<div class="cs-hero-copy">' +
          '<span class="v-kicker">CAREER MODE / 12 SEASONS</span>' +
          '<h1>你不需要认识所有人。<br><em>先决定你是谁。</em></h1>' +
          '<p>开公司，或者当爱豆。每季先遇到一件事件，再打出一张策略卡。可随时退出，进度自动保存在本机。</p>' +
        '</div>' +
        '<div class="cs-hero-art" aria-hidden="true"><span>12</span><b>SEASONS</b><i>OPEN YOUR ERA</i></div>' +
      '</div>' +
      '<div class="cs-mode-grid">' + modes.map((m) => {
        const active = d.mode === m.id;
        return '<button type="button" class="cs-mode-card cs-mode-' + m.id + (active ? ' is-active' : '') + '" data-career-mode="' + m.id + '" aria-pressed="' + active + '">' +
          '<span class="cs-mode-num">' + m.num + '</span>' +
          '<span class="cs-mode-kicker">' + m.kicker + '</span>' +
          '<strong>' + m.title + '</strong>' +
          '<p>' + m.desc + '</p>' +
          '<span class="cs-mode-chip">' + m.chip + '</span>' +
          '<i class="cs-mode-go">' + (active ? '已选择' : '选择这条路径') + ' →</i>' +
        '</button>';
      }).join('') + '</div>' +
      (d.mode ? setupFormHTML(d) : '<p class="cs-pick-hint">先选一条路径。两个模式都会遇到随机事件、12 季同代榜单和多种结局。</p>' +
        '<div class="cs-process">' +
          '<div><span>01</span><b>EVENT</b><p>每季先遇到一件行业事件，做出选择。</p></div>' +
          '<div><span>02</span><b>MOVE</b><p>再打出一张策略卡，决定这季把资源押在哪。</p></div>' +
          '<div><span>03</span><b>RESULT</b><p>同代榜单结算，数据与故事一起进入下一季。</p></div>' +
        '</div>') +
    '</div>';
  }

  /* ---------- game construction ---------- */
  function companyByShort(id) {
    const c = (K.companies || []).find((x) => x.id === id);
    return c ? (c.short || c.name || id) : id;
  }
  function pickRivals(era) {
    const tierMap = (K.tiers && K.tiers.group) || {};
    const rows = (K.groups || []).filter((g) => g.gen === Number(era)).map((g) => {
      const tier = tierMap[g.id] || g._tier || 'B';
      return {
        id: g.id, name: g.name, company: companyByShort(g.company),
        photo: (K.photos && K.photos[g.wiki || g.name]) || '',
        tier, base: TIER_BASE[tier] || 55
      };
    });
    rows.sort((a, b) => (TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier)) || String(a.name).localeCompare(String(b.name)));
    return rows.slice(0, 5);
  }
  function buildRoster(mode, groupType, stageName, positionLabel) {
    const isBoy = groupType === '男团';
    const poolKey = isBoy ? 'boy' : 'girl';
    const names = shuffle(G.setup.namePools[poolKey] || ['SORA', 'RIN', 'MIRO', 'ZEN']);
    const roles = (G.setup.roles[poolKey] || ['队长', '主唱', '主舞', '主说唱']).slice();
    const roster = [];
    if (mode === 'idol') {
      const playerName = String(stageName || 'RIA').trim();
      roster.push({ name: playerName, role: positionLabel || '主唱', isPlayer: true });
      const remainingNames = names.filter((n) => n.toLowerCase() !== playerName.toLowerCase());
      const others = roles.filter((r) => r !== positionLabel).slice(0, 3);
      while (others.length < 3) others.push(['队长', '主舞', '门面'][others.length]);
      others.slice(0, 3).forEach((role, i) => roster.push({ name: remainingNames[i] || ('MEMBER ' + (i + 1)), role, isPlayer: false }));
    } else {
      const useRoles = roles.slice(0, 4);
      useRoles.forEach((role, i) => roster.push({ name: names[i] || ('MEMBER ' + (i + 1)), role, isPlayer: false }));
    }
    return roster;
  }
  function introEvent(mode) {
    if (mode === 'ceo') {
      return {
        id: 'ceoIntro', title: '你签下了四个练习生',
        text: '公司账上只剩一笔启动资金。练习室、合约、镜头，都在等你的第一步。',
        choices: [
          { label: '先做一场公开月末评价', fx: { buzz: 6, fandom: 2, cash: -3 }, result: '四个人的名字第一次被写进训练日志。' },
          { label: '先把概念写清楚', fx: { critical: 6, production: 3, buzz: 2 }, result: '你没有急着发照片，先写下一句话：我们只做能被记住的舞台。' }
        ]
      };
    }
    return {
      id: 'idolIntro', title: '你站在月末评价的镜子前',
      text: '公司给了你一次机会，也给了你一个会被比较的位置。',
      choices: [
        { label: '先保住主唱位', fx: { vocal: 6, mind: -2 }, result: '你把最难的那一段唱完。没有人鼓掌，但老师把名字记了下来。' },
        { label: '抢下中心', fx: { dance: 4, visual: 4, mind: -2 }, result: '你站到了队形的正中间。镜头切过来时，你故意没有躲。' }
      ]
    };
  }
  function drawEvent(game, pool, bagKey) {
    if (!game[bagKey] || !game[bagKey].length) {
      const ids = shuffle(pool.map((e) => e.id));
      if (ids.length > 1 && ids[ids.length - 1] === game.lastEventId) {
        [ids[0], ids[ids.length - 1]] = [ids[ids.length - 1], ids[0]];
      }
      game[bagKey] = ids;
    }
    const id = game[bagKey].pop();
    game.lastEventId = id;
    return pool.find((e) => e.id === id) || pool[0];
  }
  function pickActions(game) {
    const cfg = G[game.mode];
    const pool = game.phase === 'pre' ? cfg.preActions : cfg.actions;
    return shuffle(pool).slice(0, 3);
  }
  function clampStats(game) {
    Object.keys(game.stats).forEach((k) => {
      if (k === 'cash') { game.stats.cash = clamp(game.stats.cash, -999, 999); return; }
      game.stats[k] = clamp(game.stats[k], 0, 100);
    });
  }
  function applyFx(game, fx) {
    const before = Object.assign({}, game.stats);
    Object.keys(fx || {}).forEach((k) => {
      if (k in game.stats) game.stats[k] = (game.stats[k] || 0) + Number(fx[k]);
    });
    clampStats(game);
    const delta = {};
    Object.keys(game.stats).forEach((k) => {
      const d = game.stats[k] - (before[k] || 0);
      if (d !== 0) delta[k] = d;
    });
    return delta;
  }
  function scoreFor(game) {
    const s = game.stats;
    if (game.mode === 'ceo') {
      return clamp(Math.round(6 + s.buzz * 0.25 + s.fandom * 0.35 + s.critical * 0.25 + s.production * 0.10 + s.trust * 0.05), 0, 100);
    }
    const talent = (s.vocal + s.dance + s.rap + s.visual) / 4;
    return clamp(Math.round(5 + talent * 0.35 + s.popularity * 0.35 + s.variety * 0.15 + s.reputation * 0.15 + (game.setup.companyPower || 0) * 0.6), 0, 100);
  }
  function simulateChart(game) {
    if (!game.debuted) { game.chart = null; return null; }
    const rows = game.rivals.map((r) => {
      const score = clamp(Math.round(r.base + rand(-5, 5)), 0, 100);
      return Object.assign({}, r, { score, isPlayer: false });
    });
    const playerScore = scoreFor(game);
    rows.push({
      id: 'player', name: groupName(game), company: companyName(game),
      photo: '', tier: 'YOU', score: playerScore, isPlayer: true
    });
    rows.sort((a, b) => b.score - a.score);
    rows.forEach((r, i) => { r.rank = i + 1; });
    const rank = rows.find((r) => r.isPlayer).rank;
    let income = 0;
    const chartFx = {};
    if (game.mode === 'ceo') {
      income = Math.max(0, Math.round(14 + game.stats.fandom * 0.25 + (6 - rank) * 2 + game.stats.buzz * 0.05));
      game.stats.cash = clamp(game.stats.cash + income, -999, 999);
      if (income) chartFx.cash = income;
    } else {
      if (rank === 1) {
        game.stats.popularity = clamp(game.stats.popularity + 2, 0, 100);
        game.stats.reputation = clamp(game.stats.reputation + 2, 0, 100);
        chartFx.popularity = 2; chartFx.reputation = 2;
      } else if (rank <= 3) {
        game.stats.popularity = clamp(game.stats.popularity + 1, 0, 100);
        chartFx.popularity = 1;
      } else if (rank >= 5) {
        game.stats.popularity = clamp(game.stats.popularity - 1, 0, 100);
        chartFx.popularity = -1;
      }
    }
    game.income = income;
    game.chart = { rows, rank, score: playerScore, income, chartFx, turn: game.turn };
    return game.chart;
  }
  function startTurn(game) {
    game.step = 'event';
    game.eventResult = '';
    game.eventFx = null;
    game.eventChoice = '';
    game.actionResult = '';
    game.actionFx = null;
    game.actionLabel = '';
    game.income = 0;
    game.justDebuted = false;

    game.phase = game.turn >= 3 ? 'post' : 'pre';
    if (game.turn === 3 && !game.debuted) {
      game.debuted = true;
      game.justDebuted = true;
      const boost = game.mode === 'ceo' ? { buzz: 7, fandom: 4 } : { popularity: 5, mind: -2, reputation: 2 };
      applyFx(game, boost);
      game.log.push({
        turn: game.turn, label: 'DEBUT',
        text: game.mode === 'ceo'
          ? '『' + groupName(game) + '』正式出道。灯亮起来，练习室里的日子结束了。'
          : '你以「' + (game.setup.stageName || 'RIA') + '」的名字正式出道。'
      });
    }

    let event;
    if (game.turn === 1) {
      event = introEvent(game.mode);
    } else if (game.turn === 3) {
      event = G[game.mode].debutEvent;
    } else {
      const cfg = G[game.mode];
      const isPre = game.turn === 2;
      event = drawEvent(game, isPre ? cfg.preEvents : cfg.events, isPre ? 'preBag' : 'postBag');
    }
    game.event = event;
    game.actions = pickActions(game);
  }
  function newGameFromDraft() {
    ensureDraft();
    const d = setupDraft;
    const mode = d.mode;
    if (mode !== 'ceo' && mode !== 'idol') return;
    const cfg = G[mode];
    const era = Number(d.era) || 3;
    const groupType = mode === 'ceo' ? (d.groupType || '女团') : (d.gender === '男' ? '男团' : '女团');
    const group = String(d.groupName || '').trim() || 'LUNARIS';
    const groupKey = groupType === '男团' ? 'boy' : 'girl';
    const stats = clone(cfg.start);
    const game = {
      version: 3, mode, stats: stats, turn: 1, maxTurns: G.maxTurns || 12, step: 'event', phase: 'pre',
      debuted: false, justDebuted: false, event: null, actions: [], eventResult: '', actionResult: '',
      eventFx: null, actionFx: null, eventChoice: '', actionLabel: '', chart: null, income: 0,
      log: [], flags: {}, roster: [], rivals: [], preBag: [], postBag: [], lastEventId: null, ending: null,
      setup: {
        era, groupName: group, groupType, group,
        companyName: '', stageName: '', labelDna: d.labelDna, position: d.position,
        positionLabel: '', companyTier: d.companyTier, companyTierLabel: '', companyPower: 0
      }
    };
    if (mode === 'ceo') {
      game.setup.companyName = String(d.companyName || '').trim() || 'NOVA LAB';
      const dna = (G.setup.labelDna || []).find((x) => x.id === d.labelDna);
      if (dna) {
        applyFx(game, dna.fx);
        game.setup.labelDnaLabel = dna.label;
      }
      game.roster = buildRoster('ceo', groupType, '', '');
      game.log.push({ turn: 0, label: 'START', text: '你签下了一间只属于你的厂牌：' + game.setup.companyName + '。' });
    } else {
      const tier = (G.setup.companyTiers || []).find((x) => x.id === d.companyTier) || G.setup.companyTiers[0];
      const pos = (G.setup.positions || []).find((x) => x.id === d.position) || G.setup.positions[0];
      game.setup.companyTierLabel = tier ? tier.label : '中型';
      game.setup.companyPower = tier ? tier.power : 10;
      game.setup.positionLabel = pos ? pos.label : '主唱';
      game.setup.companyName = (tier ? tier.label : '中型') + '公司';
      game.setup.stageName = String(d.stageName || '').trim() || 'RIA';
      if (pos) applyFx(game, pos.fx);
      if (tier) applyFx(game, { popularity: tier.popularity, mind: tier.mind });
      game.roster = buildRoster('idol', groupType, game.setup.stageName, game.setup.positionLabel);
      game.log.push({ turn: 0, label: 'START', text: '你成为「' + game.setup.stageName + '」，进入' + game.setup.companyName + '的练习生名单。' });
    }
    clampStats(game);
    game.rivals = pickRivals(era);
    // ensure intro event and action picks exist
    startTurn(game);
    currentGame = game;
    saveGame();
    renderCareer();
  }

  /* ---------- endings ---------- */
  function endingFor(game, reason) {
    const score = scoreFor(game);
    const rank = game.chart ? game.chart.rank : null;
    const s = game.stats;
    if (game.mode === 'ceo') {
      if (reason === 'bankrupt') {
        return { code: 'BANKRUPT', kicker: 'ENDING / LABEL CEO', title: '资金链断裂', text: '你没能撑到下一张专辑。练习室的钥匙被收走，公司的名字被写进收购清单。', grade: 'D', score };
      }
      if (reason === 'control') {
        return { code: 'CONTROLLED', kicker: 'ENDING / LABEL CEO', title: '失去方向盘', text: '董事会不再等你解释。公司还在，但你已经无法决定下一首歌。', grade: 'C', score };
      }
      if (score >= 85) {
        return { code: 'S-LABEL', kicker: 'ENDING / LABEL CEO', title: 'S-TIER LABEL', text: '你的团体成了同代中心，记者会在门口等每一次回归。你不仅做红了团，也做出了一个能持续造团的系统。', grade: 'S', score };
      }
      if (s.critical >= 68 && s.fandom < 68) {
        return { code: 'CULT', kicker: 'ENDING / LABEL CEO', title: 'CULT LABEL', text: '你的团没有最大声，却被记得最久。很多年后，新的制作人还在翻你们当年那张没人看懂的企划书。', grade: 'A', score };
      }
      if (s.buzz >= 78 && s.critical < 52) {
        return { code: 'HYPE', kicker: 'ENDING / LABEL CEO', title: 'HYPE MACHINE', text: '你掌控了流量，却还没留下能被反复播放的作品。下一个爆款随时会来，也可能不再来。', grade: 'B', score };
      }
      if (s.trust >= 70 && s.cash >= 160) {
        return { code: 'SLOW', kicker: 'ENDING / LABEL CEO', title: 'SLOW & STEADY', text: '你没有一夜登顶，但公司账上有钱、练习室还有人、团队还愿意留下。能活得久，本身就是一种赢。', grade: 'B', score };
      }
      return { code: 'SURVIVOR', kicker: 'ENDING / LABEL CEO', title: 'STILL ON THE BOARD', text: '你没有成为 S 级厂牌，但也没有被牌桌请出去。只要还在，下一次回归就还有机会。', grade: 'C', score };
    }
    if (reason === 'burnout') {
      return { code: 'BURNOUT', kicker: 'ENDING / IDOL LIFE', title: 'BURNOUT', text: '你停下了。舞台灯光还在，但你已经很久没有问过自己想不想上去。离开不是失败，只是身体先替你按了暂停。', grade: 'D', score };
    }
    if (score >= 85) {
      return { code: 'GLOBAL-ICON', kicker: 'ENDING / IDOL LIFE', title: 'GLOBAL ICON', text: '你的名字出现在世界各地的榜单、时装周和安可现场。你从那个会被比较的位置，走到了定义标准的位置。', grade: 'S', score };
    }
    if (game.flags.publicDating) {
      return { code: 'LOVE-STAGE', kicker: 'ENDING / IDOL LIFE', title: 'LOVE & STAGE', text: '你公开了恋爱，也保住了舞台。粉丝没有全部留下，但留下的人第一次把你当成一个可以拥有生活的人。', grade: 'A', score };
    }
    if (s.variety >= 72) {
      return { code: 'VARIETY', kicker: 'ENDING / IDOL LIFE', title: 'VARIETY STAR', text: '人们开始因为你说了什么而笑，而不只是因为你唱了什么。舞台变大了，也变得更像一间可以随时开灯的客厅。', grade: 'A', score };
    }
    if (game.flags.leftCompany) {
      return { code: 'FREE-AGENT', kicker: 'ENDING / IDOL LIFE', title: 'THE FREE AGENT', text: '你离开了原有公司，带着自己的名字重新开始。前路不确定，但这一次合约是你自己谈的。', grade: 'B', score };
    }
    if (s.reputation >= 68) {
      return { code: 'ARTIST', kicker: 'ENDING / IDOL LIFE', title: 'RESPECTED ARTIST', text: '你可能不是最热的那一个，但提起现场、创作和职业态度时，人们会先想到你的名字。', grade: 'A', score };
    }
    return { code: 'SURVIVOR', kicker: 'ENDING / IDOL LIFE', title: 'STAGE SURVIVOR', text: '你还在舞台上。没有成为传奇，但每一次灯亮之前，你都知道自己为什么站在这里。', grade: 'C', score };
  }
  function finishGame(game, reason) {
    game.ending = endingFor(game, reason);
    game.step = 'ended';
    saveGame();
  }

  /* ---------- game interaction ---------- */
  function chooseEvent(game, index) {
    const choice = game.event && game.event.choices && game.event.choices[index];
    if (!choice) return;
    const delta = applyFx(game, choice.fx);
    game.eventFx = delta;
    game.eventResult = fill(choice.result, game);
    game.eventChoice = choice.label;
    if (game.event.id === 'idolDating' && choice.label === '公开') game.flags.publicDating = true;
    if (game.event.id === 'idolContract' && choice.label === '寻找新公司') game.flags.leftCompany = true;
    if (game.event.id === 'ceoAcquire' && choice.label === '接受') game.flags.acquired = true;
    if (game.event.id === 'ceoDating' && choice.label === '公开') game.flags.groupDating = true;
    game.log.push({ turn: game.turn, label: 'EVENT', text: fill(game.event.title, game) + ' → ' + choice.label });
    game.step = 'action';
    saveGame();
    renderCareer();
  }
  function chooseAction(game, actionId) {
    const action = (game.actions || []).find((a) => a.id === actionId);
    if (!action) return;
    const delta = applyFx(game, action.fx);
    game.actionFx = delta;
    game.actionLabel = action.label;
    game.actionResult = game.mode === 'ceo'
      ? '「' + action.label + '」已经执行。资金、舆论和练习室都留下了痕迹。'
      : '「' + action.label + '」结束。镜子里的你，比上一季更清楚自己要往哪里走。';
    if (game.debuted) simulateChart(game);
    game.log.push({ turn: game.turn, label: 'ACTION', text: action.label + (game.chart ? ' · 同代第 ' + game.chart.rank + ' 位' : '') });

    if (game.mode === 'ceo' && game.stats.cash < 0) { finishGame(game, 'bankrupt'); renderCareer(); return; }
    if (game.mode === 'ceo' && game.stats.trust <= 0) { finishGame(game, 'control'); renderCareer(); return; }
    if (game.mode === 'idol' && game.stats.mind <= 0) { finishGame(game, 'burnout'); renderCareer(); return; }

    game.step = 'summary';
    saveGame();
    renderCareer();
  }
  function nextTurn(game) {
    if (game.turn >= game.maxTurns) {
      finishGame(game, 'final');
      renderCareer();
      return;
    }
    game.turn += 1;
    startTurn(game);
    saveGame();
    renderCareer();
  }
  function startOver(keepMode) {
    const mode = keepMode || (currentGame && currentGame.mode) || null;
    currentGame = null;
    clearSave();
    setupDraft = baseDraft();
    setupDraft.mode = mode;
    pendingMode = null;
    renderCareer();
  }

  /* ---------- game UI ---------- */
  function chartRows(game) {
    const rows = game.chart && game.chart.rows ? game.chart.rows : game.rivals.map((r, i) => ({
      id: r.id, name: r.name, company: r.company, photo: r.photo, tier: r.tier, score: r.base, isPlayer: false
    }));
    if (!game.chart) rows.sort((a, b) => b.score - a.score);
    return rows;
  }
  function chartHTML(game) {
    const rows = chartRows(game);
    const linked = game.chart && game.chart.rows;
    const hasPlayer = linked && rows.some((r) => r.isPlayer);
    const rank = linked ? game.chart.rank : null;
    return '<div class="chart-head"><div><span class="side-kicker">THE CHART</span><b>' + (linked ? '同代竞争' : '出道预览') + '</b></div><span class="chart-season">' + (linked ? 'S' + pad2(game.chart.turn) : 'PRE') + '</span></div>' +
      '<div class="chart-list">' + rows.map((r, idx) => {
        const rankNo = r.rank || (idx + 1);
        const photo = r.photo ? '<img src="' + esc(r.photo) + '" alt="" loading="lazy">' : '';
        return '<div class="chart-row' + (r.isPlayer ? ' is-player' : '') + (rankNo === 1 ? ' is-first' : '') + '">' +
          '<span class="chart-rank">' + pad2(rankNo) + '</span>' +
          (photo || '<span class="chart-avatar">' + esc(initials(r.name)) + '</span>') +
          '<div class="chart-name"><b>' + esc(r.name) + '</b><span>' + esc(r.company || '') + '</span></div>' +
          '<strong class="chart-score">' + esc(r.score) + '</strong>' +
        '</div>';
      }).join('') + '</div>' +
      (!hasPlayer ? '<div class="chart-player-pending"><span>' + esc(groupName(game)) + '</span><em>' + (game.debuted ? '本季榜单未结算' : '尚未出道') + '</em></div>' : '') +
      '<p class="chart-note">' + (linked ? '你的本赛季排名：第 ' + rank + ' 位。' : '与同代顶流同榜，出道后正式计分。') + '</p>';
  }
  function logHTML(game) {
    const items = (game.log || []).slice(-6).reverse();
    return '<div class="log-head"><span class="side-kicker">THE LOG</span><b>最近发生</b></div>' +
      '<div class="log-list">' + (items.length ? items.map((it) => '<div class="log-item"><span>' + esc(it.label) + '</span><p>' + esc(it.text) + '</p></div>').join('') : '<p class="log-empty">故事还没开始。</p>') + '</div>';
  }
  function hudHTML(game) {
    const s = game.stats;
    const isCeo = game.mode === 'ceo';
    const era = genById(game.setup.era);
    const setupTxt = isCeo ? (game.setup.labelDnaLabel || '') : (game.setup.positionLabel || '');
    const objective = isCeo ? '把厂牌带进同代前 3' : '成为同代顶流';
    const roster = (game.roster || []).map((m) => '<span class="roster-chip' + (m.isPlayer ? ' is-player' : '') + '"><i>' + esc(initials(m.name)) + '</i><b>' + esc(m.name) + '</b><small>' + esc(m.role) + '</small></span>').join('');
    const statRows = isCeo
      ? barHTML('cash', s.cash, 300, '资金') + barHTML('buzz', s.buzz, 100) + barHTML('fandom', s.fandom, 100) + barHTML('critical', s.critical, 100) + barHTML('production', s.production, 100) + barHTML('trust', s.trust, 100)
      : barHTML('vocal', s.vocal, 100) + barHTML('dance', s.dance, 100) + barHTML('rap', s.rap, 100) + barHTML('visual', s.visual, 100) + barHTML('variety', s.variety, 100) + barHTML('mind', s.mind, 100) + barHTML('popularity', s.popularity, 100) + barHTML('reputation', s.reputation, 100);
    return '<aside class="career-hud">' +
      '<div class="hud-id-card">' +
        '<span class="hud-avatar" style="--c:' + esc(era ? era.accent : '#ff2e8b') + '">' + esc(initials(isCeo ? companyName(game) : game.setup.stageName)) + '</span>' +
        '<div class="hud-id-copy"><span class="side-kicker">' + modeName(game) + '</span><strong>' + esc(isCeo ? companyName(game) : game.setup.stageName) + '</strong><small>' + esc(groupName(game)) + ' · ' + esc(game.setup.groupType) + ' · ' + esc(era ? era.name : '') + '</small></div>' +
      '</div>' +
      '<div class="hud-tags"><span>' + esc(setupTxt) + '</span>' + (isCeo ? '' : '<span>资源 ' + esc(game.setup.companyPower) + '</span>') + '<span>' + esc(isCeo ? 'LABEL' : 'IDOL') + '</span></div>' +
      '<div class="hud-objective"><span class="side-kicker">OBJECTIVE</span><p>' + esc(objective) + '</p></div>' +
      '<div class="hud-stats"><div class="hud-section-title">STATS</div>' + statRows + '</div>' +
      '<div class="hud-roster"><div class="hud-section-title">ROSTER</div><div class="roster-list">' + roster + '</div></div>' +
    '</aside>';
  }
  function eventHTML(game) {
    const ev = game.event;
    if (!ev) return '<div class="career-step-empty">这一季还没有事件。</div>';
    const seal = /debut|intro/i.test(ev.id) ? (ev.id.indexOf('debut') >= 0 ? 'DEBUT' : 'OPEN') : 'INCIDENT';
    return '<div class="step-kicker-row"><span class="step-kicker">EVENT</span><span class="step-progress">' + pad2(game.turn) + ' / ' + pad2(game.maxTurns) + '</span></div>' +
      '<div class="event-card">' +
        '<span class="event-seal">' + seal + '</span>' +
        '<h2>' + esc(fill(ev.title, game)) + '</h2>' +
        '<p class="event-text">' + esc(fill(ev.text, game)) + '</p>' +
        '<div class="event-choices">' + ev.choices.map((c, i) =>
          '<button type="button" class="event-choice" data-career-choice="' + i + '">' +
            '<span class="choice-index">' + pad2(i + 1) + '</span>' +
            '<span class="choice-copy"><b>' + esc(c.label) + '</b>' + fxHTML(c.fx) + '</span>' +
            '<i>→</i>' +
          '</button>'
        ).join('') + '</div>' +
      '</div>';
  }
  function actionStepHTML(game) {
    const actionHead = game.mode === 'ceo' ? '这一季，把厂牌往哪里推？' : '这一季，把时间交给什么？';
    return '<div class="step-result">' +
        '<span class="step-kicker">' + esc(game.event ? fill(game.event.title, game) : 'EVENT') + '</span>' +
        '<p>' + esc(game.eventResult) + '</p>' + fxHTML(game.eventFx) +
      '</div>' +
      '<div class="step-kicker-row action-kicker"><span class="step-kicker">YOUR MOVE</span><span class="step-progress">' + pad2(game.turn) + ' / ' + pad2(game.maxTurns) + '</span></div>' +
      '<h2 class="action-title">' + actionHead + '</h2>' +
      '<div class="action-grid">' + (game.actions || []).map((a) => {
        const cashCost = a.fx && a.fx.cash ? -a.fx.cash : 0;
        const risky = game.mode === 'ceo' && cashCost > game.stats.cash;
        return '<button type="button" class="action-card' + (risky ? ' is-risky' : '') + '" data-career-action="' + esc(a.id) + '">' +
          '<span class="ac-tag">' + esc(a.tag) + '</span>' +
          '<strong>' + esc(a.label) + '</strong>' +
          '<p>' + esc(a.desc) + '</p>' +
          fxHTML(a.fx) +
          '<span class="ac-go">' + (risky ? '资金不足 · 仍要执行' : '执行') + ' <i>→</i></span>' +
        '</button>';
      }).join('') + '</div>';
  }
  function summaryHTML(game) {
    const chart = game.chart;
    const finalTurn = game.turn >= game.maxTurns;
    return '<div class="season-summary">' +
      '<div class="step-kicker-row"><span class="step-kicker">SEASON ' + pad2(game.turn) + ' COMPLETE</span>' + (game.justDebuted ? '<span class="debut-badge">DEBUT</span>' : '') + '</div>' +
      '<div class="summary-action"><span>' + esc(game.actionLabel) + '</span><p>' + esc(game.actionResult) + '</p>' + fxHTML(game.actionFx) + '</div>' +
      (chart
        ? '<div class="summary-chart"><div class="summary-rank"><span>CHART</span><b>#' + chart.rank + '</b><em>同代第 ' + chart.rank + ' 位</em></div><div class="summary-chart-meta">' + fxHTML(chart.chartFx) + '</div></div>'
        : '') +
      '<div class="summary-note">' + (finalTurn ? '第 12 季结束。这条人生线已经写完，看看你的结局。' : game.mode === 'ceo' ? '资金、口碑与粉丝，会带进下一季。' : '镜头不会等你准备好。下一季照常开始。') + '</div>' +
      '<button type="button" class="career-next" data-career-next>' + (finalTurn ? '查看最终结局' : '进入下一季') + ' <span>→</span></button>' +
    '</div>';
  }
  function gameHTML(game) {
    const mode = modeName(game);
    const season = pad2(game.turn);
    const dots = Array.from({ length: game.maxTurns }, (_, i) => '<i class="' + (i + 1 < game.turn ? 'is-done' : i + 1 === game.turn ? 'is-now' : '') + '"></i>').join('');
    let stage;
    if (game.step === 'event') stage = eventHTML(game);
    else if (game.step === 'action') stage = actionStepHTML(game);
    else if (game.step === 'summary') stage = summaryHTML(game);
    else stage = '';
    return '<div class="career-game">' +
      '<header class="cg-head">' +
        '<button type="button" class="cg-back" data-career-exit>← 返回档案</button>' +
        '<div class="cg-title"><span class="cg-mode">' + mode + '</span><strong>' + esc(companyName(game)) + '</strong><small>' + esc(groupName(game)) + ' · ' + esc(genById(game.setup.era) ? genById(game.setup.era).name : '') + '</small></div>' +
        '<div class="cg-season"><span>SEASON</span><b>' + season + '</b><i>/ ' + pad2(game.maxTurns) + '</i><div class="cg-dots">' + dots + '</div></div>' +
        '<button type="button" class="cg-new" data-career-new>新游戏</button>' +
      '</header>' +
      '<div class="cg-grid">' +
        hudHTML(game) +
        '<main class="cg-stage">' + stage + '</main>' +
        '<aside class="career-side"><section class="side-panel chart-panel">' + chartHTML(game) + '</section><section class="side-panel log-panel">' + logHTML(game) + '</section></aside>' +
      '</div>' +
    '</div>';
  }
  function endingHTML(game) {
    const e = game.ending || endingFor(game, 'final');
    const s = game.stats;
    const isCeo = game.mode === 'ceo';
    const statRows = isCeo
      ? [barHTML('cash', s.cash, 300, '资金'), barHTML('buzz', s.buzz, 100), barHTML('fandom', s.fandom, 100), barHTML('critical', s.critical, 100), barHTML('production', s.production, 100), barHTML('trust', s.trust, 100)].join('')
      : [barHTML('vocal', s.vocal, 100), barHTML('dance', s.dance, 100), barHTML('rap', s.rap, 100), barHTML('visual', s.visual, 100), barHTML('variety', s.variety, 100), barHTML('mind', s.mind, 100), barHTML('popularity', s.popularity, 100), barHTML('reputation', s.reputation, 100)].join('');
    return '<div class="career-ending">' +
      '<div class="ending-top"><button type="button" class="cg-back" data-career-exit>← 返回档案</button><button type="button" class="cg-new" data-career-new>新游戏</button></div>' +
      '<div class="ending-hero">' +
        '<span class="ending-kicker">' + esc(e.kicker) + '</span>' +
        '<h1>' + esc(e.title) + '</h1>' +
        '<p>' + esc(e.text) + '</p>' +
        '<div class="ending-score"><span>FINAL SCORE</span><b>' + esc(e.score) + '</b><i>GRADE ' + esc(e.grade) + '</i></div>' +
      '</div>' +
      '<div class="ending-grid">' +
        '<section class="ending-stats"><div class="side-kicker">FINAL STATS</div>' + '<div class="hud-stats">' + statRows + '</div></section>' +
        '<section class="ending-roster"><div class="side-kicker">THE PEOPLE</div><div class="ending-name"><span>' + esc(isCeo ? companyName(game) : game.setup.stageName) + '</span><b>' + esc(groupName(game)) + '</b></div><div class="roster-list">' + (game.roster || []).map((m) => '<span class="roster-chip' + (m.isPlayer ? ' is-player' : '') + '"><i>' + esc(initials(m.name)) + '</i><b>' + esc(m.name) + '</b><small>' + esc(m.role) + '</small></span>').join('') + '</div></section>' +
      '</div>' +
      '<div class="ending-actions"><button type="button" class="career-next" data-career-again>再来一局 <span>→</span></button><button type="button" class="ending-archive" data-career-exit>回档案</button></div>' +
    '</div>';
  }
  function renderCareer() {
    const host = $('#career-mount');
    if (!host) return;
    if (currentGame) {
      pendingMode = null;
      if (currentGame.step === 'ended') host.innerHTML = endingHTML(currentGame);
      else host.innerHTML = gameHTML(currentGame);
    } else {
      renderSetup();
    }
  }

  /* ---------- era event dossiers ---------- */
  function renderGenerationEvents(gen) {
    const host = $('#generation-events');
    if (!host) return;
    let g = gen;
    if (!g || typeof g !== 'object') {
      const id = Number(gen);
      g = genById(id);
    }
    if (!g) {
      const active = $('#era-tabs .era-tab.is-active');
      const id = active && active.dataset ? Number(active.dataset.eraGen) : 3;
      g = genById(id) || (K.generations || [])[0];
    }
    const events = (K.generationEvents && K.generationEvents[g.id]) || [];
    const era = g.years ? g.years : '';
    host.innerHTML = '<div class="era-event-head"><div><span class="v-kicker">ERA MOVES · ' + esc(era) + '</span><h2>' + esc(g.name || ('第' + g.id + '代')) + '的 ' + events.length + ' 个转折</h2></div><span class="era-event-hint">横向滑动 / 点开事件卡 →</span></div>' +
      '<div class="era-event-rail" role="list">' + events.map((ev, i) =>
        '<article class="era-event-card" role="listitem" style="--c:' + esc(g.accent || '#ff2e8b') + '">' +
          '<div class="ee-top"><span class="ee-year">' + esc(ev.y) + '</span><span class="ee-tag">' + esc(ev.tag) + '</span></div>' +
          '<strong>' + esc(ev.title) + '</strong>' +
          '<p>' + esc(ev.text) + '</p>' +
          '<span class="ee-index">' + pad2(i + 1) + ' / ' + pad2(events.length) + '</span>' +
        '</article>'
      ).join('') + '</div>';
  }

  /* ---------- visual motion ---------- */
  function animateHeroStats() {
    const el = $('#hero-stat-inline');
    if (!el) return;
    if (document.hidden) return;
    if (el.dataset.v3Anim) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const final = el.textContent.trim();
    if (!/\d/.test(final)) return;
    if (el.dataset.v3Anim === final) return;
    el.dataset.v3Anim = final;
    const matches = final.match(/\d+/g);
    if (!matches) return;
    const values = matches.map(Number);
    const numeric = final.split(/(\d+)/).filter(Boolean);
    let start = null;
    const dur = 1100;
    const finalize = () => { el.textContent = final; };
    window.setTimeout(finalize, dur + 250);
    function frame(ts) {
      if (!start) start = ts;
      const p = Math.min(1, (ts - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      let valueIdx = 0;
      el.textContent = numeric.map((part) => {
        if (/^\d+$/.test(part)) {
          const target = values[valueIdx++];
          return String(Math.round(target * eased));
        }
        return part;
      }).join('');
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  function initVisual() {
    if (visualReady) return;
    visualReady = true;
    if (!document.getElementById('v3-progress')) {
      const bar = document.createElement('div');
      bar.id = 'v3-progress';
      bar.setAttribute('aria-hidden', 'true');
      bar.innerHTML = '<i></i>';
      document.body.appendChild(bar);
    }
    const update = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? clamp(h.scrollTop / max, 0, 1) : 0;
      document.documentElement.style.setProperty('--v3-scroll', p.toFixed(4));
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: 0.08 }) : null;
    const observe = () => {
      $$('.v3-reveal').forEach((el) => {
        if (el.classList.contains('is-in')) return;
        if (io) io.observe(el); else el.classList.add('is-in');
      });
    };
    observe();
    const mo = new MutationObserver(observe);
    mo.observe(document.body, { childList: true, subtree: true });
  }
  function setupHomeQuick() {
    document.addEventListener('click', (e) => {
      const q = e.target instanceof Element ? e.target.closest('[data-career-quick]') : null;
      if (q) pendingMode = q.getAttribute('data-career-quick') || null;
    }, true);
  }
  function onView(detail) {
    const view = detail && detail.view ? detail.view : (document.body.dataset.view || 'home');
    document.body.classList.toggle('v3-career-on', view === 'career');
    document.documentElement.classList.toggle('v3-career-html', view === 'career');
    if (view === 'career') {
      renderCareer();
    }
    if (view === 'home') {
      window.setTimeout(() => {
        const heroImg = $('#spotlight-cover img');
        if (heroImg) heroImg.loading = 'eager';
        animateHeroStats();
      }, 60);
    }
    if (view === 'generations') {
      window.setTimeout(() => {
        const active = $('#era-tabs .era-tab.is-active');
        if (active) renderGenerationEvents(active.dataset.eraGen || active.getAttribute('data-era-gen'));
      }, 80);
    }
  }
  function bindCareer() {
    document.addEventListener('click', (e) => {
      const t = e.target instanceof Element ? e.target : null;
      if (!t || !$('#career-mount')) return;
      const inCareer = t.closest('#career-mount');
      if (!inCareer) return;
      const modeBtn = t.closest('[data-career-mode]');
      if (modeBtn) {
        e.preventDefault();
        ensureDraft();
        setupDraft.mode = modeBtn.getAttribute('data-career-mode');
        renderSetup();
        return;
      }
      const opt = t.closest('[data-career-option]');
      if (opt) {
        e.preventDefault();
        ensureDraft();
        setupDraft[opt.getAttribute('data-career-option')] = opt.getAttribute('data-value');
        const y = window.scrollY;
        renderSetup();
        window.scrollTo(0, y);
        return;
      }
      const launch = t.closest('[data-career-launch]');
      if (launch) {
        e.preventDefault();
        newGameFromDraft();
        return;
      }
      const choice = t.closest('[data-career-choice]');
      if (choice) {
        e.preventDefault();
        if (currentGame && currentGame.step === 'event') chooseEvent(currentGame, Number(choice.getAttribute('data-career-choice')));
        return;
      }
      const action = t.closest('[data-career-action]');
      if (action) {
        e.preventDefault();
        if (currentGame && currentGame.step === 'action') chooseAction(currentGame, action.getAttribute('data-career-action'));
        return;
      }
      const next = t.closest('[data-career-next]');
      if (next) {
        e.preventDefault();
        if (currentGame && currentGame.step === 'summary') nextTurn(currentGame);
        return;
      }
      if (t.closest('[data-career-new]')) {
        e.preventDefault();
        if (currentGame && !window.confirm('当前人生会被新存档覆盖。确定重新开始？')) return;
        startOver(currentGame ? currentGame.mode : null);
        return;
      }
      if (t.closest('[data-career-again]')) {
        e.preventDefault();
        startOver(currentGame ? currentGame.mode : null);
        return;
      }
      if (t.closest('[data-career-exit]')) {
        e.preventDefault();
        window.location.hash = '#/home';
      }
    }, false);
    document.addEventListener('click', (e) => {
      if (e.target instanceof Element && e.target.closest('#open-about')) window.setTimeout(patchAboutCopy, 20);
    }, false);
    document.addEventListener('input', (e) => {
      const el = e.target instanceof Element ? e.target.closest('[data-career-input]') : null;
      if (!el) return;
      ensureDraft();
      const key = el.getAttribute('data-career-input');
      if (key) setupDraft[key] = el.value;
    }, false);
  }

  function patchAboutCopy() {
    const body = $('#about-body');
    const title = $('.modal-head h3');
    if (title && /2\.0/.test(title.textContent)) title.textContent = title.textContent.replace(/2\.0/g, '3.0');
    if (body && !body.dataset.v3) {
      body.dataset.v3 = '1';
      body.innerHTML = body.innerHTML.replace(/K\/ARCHIVE 2\.0/g, 'K/ARCHIVE 3.0') +
        '<h4>3.0 新增</h4><ul><li>IDOL, INC. 人生模拟：开公司 / 当爱豆两条 12 季路线。</li><li>每个世代新增 8—9 个 Era Moves 事件段。</li><li>公司墙改为旗下团体拼贴 + 品牌标识。</li></ul>';
    }
  }

  /* ---------- boot ---------- */
  function boot() {
    setupHomeQuick();
    bindCareer();
    try {
      const qMode = new URLSearchParams(window.location.search).get('mode');
      if ((qMode === 'ceo' || qMode === 'idol') && !currentGame) {
        setupDraft.mode = qMode;
        pendingMode = null;
      }
    } catch (e) { /* URLSearchParams unavailable */ }
    const initial = document.body.dataset.view || 'home';
    document.documentElement.classList.toggle('v3-career-html', initial === 'career');
    if (initial === 'career') renderCareer();
    if (initial === 'home') window.setTimeout(animateHeroStats, 60);
    if (initial === 'generations') {
      const gen = (K.generations || [])[0];
      renderGenerationEvents(gen || 3);
    }
  }
  window.addEventListener('kpop:view', (e) => onView(e.detail || {}));
  window.addEventListener('kpop:generation', (e) => {
    const gen = e.detail && e.detail.gen ? e.detail.gen : null;
    renderGenerationEvents(gen || 3);
  });
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { boot(); initVisual(); });
  } else {
    boot();
    initVisual();
  }
})();
