/* ==========================================================================
   K/ARCHIVE 2.0 — 非破坏性数据与肖像修正层
   仅由 v2.html 加载；不修改任何旧版 data-*.js 或 assets/photos 文件。
   ========================================================================== */
(function () {
  'use strict';
  const K = window.KPOP;
  if (!K) return;

  /* ---------- 1. 修正已知事实错误与站内矛盾 ---------- */
  const groupById = new Map((K.groups || []).map((g) => [g.id, g]));
  const companyById = new Map((K.companies || []).map((c) => [c.id, c]));
  const externalById = new Map((K.external || []).map((e) => [e.id, e]));

  // Shinhwa 出道日期 & Shinhwa Company 成立年份
  const shinhwa = groupById.get('shinhwa');
  if (shinhwa) shinhwa.debut = '1998.03.24';
  const shinhwaco = externalById.get('shinhwaco');
  if (shinhwaco) {
    shinhwaco.years = '2011—';
    shinhwaco.note = '神话 2003 年集体离开 SM 后先转入 Good Entertainment，2011 年 6 月成员亲自设立 Shinhwa Company 独立运营团体活动，成为偶像自主权的代表样本。';
  }

  // KickFlip 出道日期
  const kickflip = groupById.get('kickflip');
  if (kickflip) kickflip.debut = '2025.01.20';

  // Hearts2Hearts 粉丝名 & Jiwoo 本名
  const h2h = groupById.get('hearts2hearts');
  if (h2h) {
    h2h.fandom = 'S2U（하츄）';
    const jiwoo = h2h.members.find((m) => m.stage === 'Jiwoo');
    if (jiwoo) jiwoo.real = '崔智友（최지우）';
  }

  // CORTIS 粉丝名
  const cortis = groupById.get('cortis');
  if (cortis) cortis.fandom = 'COER';

  // BABYMONSTER Rora 本名
  const bm = groupById.get('babymonster');
  if (bm) {
    const rora = bm.members.find((m) => m.stage === 'Rora');
    if (rora) rora.real = '李多仁（이다인）';
  }

  // xikers 粉丝名
  const xikers = groupById.get('xikers');
  if (xikers) xikers.fandom = 'roadY';

  // Sechs Kies 粉丝名拼写
  const sechskies = groupById.get('sechskies');
  if (sechskies) sechskies.fandom = 'YELLOWKIES（黄色气球）';

  // RIIZE：注明官方不设固定队内定位，仅保留成员常见分工说明
  const riize = groupById.get('riize');
  if (riize) {
    riize.members.forEach((m) => {
      if (m.role && m.role.indexOf('（参考）') === -1 && m.role !== '成员') {
        m.role = m.role.replace(/\s*·\s*/g, ' / ');
      }
    });
  }

  // Cube 时间线：BTOB 实际 2012 年 3 月出道
  const cube = companyById.get('cube');
  if (cube && Array.isArray(cube.timeline)) {
    cube.timeline = cube.timeline.map((item) =>
      item[1] && item[1].indexOf('BTOB 出道') !== -1 ? ['2012', 'BTOB 出道'] : item
    );
  }

  // HYBE 时间线：KOZ 实际 2020 年 11 月收购
  const hybe = companyById.get('hybe');
  if (hybe && Array.isArray(hybe.timeline)) {
    hybe.timeline = hybe.timeline.map((item) => {
      if (item[0] === '2019' && item[1].indexOf('KOZ') !== -1) {
        return ['2019', '收购 SOURCE MUSIC'];
      }
      if (item[0] === '2020' && item[1].indexOf('HYBE 上市') !== -1) {
        return ['2020', '收购 Pledis、KOZ；Big Hit（现 HYBE）上市'];
      }
      return item;
    });
  }

  /* ---------- 2. 修正关系边 ---------- */
  if (Array.isArray(K.relations)) {
    K.relations.forEach((r) => {
      if (r.type === 'family') r.type = 'owner';
      if (r.a === 'hybe' && r.b === 'koz') r.label = '2020.11 收购';
      if (r.a === 'shinhwa' && r.b === 'shinhwaco') {
        r.note = '2003 年六人集体离开 SM；2011 年成立 Shinhwa Company 掌握团体商标与活动自主权。';
      }
    });
  }

  /* ---------- 3. 修正粉丝文化 ---------- */
  if (K.fanculture) {
    K.fanculture.xikers = [
      'roadY（roady）',
      '—',
      '—',
      'Minjae=金玟载；Junmin=朴俊民；Sumin=崔秀民；Jinsik=咸珍植；Hyunwoo=崔玹祐；Junghoon=金正勋；Seeun=朴世殷；Yujun=高裕俊；Hunter=亨特；Yechan=李艺灿',
      'roadY = road + Y（坐标），寓意粉丝是引领 xikers 前行方向的坐标。'
    ];
    K.fanculture.hearts2hearts = [
      'S2U（하츄 / Hachu）',
      '—',
      '—',
      'Jiwoo=崔智友；Carmen=卡门；Yuha=柳河蓝；Stella=金多贤；Juun=金珠恩；A-na=卢宥娜；Ian=郑伊安；Ye-on=金娜妍',
      '2025 年 2 月出道当天公布官方粉丝名 S2U；“S2”形似爱心，“U”寓意粉丝始终位于 Hearts2Hearts 的中心。'
    ];
    K.fanculture.cortis = [
      'COER',
      '—',
      '—',
      'Martin=马丁；James=赵雨凡；Juhoon=金柱勋；Seonghyeon=严成贤；Keonho=安建浩',
      '2025 年 11 月通过 Weverse 征名公布；结合 COR（来自 CORTIS）与 CORE（核心），象征与组合并肩同行的人。'
    ];
    K.fanculture.tws = [
      '42（SAI / 사이）',
      '—',
      '—',
      'Shinyu=申惟；Dohoon=金道勋；Youngjae=崔英宰；Hanjin=韩振；Jihoon=金志勋；Kyungmin=李炅潣',
      '团名 TWS 代表 24/7；反转数字 24 得到 42，且韩语读音 사이（sai）意为“关系/之间”，寓意与粉丝最亲密的连结。'
    ];
    if (K.fanculture.sechskies) {
      K.fanculture.sechskies[0] = 'YELLOWKIES / 黄色气球';
      K.fanculture.sechskies[2] = 'Yellowkies Lightstick';
    }
    if (K.fanculture.twice) {
      K.fanculture.twice[1] = '杏色 + 霓虹洋红（Apricot & Neon Magenta）';
    }
    if (K.fanculture.nct) {
      K.fanculture.nct[1] = '珍珠香槟绿（Pearl Neo Champagne）';
      K.fanculture.nct[2] = 'NCT Official Lightstick（草棒）';
    }
    if (K.fanculture.blackpink) {
      K.fanculture.blackpink[2] = 'BI-Ping-Bong（粉锤）';
    }
    if (K.fanculture.snsd) {
      K.fanculture.snsd[0] = '夙愿 / SONE';
    }
    if (K.fanculture.redvelvet) {
      K.fanculture.redvelvet[0] = '乐比 / ReVeluv';
    }
    if (K.fanculture.tvxq) {
      K.fanculture.tvxq[1] = '珍珠红（Pearl Red）';
    }
    if (K.fanculture.suju) {
      K.fanculture.suju[1] = '珍珠宝石蓝（Pearl Sapphire Blue）';
    }
    if (K.fanculture.bigbang) {
      K.fanculture.bigbang[2] = 'Bang Bong（皇冠灯）';
    }
    if (K.fanculture.exo) {
      K.fanculture.exo[2] = 'EXO Official Lightstick（爱丽棒）';
    }
  }

  /* ---------- 4. 修正恋爱与婚姻（移除不当条目并校准时间） ---------- */
  if (K.romance && K.romance.group) {
    const RG = K.romance.group;
    if (RG.kara) {
      RG.kara = [
        { member: '具荷拉', partner: '龙俊亨（BEAST / Highlight）', years: '2011—2013', status: '已分手', note: '2011 年 6 月公开恋爱，2013 年 3 月因行程原因确认分手。' }
      ];
    }
    if (RG.blackpink) {
      RG.blackpink = RG.blackpink.map((r) => {
        if (r.member === 'Jisoo') {
          return { member: 'Jisoo', partner: '安普贤（演员）', years: '2023.08—2023.10', status: '已分手', note: '2023 年 8 月确认交往，同年 10 月双方确认因行程原因自然分手。' };
        }
        if (r.member === 'Jennie' && r.partner.indexOf('Kai') !== -1) {
          return { member: 'Jennie', partner: 'Kai（EXO）', years: '2019.01', status: '已分手', note: '2019 年 1 月 1 日曝光并承认短暂交往，同月下旬确认分手。' };
        }
        return r;
      });
    }
    if (RG.exo) {
      RG.exo = RG.exo.map((r) => {
        if (r.member === 'Kai' && r.partner.indexOf('Jennie') !== -1) {
          return { member: 'Kai', partner: 'Jennie（BLACKPINK）', years: '2019.01', status: '已分手', note: '2019 年 1 月 1 日曝光并承认短暂交往，同月下旬确认分手。' };
        }
        if (r.member === 'Chen') {
          return { member: 'Chen', partner: '圈外人', years: '2020', status: '已婚', note: '2020 年 1 月宣布结婚，同年 4 月迎来长女，2022 年迎来第二个孩子。' };
        }
        return r;
      });
    }
    if (RG.snsd) {
      RG.snsd = RG.snsd.map((r) => {
        if (r.member === '允儿') {
          return { member: '允儿', partner: '李昇基（演员 / 歌手）', years: '2014—2015', status: '已分手', note: '2014 年 1 月 1 日公开恋爱，2015 年确认分手。' };
        }
        if (r.member === '秀英') {
          return { member: '秀英', partner: '郑敬淏（演员）', years: '2014 公开至今', status: '公开恋爱中', note: '2014 年 1 月公开（2012 年起交往），是二代偶像中少见的长期公开情侣。' };
        }
        return r;
      });
    }
  }

  /* ---------- 5. 标记“无重大公开争议”占位条目 ---------- */
  if (K.controversies && K.controversies.group) {
    Object.values(K.controversies.group).forEach((arr) => {
      if (!Array.isArray(arr)) return;
      arr.forEach((c) => {
        if (/^无重大/.test(String(c.title || ''))) {
          c.isEmpty = true;
        }
      });
    });
  }

  /* ---------- 6. 移除已知撞图/错配肖像（仅 v2 运行时生效） ---------- */
  const BAD_PHOTO_KEYS = [
    // 明确非本人/风景/棋手
    'Yangyang',
    'Yuta (singer)',
    // 损坏或重复的公司徽标
    'Big Hit Music',
    'SM Entertainment',
    // 跨团/同团撞图或错抓团体合影的成员条目
    'Doyoung',
    'Doyoung (singer)',
    'Hendery',
    'Kun (singer)',
    'A-na',
    'Ye-on',
    'Yuha',
    'Ahyeon',
    'Pharita',
    'Asahi (singer)',
    'Yoshi (rapper)',
    'Dohoon',
    'Jihoon (singer)',
    'Kyungmin',
    'Shinyu',
    'Jake (singer)',
    'Eunseok',
    'Ezaki Hikaru',
    'Huening Bahiyyih',
    'Kim Chae-hyun',
    'Kim Da-yeon',
    'Seo Young-eun',
    'Yunah',
    'Juwang',
    'Kyehoon',
    'Minje',
    'Yoonchae Jeung',
    'Kim Tae-rae',
    'Seok Matthew',
    'Seeun',
    'Yoon (singer)'
  ];
  if (K.photos) {
    BAD_PHOTO_KEYS.forEach((key) => {
      if (Object.prototype.hasOwnProperty.call(K.photos, key)) {
        delete K.photos[key];
      }
    });
  }

  /* ---------- 7. 官方应援色 / 氛围色板（用于抽屉与 PK 动态换肤） ---------- */
  K.fanColors = {
    hot: ['#f3f0e7', '#cfd2d8'],
    ses: ['#9d7cff', '#c9b8ff'],
    shinhwa: ['#ff7d2e', '#ffb06b'],
    sechskies: ['#ffd43b', '#ffec8b'],
    finkl: ['#ff4f6d', '#ff9ab0'],
    god: ['#6fa8ff', '#a8ccff'],
    jinusean: ['#f5d27a', '#ff8c42'],
    '1tym': ['#ff6b4a', '#ffd166'],
    babyvox: ['#ff88b8', '#ffd1e4'],
    tvxq: ['#d9383a', '#ff6e70'],
    suju: ['#2667ff', '#7aa4ff'],
    snsd: ['#ff6fa8', '#ffb3d1'],
    shinee: ['#45e3c2', '#9af5e1'],
    fx: ['#b28dff', '#decbff'],
    bigbang: ['#ffd60a', '#ffec6e'],
    '2ne1': ['#ff2e88', '#8338ec'],
    wondergirls: ['#ff3b5c', '#ff99aa'],
    '2pm': ['#e83f4f', '#2e2e38'],
    missa: ['#ff4d8d', '#ff99bd'],
    ss501: ['#6be36b', '#b8f2b8'],
    kara: ['#ff9c7a', '#ffd1c2'],
    highlight: ['#b7bcc8', '#687082'],
    '4minute': ['#b84dff', '#e1a8ff'],
    sistar: ['#ff4d94', '#ffab5e'],
    cnblue: ['#3b82f6', '#93c5fd'],
    exo: ['#d2d7e5', '#8d96aa'],
    bts: ['#a855f7', '#d8b4fe'],
    twice: ['#ff9a62', '#ff4d9e'],
    blackpink: ['#ff5ca8', '#1f1a24'],
    redvelvet: ['#ff7575', '#ffb0a3'],
    got7: ['#3ddc84', '#a3f0c4'],
    winner: ['#4f9aff', '#9bc5ff'],
    ikon: ['#ff473e', '#ff8b78'],
    mamamoo: ['#f7f7f0', '#70e0a4'],
    seventeen: ['#f7cac9', '#92a8d1'],
    nct: ['#b8ff3f', '#6cf27c'],
    monstax: ['#5874ff', '#ff5478'],
    gfriend: ['#6ec6ff', '#b2a1ff'],
    astro: ['#9f6bff', '#e0b3ff'],
    straykids: ['#ff3855', '#2a1622'],
    txt: ['#5cd6ff', '#a8e6ff'],
    ateez: ['#ff7b3b', '#ffbe4f'],
    enhypen: ['#ff5e3a', '#4a90ff'],
    aespa: ['#9d8cff', '#3ef2c6'],
    itzy: ['#ff4d9e', '#ffe066'],
    treasure: ['#3cc8ff', '#a3e7ff'],
    gidle: ['#ff3855', '#a855f7'],
    ive: ['#ff7ab8', '#f9c2ff'],
    lesserafim: ['#5e8cff', '#b7ccff'],
    newjeans: ['#6ab7ff', '#c9e4ff'],
    kep1er: ['#b692f6', '#ffb6d9'],
    stayc: ['#ff85b3', '#ffd4e6'],
    zerobaseone: ['#5eb5ff', '#b2dcff'],
    riize: ['#ff823a', '#ffc38c'],
    boynextdoor: ['#8ed0ff', '#f3f0e7'],
    tws: ['#5ecbff', '#a8f0ff'],
    babymonster: ['#ff2e4d', '#1c1118'],
    illit: ['#ff8ad4', '#ffe1f2'],
    kissoflife: ['#ff3d71', '#ff99b8'],
    nctwish: ['#c8ff4f', '#89f5b6'],
    xikers: ['#ff5e2b', '#ffb84d'],
    hearts2hearts: ['#ff94c2', '#a8d8ff'],
    izna: ['#f7f0e6', '#ff82b8'],
    meovv: ['#d7ff3f', '#a8aab8'],
    katseye: ['#ff5fa2', '#ffbc5e'],
    cortis: ['#f2f0ea', '#b8ff4f'],
    kickflip: ['#ff5c38', '#44e5a0']
  };

  /* ---------- 8. 成员现役判定辅助 ---------- */
  const INACTIVE_RE = /前成员|已故|已离开|离队|转向演戏|个人音乐/;
  K.isActiveMember = function (mem) {
    if (!mem || !mem.flag) return true;
    return !INACTIVE_RE.test(mem.flag);
  };
  K.realControversies = function (g) {
    const arr = (K.controversies && K.controversies.group && K.controversies.group[g.id]) || [];
    return arr.filter((c) => !c.isEmpty);
  };
})();
