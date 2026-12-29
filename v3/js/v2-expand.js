/* ==========================================================================
   K/ARCHIVE 2.0 — 扩展档案包（仅由 v2.html 加载，不改动旧版 data-*.js）
   新增：13 家公司/厂牌 + 41 组代表团体（总计 35 家公司 / 108 组团体）
   补齐：S/A/B/C 评级、粉丝文化、应援色板、真实争议记录、关系网络边
   ========================================================================== */
(function () {
  'use strict';
  const K = window.KPOP;
  if (!K) return;

  const wm = (y, t, n) => ({ y, t, n: n || '' });
  const mm = (stage, real, role, nat, solo, wiki, flag, note) => ({
    stage, real: real || '', role: role || '成员', nat: nat || '韩',
    solo: solo || '', wiki: wiki || stage, flag: flag || '', note: note || ''
  });

  /* ---------- 1. 新增公司 / 厂牌（+13 → 35） ---------- */
  const NEW_COMPANIES = [
    {
      id: 'woollim', name: 'Woollim Entertainment', short: 'Woollim', kind: '中型', camp: '独立',
      founded: '2003', founder: '李重烨', hq: '首尔', status: '活跃', color: '#ffd452', monogram: 'WL',
      tagline: '刀群舞与清爽旋律的中型强社', wiki: 'Woollim Entertainment',
      story: 'Woollim 以 Nell、Epik High 等音乐人起家，2010 年推出 INFINITE，以“同步率 99.9% 的刀群舞”改写二代男团舞台标准；2014 年推出 Lovelyz，建立清新管弦乐女团风格。',
      strategy: ['刀群舞舞台', '制作人音乐性', '中型公司男/女团双线'],
      timeline: [['2003', 'Woollim 成立'], ['2010', 'INFINITE 出道'], ['2013', '被 SM C&C 合并关联'], ['2014', 'Lovelyz 出道'], ['2020', 'DRIPPIN 出道']],
      current: 'INFINITE（成员多自立/重组活动）、Golden Child、Rocket Punch、DRIPPIN。', labels: 'Woollim Entertainment'
    },
    {
      id: 'wm', name: 'WM Entertainment', short: 'WM', kind: '厂牌', camp: 'RBW 集团',
      founded: '2008', founder: '李源敏', hq: '首尔', status: '活跃 · RBW 子公司', color: '#a8d8ff', monogram: 'WM',
      tagline: '梦幻旋律与青春自作曲的代表厂牌', wiki: 'WM Entertainment',
      story: 'WM 以 B1A4、Oh My Girl、ONF 建立鲜明口碑：不追重低音炸裂，擅长梦幻、清爽、旋律细腻的高完成度概念。2021 年被 RBW 收购成为子公司。',
      strategy: ['梦幻童话概念', '自作曲青春男团', '高口碑音源'],
      timeline: [['2008', 'WM 成立'], ['2011', 'B1A4 出道'], ['2015', 'Oh My Girl 出道'], ['2017', 'ONF 出道'], ['2021', 'RBW 收购 WM']],
      current: 'B1A4、Oh My Girl、ONF。', labels: 'WM Entertainment · RBW 子公司'
    },
    {
      id: 'jellyfish', name: 'Jellyfish Entertainment', short: 'Jellyfish', kind: '中型', camp: '独立',
      founded: '2007', founder: '黄世俊', hq: '首尔', status: '活跃', color: '#8ecbff', monogram: 'JF',
      tagline: '把暗黑概念与剧场感做成男团标签', wiki: 'Jellyfish Entertainment',
      story: 'Jellyfish 以成始璄、朴孝信等抒情歌手起家，2012 年推出 VIXX，用吸血鬼、人偶、咒语、东方扇舞等强概念开创“概念爱豆”时代。2023 年承接 Boys Planet 衍生团 EVNNE。',
      strategy: ['概念偶像鼻祖', '剧场级编舞', '选秀衍生运营'],
      timeline: [['2007', 'Jellyfish 成立'], ['2012', 'VIXX 出道'], ['2016', 'gugudan 出道'], ['2019', 'VERIVERY 出道'], ['2023', 'EVNNE 出道']],
      current: 'VIXX、VERIVERY、EVNNE。', labels: 'Jellyfish Entertainment'
    },
    {
      id: 'ist', name: 'IST Entertainment', short: 'IST', kind: '中型', camp: 'Kakao 集团',
      founded: '2021（整合 Play M / Cre.ker）', founder: 'Kakao 整合', hq: '首尔', status: '活跃', color: '#ff85b3', monogram: 'IST',
      tagline: 'Apink 与 THE BOYZ 背后的整合厂牌', wiki: 'IST Entertainment',
      story: 'IST 由原 Plan A/Play M（Apink）与 Cre.ker（THE BOYZ）在 Kakao 体系下整合而成，横跨二代长青女团与三四代舞台型男团。',
      strategy: ['长青女团运营', '大型表演男团', 'Kakao 系整合'],
      timeline: [['2011', 'Apink 出道（前身 A Cube）'], ['2017', 'THE BOYZ 出道'], ['2021', 'Play M 与 Cre.ker 合并为 IST'], ['2024', 'THE BOYZ 合约期满转向 One Hundred']],
      current: 'Apink、ATBO 等（THE BOYZ 2024 年底转会 One Hundred）。', labels: 'IST Entertainment'
    },
    {
      id: 'mbk', name: 'MBK Entertainment', short: 'MBK', kind: '中型', camp: '独立',
      founded: '2006（Core Contents Media）', founder: '金光洙', hq: '首尔', status: '已转型', color: '#ffb84d', monogram: 'MBK',
      tagline: '二代“神曲制造机”T-ARA 的原点', wiki: 'MBK Entertainment',
      story: '前身为 Core Contents Media，2009 年推出 T-ARA，以洗脑复古舞曲横扫中韩日，但 2012 年风波也让其成为 K-pop 史上危机公关的反面教材。',
      strategy: ['极强副歌洗脑曲', '复古视觉概念', '中日双市场'],
      timeline: [['2006', 'Core Contents Media 成立'], ['2009', 'T-ARA 出道'], ['2012', 'T-ARA 争议风波'], ['2014', '更名 MBK Entertainment']],
      current: '旗下组合已多解散或转会。', labels: 'MBK / PocketDol Studio'
    },
    {
      id: 'modhaus', name: 'MODHAUS', short: 'MODHAUS', kind: '厂牌', camp: '独立',
      founded: '2021', founder: '郑炳基（Jaden Jeong）', hq: '首尔', status: '活跃', color: '#b8ff4f', monogram: 'MH',
      tagline: '用粉丝投票决定分队与主打的去中心化厂牌', wiki: 'Modhaus',
      story: '由曾企划 LOONA 的 Jaden Jeong 创立，核心作品 tripleS（24 人完整体）通过 App“Cosmo”与粉丝投票决定分队、主打歌与概念，是第五代最具实验精神的女团厂牌。',
      strategy: ['去中心化企划', '24 人分队矩阵', '粉丝治理投票'],
      timeline: [['2021', 'MODHAUS 成立'], ['2022', 'tripleS 成员陆续公开'], ['2023', 'tripleS 出道；ARTMS 筹备'], ['2024', 'tripleS 24 人完整体《Girls Never Die》']],
      current: 'tripleS、ARTMS、idntt。', labels: 'MODHAUS'
    },
    {
      id: 'brave', name: 'Brave Entertainment', short: 'Brave', kind: '中型', camp: '独立',
      founded: '2008', founder: '勇敢兄弟', hq: '首尔', status: '活跃', color: '#5eb5ff', monogram: 'BRV',
      tagline: '知名制作人厂牌与《Rollin’》逆袭神话', wiki: 'Brave Entertainment',
      story: '由顶级制作人勇敢兄弟创立。2011 年推出的 Brave Girls 经历十年沉寂，2021 年因军演视频病毒式传播实现《Rollin’》传奇逆袭。',
      strategy: ['制作人主导', '强势电子舞曲', '长线翻红案例'],
      timeline: [['2008', 'Brave Entertainment 成立'], ['2011', 'Brave Girls 出道'], ['2021', '《Rollin’》逆袭登顶韩国全榜'], ['2023', '成员以 BBGIRLS 继续活动']],
      current: 'DKB、Candy Shop 等。', labels: 'Brave Entertainment'
    },
    {
      id: 'yuehua', name: 'Yuehua Korea', short: 'Yuehua', kind: '中型', camp: '独立',
      founded: '2014（韩国法人）', founder: '杜华', hq: '首尔', status: '活跃', color: '#c084ff', monogram: 'YH',
      tagline: '中韩跨国偶像孵化与练习生摇篮', wiki: 'Yuehua Entertainment',
      story: '乐华娱乐韩国分公司，推出 EVERGLOW 与 TEMPEST，并输送了程潇、美岐、宣仪、YENA、章昊、Ricky、金奎彬、韩维辰等大批横跨选秀与顶流团的人气艺人。',
      strategy: ['中韩跨国练习生', '选秀艺人输出', '欧美向 Girl Crush'],
      timeline: [['2014', '韩国法人成立'], ['2016', '与 Starship 联合推出宇宙少女'], ['2019', 'EVERGLOW 出道'], ['2022', 'TEMPEST 出道'], ['2023', '四位练习生进入 ZB1']],
      current: 'EVERGLOW、TEMPEST、YENA（崔叡娜）等。', labels: 'Yuehua Entertainment Korea'
    },
    {
      id: 'attrakt', name: 'ATTRAKT', short: 'ATTRAKT', kind: '小型', camp: '独立',
      founded: '2021', founder: '全洪俊', hq: '首尔', status: '活跃', color: '#ff94c2', monogram: 'ATK',
      tagline: '《Cupid》Billboard 奇迹与重组风暴', wiki: 'Attrakt',
      story: '一家小型公司却在 2023 年凭借 FIFTY FIFTY《Cupid》创下最短时间空降 Billboard Hot 100 的 K-pop 奇迹；随后爆发合约纠纷，2024 年以五人新阵容重新出发。',
      strategy: ['全球短视频病毒传播', '小公司爆款突围', '重组再出发'],
      timeline: [['2021', 'ATTRAKT 成立'], ['2022', 'FIFTY FIFTY 出道'], ['2023', '《Cupid》爆火；合约诉讼'], ['2024', 'FIFTY FIFTY 新五人阵容回归']],
      current: 'FIFTY FIFTY（五人重组阵容）。', labels: 'ATTRAKT'
    },
    {
      id: 'topmedia', name: 'TOP Media', short: 'TOP', kind: '中型', camp: '独立',
      founded: '2005', founder: 'Andy（神话）', hq: '首尔', status: '活跃', color: '#4dd4ff', monogram: 'TOP',
      tagline: '神话成员创立的刀群舞男团孵化器', wiki: 'TOP Media',
      story: '由神话成员 Andy 创立，2010 年推出 Teen Top，以高速度脚步与刀群舞闻名，随后推出 UP10TION、MCND 等男团。',
      strategy: ['艺人创业公司', '高难度群舞', '男团梯队'],
      timeline: [['2005', 'TOP Media 成立'], ['2010', 'Teen Top 出道'], ['2015', 'UP10TION 出道'], ['2020', 'MCND 出道']],
      current: 'Teen Top（重组活跃）、MCND 等。', labels: 'TOP Media'
    },
    {
      id: 'mystic', name: 'Mystic Story', short: 'Mystic', kind: '中型', camp: '独立',
      founded: '2011', founder: '尹钟信', hq: '首尔', status: '活跃', color: '#f5b7ff', monogram: 'MS',
      tagline: '音乐人气质与先锋概念并存的厂牌', wiki: 'Mystic Story',
      story: '由创作歌手尹钟信创立，2017—2025 年曾为 SM 旗下子公司，推出口碑极佳的概念女团 Billlie 以及 LUCY 乐队。',
      strategy: ['强故事线概念', '创作人文化', '乐队与偶像并行'],
      timeline: [['2011', 'Mystic 成立'], ['2017', 'SM 入股成为子公司'], ['2020', 'LUCY 出道'], ['2021', 'Billlie 出道'], ['2025', 'SM 出售持股']],
      current: 'Billlie、LUCY、ARrC 等。', labels: 'Mystic Story'
    },
    {
      id: 'vlast', name: 'VLAST', short: 'VLAST', kind: '厂牌', camp: '独立',
      founded: '2022', founder: '李成九', hq: '首尔', status: '活跃', color: '#70b7ff', monogram: 'VL',
      tagline: '让虚拟偶像真正打穿韩国主流音源榜', wiki: 'Plave',
      story: '由前 MBC 制作团队创立，2023 年推出实时动作捕捉虚拟男团 PLAVE。成员亲自作词作曲编舞，以“真实灵魂+虚拟皮囊”打破大众偏见，登顶 MelOn、打歌一位并开万人演唱会。',
      strategy: ['实时动捕直播', '成员全创作', '技术+情感运营'],
      timeline: [['2022', 'VLAST 成立'], ['2023', 'PLAVE 出道'], ['2024', 'PLAVE 夺得音乐节目一位与百万销量'], ['2025', '持续刷新虚拟偶像纪录']],
      current: 'PLAVE。', labels: 'VLAST'
    },
    {
      id: 'indie', name: '其他独立 / 特色厂牌', short: '独立/其他', kind: '小型', camp: '独立',
      founded: '1995—', founder: '多家独立社', hq: '首尔', status: '归类节点', color: '#9d9a92', monogram: 'IND',
      tagline: '收录非大型厂牌出身的传奇与黑马团体', wiki: 'K-pop',
      story: '用于归档来自小型或独立厂牌但具备极高国民度与行业节点意义的经典组合（如 Turbo、Koyote、Brown Eyed Girls、Block B、EXID、Dreamcatcher、LOONA、QWER）。',
      strategy: ['差异化突围', '个人实力/创作', '直拍与社媒逆袭'],
      timeline: [['1995', 'Turbo 出道'], ['1998', 'Koyote 出道'], ['2006', 'Brown Eyed Girls 出道'], ['2011', 'Block B 出道'], ['2012', 'EXID 出道'], ['2023', 'QWER 出道']],
      current: '涵盖多世代独立厂牌代表组合。', labels: 'KQ(Seven Seasons) / Banana / Nega / Happyface / Tamago 等'
    }
  ];

  NEW_COMPANIES.forEach((c) => {
    if (!K.companies.some((x) => x.id === c.id)) K.companies.push(c);
  });

  /* ---------- 2. 新增团体（+41 → 108 组） ---------- */
  const NEW_GROUPS = [
    /* === GEN 01 (+3 → 12) === */
    {
      id: 'flytothesky', name: 'Fly to the Sky', en: 'Fly to the Sky', gen: 1, company: 'sm',
      debut: '1999.11.21', state: 'hiatus', status: '活动休止 / 个人活动', type: '男团', fandom: 'Fly High',
      tagline: 'SM 打造的韩国 R&B 男声双人传说', wiki: 'Fly to the Sky', accent: '#f2c14e', origin: 'SM 企划',
      story: '由 Hwanhee 与 Brian 组成的双人 R&B 组合，以超强唱功在舞曲统治的一代市场杀出一条抒情赛道，代表作《Sea of Love》《Missing You》至今是韩国国民 KTV 必点曲。',
      works: [wm('1999', '《Day by Day》', '出道曲'), wm('2002', '《Sea of Love》', '国民 R&B 代表作'), wm('2003', '《Missing You》', '抒情高峰'), wm('2006', '《Like a Man》', '转会后大热单曲')],
      members: [mm('Hwanhee', '黄伦硕', '主唱', '韩', '抒情歌手'), mm('Brian', '朱敏圭', '主唱 / Rap', '美/韩', '综艺/歌手')],
      facts: ['证明 SM 在唱跳男团之外也能打造顶级实力派 R&B 双人组。', '2004 年离开 SM 后仍长期维持双人合作。']
    },
    {
      id: 'turbo', name: 'Turbo', en: 'Turbo', gen: 1, company: 'indie',
      debut: '1995.09.01', state: 'reunion', status: '重组 / 个人活跃', type: '男团', fandom: '—',
      tagline: '金钟国领衔的一代高能电子舞曲双人组', wiki: 'Turbo (South Korean band)', accent: '#f2c14e', origin: 'GM Entertainment',
      story: '1990 年代韩国舞曲销量神话之一，金钟国超高辨识度嗓音搭配强劲 Eurodance 节奏，创造《Black Cat Nero》《Love Is...》《December》等跨代名曲。',
      works: [wm('1995', '《Black Cat Nero》', '出道成名曲'), wm('1996', '《Love Is...》', '现象级舞曲'), wm('1997', '《December》', '冬季经典')],
      members: [mm('Kim Jong-kook', '金钟国', '主唱', '韩', 'Running Man / Solo 歌王'), mm('Kim Jung-nam', '金正男', 'Rap / 舞蹈', '韩', ''), mm('Mikey', '赵明益', 'Rap', '美/韩', '')],
      facts: ['金钟国后来凭 Solo《一个男人》横扫三台歌谣大赏，成为少见的“组合+Solo”双巅峰歌手。']
    },
    {
      id: 'koyote', name: 'Koyote', en: 'Koyote', gen: 1, company: 'indie',
      debut: '1998.12.09', state: 'active', status: '活跃（最长寿混声团）', type: '男团', fandom: '—',
      tagline: '横跨 28 年的韩国国民混声舞曲天团', wiki: 'Koyote', accent: '#f2c14e', origin: '独立企划',
      story: 'Koyote（高耀太）是韩国最长寿的男女混声组合之一（成员以男女混编活动），金钟旼、申智、白佳三人组合几乎成为韩国夏日祭典与综艺的永久符号。',
      works: [wm('1998', '《Genuine（纯情）》', '出道即爆红'), wm('2000', '《Passion》', '国民迪斯科舞曲'), wm('2002', '《Emergency》', '代表作')],
      members: [mm('Shinji', '申智', '主唱', '韩', ''), mm('Kim Jong-min', '金钟旼', '队长 / 副唱', '韩', '《两天一夜》国民综艺'), mm('Bbaek Ga', '白佳', 'Rap', '韩', '')],
      facts: ['从 1998 年活跃至 2026 年，跨越五代偶像仍持续发行新作。']
    },

    /* === GEN 02 (+10 → 26) === */
    {
      id: 'ftisland', name: 'FTISLAND', en: 'FTISLAND', gen: 2, company: 'fnc',
      debut: '2007.06.07', state: 'active', status: '活跃（3 人）', type: '男团', fandom: 'PRIMADONNA',
      tagline: 'FNC 乐队偶像品类的开山鼻祖', wiki: 'F.T. Island', accent: '#ff6b6b', origin: 'FNC 企划',
      story: '2007 年凭借《Love Sick（爱之痛）》席卷韩国音源榜，李洪基极具爆发力的嗓音打破“偶像不能做乐队”的偏见，开启了 FNC 的乐队偶像帝国。',
      works: [wm('2007', '《Love Sick》', '出道神曲，横扫音乐节目一位'), wm('2010', '《Love Love Love》', '国民乐队摇滚'), wm('2012', '《Severely》', '悲情代表作')],
      members: [mm('Lee Hong-gi', '李洪基', '主唱', '韩', '《原来是美男》/ 音乐剧'), mm('Lee Jae-jin', '李在真', '贝斯 / 副唱', '韩', ''), mm('Choi Min-hwan', '崔敏焕', '鼓手', '韩', '', '', '暂停活动'), mm('Choi Jong-hoon', '崔钟勋', '前吉他 / 队长', '韩', '', '', '前成员'), mm('Song Seung-hyun', '宋承炫', '前吉他', '韩', '', '', '前成员')],
      facts: ['韩国第一组成功以“全员演奏 + 偶像包装”打入日韩主流市场的花美男乐队。']
    },
    {
      id: 'infinite', name: 'INFINITE', en: 'INFINITE', gen: 2, company: 'woollim',
      debut: '2010.06.09', state: 'active', status: '活跃（重组公司独立活动）', type: '男团', fandom: 'INSPIRIT',
      tagline: '“刀群舞 99.9% 同步率”的代名词', wiki: 'Infinite (group)', accent: '#ff6b6b', origin: 'Woollim 企划',
      story: '以小公司身份凭极致排练逆袭，《Be Mine》《The Chaser》成为二代男团舞台与复古合成器美学的标杆，2023 年成员自行设立公司延续完整体活动。',
      works: [wm('2011', '《Be Mine（成为我的人）》', '首次夺得打歌一位的翻身曲'), wm('2012', '《The Chaser（追击者）》', '被 Billboard 评为年度最佳 K-pop 曲之一'), wm('2014', '《Last Romeo》', '强烈复古代表作')],
      members: [mm('Sungkyu', '金圣圭', '队长 / 主唱', '韩', 'Solo 歌手'), mm('Dongwoo', '张东雨', '主 Rap / 主舞', '韩', ''), mm('Woohyun', '南优贤', '主唱', '韩', 'Solo 歌手'), mm('Sungyeol', '李成烈', '副唱', '韩', '演员'), mm('L', '金明洙', '门面 / 副唱', '韩', '演员'), mm('Sungjong', '李成种', '副唱 / 忙内', '韩', ''), mm('Hoya', '李浩沅', '前主舞 / Rap', '韩', '演员/舞者', '', '前成员')],
      facts: ['“刀群舞”一词在 K-pop 圈普及的直接推动者。']
    },
    {
      id: 'tara', name: 'T-ARA', en: 'T-ARA', gen: 2, company: 'mbk',
      debut: '2009.07.29', state: 'reunion', status: '间歇 / 周年重聚', type: '女团', fandom: 'QUEEN’S',
      tagline: '二代最强洗脑神曲制造机', wiki: 'T-ara', accent: '#ff6b6b', origin: 'Core Contents Media',
      story: '从《Bo Peep Bo Peep》《Roly-Poly》到《Lovey-Dovey》《Day by Day》，T-ARA 在 2009—2012 年几乎统治韩国国民舞曲榜，并在中国拥有phenomenal级人气。',
      works: [wm('2009', '《Bo Peep Bo Peep》', '猫爪舞爆红'), wm('2011', '《Roly-Poly》', '韩国年度音源冠军复古神曲'), wm('2012', '《Lovey-Dovey》', '鬼步舞横扫亚洲'), wm('2012', '《Day by Day》', '科幻剧情 MV 代表')],
      members: [mm('Eunjung', '咸𤨒晶', '主唱 / 演员', '韩', ''), mm('Hyomin', '朴孝敏', '主唱 / 主舞', '韩', ''), mm('Jiyeon', '朴智妍', '主舞 / 门面', '韩', '《学习之神》'), mm('Qri', '李居丽', '队长 / 副唱', '韩', ''), mm('Boram', '全宝蓝', '前成员', '韩', '', '', '前成员'), mm('Soyeon', '朴素妍', '前主唱', '韩', '', '', '前成员')],
      facts: ['《Roly-Poly》创下 2011 年韩国下载量第一纪录。']
    },
    {
      id: 'afterschool', name: 'After School', en: 'After School', gen: 2, company: 'pledis',
      debut: '2009.01.17', state: 'hiatus', status: '长期休止', type: '女团', fandom: 'Play Girlz',
      tagline: '毕业制实验与小分队橙子焦糖传奇', wiki: 'After School (group)', accent: '#ff6b6b', origin: 'Pledis 企划',
      story: 'K-pop 最著名的“入学与毕业制”女团，以架子鼓、踢踏舞、钢管舞等高难度舞台闻名；衍生小分队 Orange Caramel（《Catallena》）更是无厘头概念女团巅峰。',
      works: [wm('2009', '《Because of You》', '国民抒情舞曲一位'), wm('2010', '《Bang!》', '军鼓舞标志舞台'), wm('2013', '《First Love》', '钢管舞封神舞台'), wm('2014', '《Catallena》', 'Orange Caramel 爆款')],
      members: [mm('Kahi', '朴嘉熙', '初代队长 / 主舞', '韩', '', '', '前成员'), mm('Nana', '林珍娜', '门面 / 副唱', '韩', '演员'), mm('Raina', '吴惠琳', '主唱', '韩', ''), mm('Lizzy', '朴修映', '副唱', '韩', '', '', '前成员'), mm('Uee', '金宥真', '副唱 / 门面', '韩', '演员', '', '前成员')],
      facts: ['证明小分队可以反向超越母团大众讨论度（Orange Caramel）。']
    },
    {
      id: 'apink', name: 'Apink', en: 'Apink', gen: 2, company: 'ist',
      debut: '2011.04.19', state: 'active', status: '活跃（5 人）', type: '女团', fandom: 'PANDA',
      tagline: '清纯系女团常青树与成功转型样本', wiki: 'Apink', accent: '#ff6b6b', origin: 'A Cube / Play M',
      story: '在性感风席卷二三代女团时坚守清纯路线凭《NoNoNo》《Mr. Chu》爆红，2018 年又凭《I’m So Sick》无缝转型成熟冷艳，是罕见突破“七年魔咒”的女团。',
      works: [wm('2013', '《NoNoNo》', '国民应援清纯神曲'), wm('2014', '《Mr. Chu》', '横扫五台一位'), wm('2018', '《I’m So Sick》', '风格转型封神'), wm('2020', '《Dumhdurum》', '十周年阶段再登顶')],
      members: [mm('Chorong', '朴初珑', '队长', '韩', ''), mm('Bomi', '尹普美', '主舞 / 副唱', '韩', ''), mm('Eunji', '郑恩地', '主唱', '韩', '《请回答1997》'), mm('Namjoo', '金南珠', '主唱', '韩', ''), mm('Hayoung', '吴夏荣', '副唱 / 忙内', '韩', ''), mm('Naeun', '孙娜恩', '前门面', '韩', '演员', '', '前成员')],
      facts: ['打破女团“清纯转型必扑”与“七年解散”两大魔咒的代表。']
    },
    {
      id: 'teentop', name: 'Teen Top', en: 'Teen Top', gen: 2, company: 'topmedia',
      debut: '2010.07.10', state: 'active', status: '活跃（4 人）', type: '男团', fandom: 'Angel',
      tagline: '以“100% 超高速脚舞”闻名的二代男团', wiki: 'Teen Top', accent: '#ff6b6b', origin: 'TOP Media',
      story: '由神话成员 Andy 打造，以《To You》《Miss Right》《Rocking》的极速整齐步法赢得“刀群舞二代代表”称号。',
      works: [wm('2012', '《Crazy》', '首次一位'), wm('2012', '《To You》', '经典代表作'), wm('2013', '《Rocking》', '高能自由步爆款')],
      members: [mm('Chunji', '李赞熙', '主唱', '韩', ''), mm('Niel', '安丹尼尔', '主唱', '韩', 'Solo 歌手'), mm('Ricky', '刘昌炫', '副唱', '韩', ''), mm('Changjo', '崔钟显', '主舞 / 忙内', '韩', ''), mm('C.A.P', '方旻洙', '前队长', '韩', '', '', '前成员')],
      facts: ['《Rocking》曾被称为韩国“最耗体力的男团编舞”之一。']
    },
    {
      id: 'b1a4', name: 'B1A4', en: 'B1A4', gen: 2, company: 'wm',
      debut: '2011.04.23', state: 'active', status: '活跃（3 人）', type: '男团', fandom: 'BANA',
      tagline: '全能自作曲的青春系少年男团', wiki: 'B1A4', accent: '#ff6b6b', origin: 'WM 企划',
      story: '振永一手包办大批主打词曲，B1A4 用明亮温暖的青春 pop 在二代末三代初突出重围，为 WM 奠定了高音乐性口碑。',
      works: [wm('2012', '《Tried to Walk》', '抒情电子经典'), wm('2013', '《What’s Happening?》', '首次打歌一位'), wm('2014', '《Lonely》', '八冠王代表作')],
      members: [mm('CNU', '申东佑', '主唱 / 主舞', '韩', ''), mm('Sandeul', '李征桓', '主唱', '韩', ''), mm('Gongchan', '孔灿植', '门面 / 忙内', '韩', ''), mm('Jinyoung', '郑振永', '前队长 / 制作', '韩', '演员/制作人', '', '前成员'), mm('Baro', '车善玗', '前 Rap', '韩', '演员', '', '前成员')],
      facts: ['是 WM 在 Oh My Girl 之前的首个成功样本。']
    },
    {
      id: 'browneyedgirls', name: 'Brown Eyed Girls', en: 'Brown Eyed Girls', gen: 2, company: 'indie',
      debut: '2006.03.02', state: 'hiatus', status: '长期休止 / 个人活跃', type: '女团', fandom: 'Everlasting',
      tagline: '用《Abracadabra》傲慢舞改写女团尺度的姐姐团', wiki: 'Brown Eyed Girls', accent: '#ff6b6b', origin: 'Nega Network',
      story: '以超强唱功出道，2009 年凭借《Abracadabra》与“傲慢舞”引爆全韩国模仿潮，是极少数长期无成员变动的实力派成熟女团。',
      works: [wm('2008', '《L.O.V.E》', '音源大热'), wm('2009', '《Abracadabra》', '傲慢舞现象级神曲'), wm('2011', '《Sixth Sense》', '高音封神舞台')],
      members: [mm('JeA', '金孝珍', '队长 / 主唱', '韩', ''), mm('Miryo', '赵美惠', '主 Rap', '韩', ''), mm('Narsha', '朴孝珍', '主唱', '韩', ''), mm('Gain', '孙佳仁', '主舞 / 副唱', '韩', 'Solo 代表《Bloom》')],
      facts: ['从出道至 2026 年零成员退出，保持四人完整阵容。']
    },
    {
      id: '2am', name: '2AM', en: '2AM', gen: 2, company: 'jyp',
      debut: '2008.07.11', state: 'reunion', status: '活跃重组', type: '男团', fandom: 'I AM',
      tagline: 'JYP 打造的抒情版“One Day”传奇', wiki: '2AM (band)', accent: '#ff6b6b', origin: 'JYP / Big Hit 联合运营',
      story: '与猛兽团 2PM 同属“One Day”企划，2AM 专攻极致抒情唱功，《死也不能放开你》由方时赫制作，横扫 2010 年韩国年度音源大赏！',
      works: [wm('2008', '《This Song》', '出道抒情曲'), wm('2010', '《Never Let You Go》', '方时赫代表作，年度音源冠军'), wm('2012', '《I Wonder If You Hurt Like Me》', '抒情高分曲')],
      members: [mm('Jo Kwon', '赵权', '队长 / 主唱', '韩', '综艺名场面'), mm('Changmin', '李昶旻', '主唱', '韩', ''), mm('Seulong', '任瑟雍', '副唱', '韩', ''), mm('Jinwoon', '郑珍云', '副唱 / 忙内', '韩', '')],
      facts: ['当年曾由方时赫的 Big Hit 协助运营管理，是 JYP 与 Big Hit 早期合作的历史注脚。']
    },
    {
      id: 'blockb', name: 'Block B', en: 'Block B', gen: 2, company: 'indie',
      debut: '2011.04.15', state: 'hiatus', status: '个人活跃 / 不定期合体', type: '男团', fandom: 'BBC',
      tagline: 'Zico 起步的“坏男孩嘻哈”异类男团', wiki: 'Block B', accent: '#ff6b6b', origin: 'Seven Seasons',
      story: '彻底告别花美男滤镜，以鬼马、夸张、高燃嘻哈在二三代男团独树一帜。队长 Zico 后来创立 KOZ 并并入 HYBE，推出 BOYNEXTDOOR。',
      works: [wm('2013', '《Very Good》', '首次一位爆发曲'), wm('2014', '《H.E.R》', '国民热曲'), wm('2016', '《Toy》', '抒情嘻哈转型巅峰')],
      members: [mm('Zico', '禹智皓', '队长 / 主 Rap / 制作', '韩', 'KOZ 创始人 / 《Any Song》'), mm('Taeil', '李泰欥', '主唱', '韩', ''), mm('B-Bomb', '李敏赫', '主舞', '韩', ''), mm('Jaehyo', '安宰孝', '副唱', '韩', ''), mm('U-Kwon', '金有权', '主舞', '韩', ''), mm('Park Kyung', '朴经', 'Rap / 制作', '韩', ''), mm('P.O', '表志勋', 'Rap / 演员', '韩', '《酒店德鲁纳》')],
      facts: ['Zico 的制作人地位奠定了后续 KOZ 与 HYBE 并购的故事线。']
    },
    {
      id: 'bravegirls', name: 'BBGIRLS（Brave Girls）', en: 'BBGIRLS / Brave Girls', gen: 2, company: 'brave',
      debut: '2011.04.08', state: 'active', status: '以 BBGIRLS 继续活动', type: '女团', fandom: 'BBee / Fearless',
      tagline: '《Rollin’》书写 K-pop 史上最燃逆袭神话', wiki: 'Brave Girls', accent: '#ff6b6b', origin: 'Brave 企划',
      story: '即将解散的她们因 2017 年军演直拍合集在 2021 年突然爆红，四年旧曲《Rollin’》空降全榜第一并夺得打歌一位，成为无数小团的希望图腾。',
      works: [wm('2017', '《Rollin’》', '发行四年后逆袭登顶韩国 PAK'), wm('2021', '《Chi Mat Ba Ram》', '夏日逆袭延续爆款')],
      members: [mm('Minyoung', '金玟莹', '主唱', '韩', ''), mm('Eunji', '洪恩智', '主舞 / 副唱', '韩', ''), mm('Yuna', '李裕那', '副唱 / 忙内', '韩', ''), mm('Yujeong', '南侑廷', '前副唱', '韩', '', '', '前成员')],
      facts: ['《Rollin’》逆袭事件成为 2021 年韩国娱乐圈现象级社会话题。']
    },

    /* === GEN 03 (+11 → 25) === */
    {
      id: 'btob', name: 'BTOB', en: 'BTOB', gen: 3, company: 'cube',
      debut: '2012.03.21', state: 'active', status: '活跃（6 人）', type: '男团', fandom: 'MELODY',
      tagline: '公认“唱功天花板”的喜剧男团', wiki: 'BTOB', accent: '#6c8cff', origin: 'Cube 企划',
      story: '以极致全开麦和声与反差沙雕综艺感圈粉全韩国，《Missing You》《Only One for Me》等抒情三部曲让男团也能拿韩国国民级音源冠军。',
      works: [wm('2015', '《It’s Okay》', '治愈抒情转型成功'), wm('2017', '《Missing You（想念）》', '国民抒情七冠王'), wm('2018', '《Only One for Me》', '夏日代表作')],
      members: [mm('Eunkwang', '徐恩光', '队长 / 主唱', '韩', ''), mm('Minhyuk', '李旼赫', '主 Rap', '韩', ''), mm('Changsub', '李昌燮', '主唱', '韩', ''), mm('Hyunsik', '任炫植', '主唱 / 制作', '韩', ''), mm('Peniel', '辛东根', 'Rap', '美/韩', ''), mm('Sungjae', '陆星材', '副唱 / 忙内', '韩', '《鬼怪》演员')],
      facts: ['韩国少有的全员主唱级实力派男团，被称为“信听 BTOB”。']
    },
    {
      id: 'vixx', name: 'VIXX', en: 'VIXX', gen: 3, company: 'jellyfish',
      debut: '2012.05.24', state: 'active', status: '活跃 / 个人并行', type: '男团', fandom: 'ST☆RLIGHT',
      tagline: '暗黑幻想与东方美学的“概念男团鼻祖”', wiki: 'VIXX', accent: '#6c8cff', origin: 'Jellyfish 企划',
      story: '吸血鬼、巫毒娃娃、机器人、希腊神话、桃花扇——VIXX 把每一次回归都做成一部完整的舞台剧，直接影响四代男团的世界观与概念竞争。',
      works: [wm('2013', '《Voodoo Doll》', '暗黑概念封神'), wm('2015', '《Chained Up》', '颈链舞爆款'), wm('2017', '《Shangri-La（桃源境）》', '东方美学神舞台')],
      members: [mm('N', '车学沇', '队长 / 主舞', '韩', '演员'), mm('Leo', '郑泽运', '主唱', '韩', '音乐剧'), mm('Ken', '李在焕', '主唱', '韩', ''), mm('Hyuk', '韩相爀', '副唱 / 忙内', '韩', ''), mm('Ravi', '金元植', '前 Rap', '韩', '', '', '前成员'), mm('Hongbin', '李弘彬', '前门面', '韩', '', '', '前成员')],
      facts: ['《桃源境》MBC 歌谣大祭典舞台被誉为韩流国风舞台教科书。']
    },
    {
      id: 'nuest', name: 'NU’EST', en: 'NU’EST', gen: 3, company: 'pledis',
      debut: '2012.03.15', state: 'disbanded', status: '2022 解散', type: '男团', fandom: 'L.O.Λ.E',
      tagline: '借《Produce 101 S2》逆袭重生的奇迹男团', wiki: 'NU’EST', accent: '#6c8cff', origin: 'Pledis 企划',
      story: '出道即凭《FACE》创当时男团出道曲播放纪录，沉寂后四位成员回炉参加《Produce 101 S2》全员翻红，成为 Pledis 的励志传奇。',
      works: [wm('2012', '《FACE》', '反校园暴力出道曲'), wm('2017', '《Hello》', '时隔四年逆袭重回榜单'), wm('2019', '《BET BET》', '完整体打歌一位')],
      members: [mm('JR', '金钟炫', '队长 / Rap', '韩', ''), mm('Aron', '郭英敏', '副唱', '美/韩', ''), mm('Baekho', '姜东昊', '主唱', '韩', ''), mm('Minhyun', '黄旼炫', '主唱 / 门面', '韩', 'Wanna One / 演员'), mm('Ren', '崔珉起', '副唱 / 忙内', '韩', '')],
      facts: ['HYBE 收购 Pledis 前的核心资产之一。']
    },
    {
      id: 'aoa', name: 'AOA', en: 'AOA', gen: 3, company: 'fnc',
      debut: '2012.07.30', state: 'hiatus', status: '实质解散', type: '女团', fandom: 'ELVIS',
      tagline: '三代性感流行舞曲巅峰代表', wiki: 'AOA (group)', accent: '#6c8cff', origin: 'FNC 企划',
      story: '由早期乐队概念转型勇敢兄弟制作的舞曲女团，《Miniskirt》《Short Hair》《Heart Attack》连续三连爆，雪炫成为三代国民广告宠儿。',
      works: [wm('2014', '《Miniskirt（短裙）》', '翻身成名神曲'), wm('2014', '《Like a Cat》', '猫女经典舞台'), wm('2015', '《Heart Attack》', '三代夏日爆款')],
      members: [mm('Seolhyun', '金雪炫', '门面 / 副唱', '韩', '演员'), mm('Hyejeong', '申惠晶', '主唱', '韩', ''), mm('Chanmi', '金澯美', '主舞 / 忙内', '韩', ''), mm('Jimin', '申智珉', '前队长 / Rap', '韩', '', '', '前成员'), mm('Choa', '朴草娥', '前主唱', '韩', '', '', '前成员'), mm('Yuna', '徐酉奈', '前主唱', '韩', '', '', '前成员')],
      facts: ['《Heart Attack》曾长期霸占韩国 KTV 热门女团曲前列。']
    },
    {
      id: 'exid', name: 'EXID', en: 'EXID', gen: 3, company: 'indie',
      debut: '2012.02.16', state: 'reunion', status: '十周年重组 / 个人并行', type: '女团', fandom: 'LEGGO',
      tagline: '一支饭拍直拍改写 K-pop 传播史的逆袭传奇', wiki: 'EXID', accent: '#6c8cff', origin: 'AB / Banana Culture',
      story: '原本濒临解散的 EXID，因 2014 年 Hani 一支《Up & Down》路演直拍在 YouTube 疯传而奇迹逆袭夺冠，从此“直拍（Fancam）”成为 K-pop 工业核心宣传武器。',
      works: [wm('2014', '《Up & Down（上下）》', '直拍逆袭封神曲'), wm('2015', '《Ah Yeah》', '高人气延续'), wm('2017', '《DDD》', '成熟复古爆款')],
      members: [mm('Solji', '许率智', '队长 / 主唱', '韩', '蒙面歌王初代歌王'), mm('LE', '安孝珍', '主 Rap / 制作', '韩', ''), mm('Hani', '安喜延', '领舞 / 门面', '韩', '现象级直拍'), mm('Hyerin', '徐惠潾', '主唱', '韩', ''), mm('Jeonghwa', '朴正花', '主舞 / 忙内', '韩', '')],
      facts: ['Hani《Up & Down》直拍开启了韩流“万物皆可直拍出圈”的时代。']
    },
    {
      id: 'wjsn', name: 'WJSN（宇宙少女）', en: 'Cosmic Girls / WJSN', gen: 3, company: 'starship',
      debut: '2016.02.25', state: 'active', status: '部分成员活跃 / 团体间歇', type: '女团', fandom: 'UJUNG',
      tagline: '星座世界观与大型队列女团代表', wiki: 'WJSN', accent: '#6c8cff', origin: 'Starship × Yuehua',
      story: '由 Starship 与乐华联合打造，13 人梦幻星座概念曾席卷中韩，代表作《Secret》《As You Wish》每年元旦逆袭登顶韩国音源榜。',
      works: [wm('2016', '《Secret（是秘密呀）》', '梦幻星座代表作'), wm('2019', '《As You Wish》', '韩国元旦许愿第一神曲'), wm('2021', '《UNNATURAL》', '成熟转型')],
      members: [mm('Seola', '金炫廷', '主唱', '韩', ''), mm('Bona', '金知妍', '门面 / 副唱', '韩', '演员《二十五二十一》'), mm('Exy', '秋昭贞', '队长 / Rap', '韩', ''), mm('Soobin', '朴秀斌', '主唱', '韩', ''), mm('Yeonjung', '俞延静', '主唱', '韩', 'I.O.I'), mm('Dayoung', '任多荣', '主唱', '韩', ''), mm('Cheng Xiao', '程潇', '前舞蹈 / 中国线', '中', '', '', '前成员'), mm('Meiqi', '孟美岐', '前主舞', '中', '', '', '前成员'), mm('Xuanyi', '吴宣仪', '前副唱', '中', '', '', '前成员')],
      facts: ['《As You Wish》连续多年在 1 月 1 日零点夺得 MelOn 第一名。']
    },
    {
      id: 'ohmygirl', name: 'Oh My Girl', en: 'Oh My Girl', gen: 3, company: 'wm',
      debut: '2015.04.20', state: 'active', status: '活跃（6 人）', type: '女团', fandom: 'MIRACLE',
      tagline: '把梦幻童话唱成国民爆款的音源女王', wiki: 'Oh My Girl', accent: '#6c8cff', origin: 'WM 企划',
      story: '凭借《Closer》《Secret Garden》累积顶级口碑，2019 年《Queendom》封神后，2020 年凭《Nonstop》《Dolphin》实现职业生涯大爆发。',
      works: [wm('2015', '《Closer》', '星座编舞神作'), wm('2018', '《Secret Garden》', '首次一位代表作'), wm('2020', '《Nonstop》', '音源霸榜神曲'), wm('2021', '《Dun Dun Dance》', '夏日长跑爆款')],
      members: [mm('Hyojung', '崔效定', '队长 / 主唱', '韩', ''), mm('Mimi', '金美贤', '主 Rap', '韩', '综艺大热'), mm('YooA', '柳諟我', '主舞 / 副唱', '韩', 'Solo《Bon Voyage》'), mm('Seunghee', '玄胜熙', '主唱', '韩', ''), mm('Yubin', '裴有彬', '副唱', '韩', ''), mm('Arin', '崔乂园', '忙内 / 演员', '韩', ''), mm('Jiho', '金祉呼', '前成员', '韩', '', '', '前成员')],
      facts: ['《Dolphin》作为非主打收录曲创下超长音源在榜纪录。']
    },
    {
      id: 'day6', name: 'DAY6', en: 'DAY6', gen: 3, company: 'jyp',
      debut: '2015.09.07', state: 'active', status: '活跃（4 人）', type: '男团', fandom: 'My Day',
      tagline: '全员词曲全能、十年登顶韩国音源的国民乐队', wiki: 'Day6', accent: '#6c8cff', origin: 'JYP 企划',
      story: 'JYP 旗下首支摇滚乐队，早期靠极高词曲质量在海外和乐迷圈积累口碑；2024 年全员退伍后《You Were Beautiful》《Time of Our Life》《HAPPY》集体霸榜，彻底晋升国民级乐队！',
      works: [wm('2017', '《You Were Beautiful》', '韩国永恒失恋神曲'), wm('2019', '《Time of Our Life》', '青春一页逆袭登顶'), wm('2024', '《Welcome to the Show》', '国民乐队巅峰回归'), wm('2024', '《HAPPY》', '横扫全韩年榜')],
      members: [mm('Sungjin', '朴晟镇', '队长 / 主唱 / 吉他', '韩', ''), mm('Young K', '姜永现', '主唱 / 贝斯 / 词曲', '韩', ''), mm('Wonpil', '金元弼', '主唱 / 键盘', '韩', ''), mm('Dowoon', '尹度云', '鼓手 / 忙内', '韩', ''), mm('Jae', '朴再兴', '前吉他 / 主唱', '美/韩', '', '', '前成员')],
      facts: ['2024 年完成 K-pop 乐队史上罕见的多首老歌与新曲同时霸占 MelOn 前十奇观。']
    },
    {
      id: 'dreamcatcher', name: 'Dreamcatcher', en: 'Dreamcatcher', gen: 3, company: 'indie',
      debut: '2017.01.13', state: 'active', status: '活跃（7 人）', type: '女团', fandom: 'InSomnia',
      tagline: '硬核摇滚×暗黑噩梦叙事的全球女团', wiki: 'Dreamcatcher (group)', accent: '#6c8cff', origin: 'Happyface / DCC',
      story: '在清纯与 Girl Crush 当道的三代女团中孤军突围，坚持把 J-Rock/金属吉他写进 K-pop 舞曲，凭借惊人现场稳度在欧美收获庞大铁粉。',
      works: [wm('2017', '《Chase Me》', '噩梦系列开篇'), wm('2020', '《Scream》', '摇滚反乌托邦巅峰'), wm('2022', '《MAISON》', '环保主题夺得生涯首冠')],
      members: [mm('JiU', '金玟祉', '队长 / 副唱', '韩', ''), mm('SuA', '金宝拉', '主舞', '韩', ''), mm('Siyeon', '李始娟', '主唱', '韩', ''), mm('Handong', '韩东', '副唱', '中', ''), mm('Yoohyeon', '金裕贤', '领唱', '韩', ''), mm('Dami', '李愈彬', '主 Rap', '韩', ''), mm('Gahyeon', '李佳泫', '副唱 / 忙内', '韩', '')],
      facts: ['证明小公司深耕垂直音乐品类也能稳定进行多轮欧美世界巡演。']
    },
    {
      id: 'pentagon', name: 'PENTAGON', en: 'PENTAGON', gen: 3, company: 'cube',
      debut: '2016.10.10', state: 'hiatus', status: '个人活跃 / 分属不同公司', type: '男团', fandom: 'UNIVERSE',
      tagline: '《Shine》全网洗脑的自作曲男团', wiki: 'Pentagon (South Korean band)', accent: '#6c8cff', origin: 'Cube 企划',
      story: '由队长 Hui 与成员高度主导词曲创作，2018 年《Shine》以魔性键盘与锤子舞席卷全球，是 Cube 创作系基因的又一代表。',
      works: [wm('2018', '《Shine（闪耀）》', '全球病毒级神曲'), wm('2020', '《Daisy》', '夺得生涯打歌一位')],
      members: [mm('Hui', '李会泽', '队长 / 主唱 / 制作', '韩', ''), mm('Jinho', '赵珍虎', '主唱', '韩', ''), mm('Hongseok', '梁洪硕', '主唱', '韩', ''), mm('Shinwon', '高信源', '副唱', '韩', ''), mm('Yeo One', '吕畅九', '副唱', '韩', ''), mm('Yanan', '闫桉', '副唱', '中', ''), mm('Yuto', '安达祐人', 'Rap', '日', ''), mm('Kino', '姜炯求', '主舞', '韩', ''), mm('Wooseok', '郑禹奭', '主 Rap / 忙内', '韩', ''), mm('Dawn', '金晓钟', '前成员', '韩', '', '', '前成员')],
      facts: ['Hui 同时为 Wanna One 创作了国民神曲《Energetic》与《Never》。']
    },
    {
      id: 'theboyz', name: 'THE BOYZ', en: 'The Boyz', gen: 3, company: 'ist',
      debut: '2017.12.06', state: 'active', status: '活跃（11 人）', type: '男团', fandom: 'THE B',
      tagline: '《Road to Kingdom》封神的 11 人表演型男团', wiki: 'The Boyz (South Korean group)', accent: '#6c8cff', origin: 'Cre.ker / IST → One Hundred',
      story: '全员高颜值门面级设定叠加极具张力的多人道具舞台，在《Road to Kingdom》一战封神，2024 年底全员集体转投新公司 One Hundred 延续完整体。',
      works: [wm('2020', '《The Stealer》', '爆发人气代表作'), wm('2021', '《THRILL RIDE》', '夏日五冠王'), wm('2023', '《ROAR》', '暗黑天使高峰')],
      members: [mm('Sangyeon', '李上渊', '班长 / 主唱', '韩', ''), mm('Jacob', '裴俊英', '领唱', '加/韩', ''), mm('Younghoon', '金泳勋', '门面', '韩', ''), mm('Hyunjae', '李在贤', '门面 / 领唱', '韩', ''), mm('Juyeon', '李柱延', '主舞', '韩', ''), mm('Kevin', '文炯书', '主唱', '加/韩', ''), mm('New', '崔灿熙', '主唱', '韩', ''), mm('Q', '池昌民', '主舞', '韩', ''), mm('Ju Haknyeon', '周鹤年', '领舞', '韩', ''), mm('Sunwoo', '金善旴', '主 Rap', '韩', ''), mm('Eric', '孙英宰', 'Rap / 忙内', '韩', '')],
      facts: ['2024 年创下 11 人全员同步打包转会并保留团名的行业罕见案例。']
    },
    {
      id: 'lovelyz', name: 'Lovelyz', en: 'Lovelyz', gen: 3, company: 'woollim',
      debut: '2014.11.12', state: 'reunion', status: '十周年重组演出', type: '女团', fandom: 'Lovelinus',
      tagline: '尹尚操刀的清纯电子管弦女团美学', wiki: 'Lovelyz', accent: '#6c8cff', origin: 'Woollim 企划',
      story: '以标志性的《Ah-Choo》打造三代清纯女团代表记忆，音乐制作人尹尚注入的复古合成器让 Lovelyz 拥有极高乐评辨识度。',
      works: [wm('2015', '《Ah-Choo》', '国民清纯常青曲'), wm('2016', '《Destiny（我的地球）》', '乐评巅峰代表作')],
      members: [mm('Baby Soul', '李秀晶', '队长 / 主唱', '韩', ''), mm('Jiae', '刘智爱', '副唱', '韩', ''), mm('Jisoo', '徐智秀', '领舞', '韩', ''), mm('Mijoo', '李美珠', '主舞', '韩', '《玩什么好呢》综艺'), mm('Kei', '金志妍', '主唱', '韩', ''), mm('Jin', '朴明恩', '主唱', '韩', ''), mm('Sujeong', '柳洙正', '领唱', '韩', ''), mm('Yein', '郑叡仁', '忙内', '韩', '')],
      facts: ['《Ah-Choo》连续多年霸占韩国街头与广播最常播放女团曲之一。']
    },

    /* === GEN 04 (+8 → 21) === */
    {
      id: 'nmixx', name: 'NMIXX', en: 'NMIXX', gen: 4, company: 'jyp',
      debut: '2022.02.22', state: 'active', status: '活跃（6 人）', type: '女团', fandom: 'NSWER',
      tagline: '“全员 ACE 现场怪物”的 MIXX POP 实验女团', wiki: 'NMIXX', accent: '#3ddc97', origin: 'JYP SQU4D',
      story: 'JYP 四代女团王牌之一，以高难度“拼接曲风（MIXX POP）”著称；早期饱受旋律争议，但凭断层全开麦实力与《DASH》《See that?》口碑销量全面爆发！',
      works: [wm('2022', '《O.O》', '高争议实验出道曲'), wm('2023', '《Love Me Like This》', '口碑回暖首冠'), wm('2024', '《DASH》', '封神回归，实力全网爆夸'), wm('2024', '《See that?（星光闪烁）》', '先锋质感再升级')],
      members: [mm('Lily', '朴珍', '主唱（神级铁肺）', '澳/韩', ''), mm('Haewon', '吴海媛', '队长 / 主唱 / 综艺之神', '韩', ''), mm('Sullyoon', '薛仑娥', '门面 / 领唱', '韩', ''), mm('Bae', '裴真率', '副唱', '韩', ''), mm('Jiwoo', '金智友', '主 Rap / 主舞', '韩', ''), mm('Kyujin', '张圭珍', '忙内 / 主舞', '韩', ''), mm('Jinni', '崔允珍', '前成员', '韩', '', '', '前成员')],
      facts: ['被广泛视为四代女团里现场开麦能力最断层的“六边形女团”。']
    },
    {
      id: 'fromis9', name: 'fromis_9', en: 'fromis_9', gen: 4, company: 'pledis',
      debut: '2018.01.24', state: 'active', status: '转会后持续活跃（5 人）', type: '女团', fandom: 'flover',
      tagline: '把夏日清爽做到极致的音源黑马女团', wiki: 'Fromis 9', accent: '#3ddc97', origin: '《Idol School》→ Pledis',
      story: '通过选秀《Idol School》出道，转入 Pledis 后凭借《WE GO》《DM》《Supersonic》连续交出高口碑夏日主打，2025 年部分成员以新厂牌继续团体活动。',
      works: [wm('2021', '《WE GO》', '疫情期云旅游神曲'), wm('2022', '《DM》', '轻盈迪斯科经典'), wm('2024', '《Supersonic》', '横扫夏日榜一位逆袭')],
      members: [mm('Saerom', '李赛纶', '前队长', '韩', ''), mm('Hayoung', '宋河英', '主唱', '韩', ''), mm('Jiwon', '朴池原', '主唱', '韩', ''), mm('Chaeyoung', '李采映', '主舞', '韩', ''), mm('Nagyung', '李娜炅', '门面', '韩', ''), mm('Jiheon', '白知宪', '忙内', '韩', '')],
      facts: ['《Supersonic》成为 2024 年韩国夏季最强逆袭女团曲之一。']
    },
    {
      id: 'everglow', name: 'EVERGLOW', en: 'EVERGLOW', gen: 4, company: 'yuehua',
      debut: '2019.03.18', state: 'active', status: '活跃（6 人）', type: '女团', fandom: 'FOREVER',
      tagline: '欧美播放量爆炸的硬核 Girl Crush 女团', wiki: 'Everglow', accent: '#3ddc97', origin: 'Yuehua Korea',
      story: '以极致炸裂的 Drop 与欧美夜店电子舞曲在全球收获数亿 MV 播放量，《DUN DUN》《LA DI DA》成为四代 Girl Crush 标志作品。',
      works: [wm('2019', '《Adios》', '海外爆款成名曲'), wm('2020', '《DUN DUN》', '数亿播放名曲'), wm('2020', '《LA DI DA》', 'Billboard 年度最佳 K-pop 冠军曲')],
      members: [mm('E:U', '朴智媛', 'Rap / 主舞', '韩', ''), mm('Sihyeon', '金施贤', '队长 / 领唱', '韩', ''), mm('Mia', '韩恩智', '主唱 / 主舞', '韩', ''), mm('Onda', '曹世林', '领舞', '韩', ''), mm('Aisha', '许庾琳', '主 Rap', '韩', ''), mm('Yiren', '王怡人', '门面 / 忙内', '中', '')],
      facts: ['《LA DI DA》入选 2020 Billboard 乐评年度最佳 K-pop 歌曲第一名。']
    },
    {
      id: 'cravity', name: 'CRAVITY', en: 'CRAVITY', gen: 4, company: 'starship',
      debut: '2020.04.14', state: 'active', status: '活跃（9 人）', type: '男团', fandom: 'LUVITY',
      tagline: 'Starship 承接《Produce X 101》人气的男团', wiki: 'Cravity', accent: '#3ddc97', origin: 'Starship 企划',
      story: '吸收原 X1 成员宋亨俊、姜敏熙，以青春清爽与高难度群舞并行，2024 年赢得《Road to Kingdom: Ace of Ace》总冠军。',
      works: [wm('2020', '《Break all the Rules》', '出道曲'), wm('2023', '《Groovy》', '清爽转型爆款'), wm('2024', '《Love or Die》', '情绪爆发代表')],
      members: [mm('Serim', '朴世琳', '队长 / Rap', '韩', ''), mm('Allen', '马时权', '主舞 / Rap', '美/台', ''), mm('Jungmo', '具廷谟', '领唱', '韩', ''), mm('Woobin', '徐宇斌', '主唱', '韩', ''), mm('Wonjin', '咸元进', '领唱', '韩', ''), mm('Minhee', '姜敏熙', '门面 / 领唱', '韩', '原 X1'), mm('Hyeongjun', '宋亨俊', '主舞', '韩', '原 X1'), mm('Taeyoung', '金太荣', '领舞', '韩', ''), mm('Seongmin', '安成民', '忙内', '韩', '')],
      facts: ['2024 年拿下《Road to Kingdom》第二季冠军，口碑显著跃升。']
    },
    {
      id: 'p1harmony', name: 'P1Harmony', en: 'P1Harmony', gen: 4, company: 'fnc',
      debut: '2020.10.28', state: 'active', status: '活跃（6 人）', type: '男团', fandom: 'P1ece',
      tagline: '在北美巡演与 Billboard 持续破圈的实力男团', wiki: 'P1Harmony', accent: '#3ddc97', origin: 'FNC 企划',
      story: 'FNC 跳出传统乐队套路打造的全能嘻哈表演男团，主唱 Keeho 极具个人魅力，2024 年《Killin’ It》夺得首冠并打入 Billboard 200 前列。',
      works: [wm('2022', '《Doom Du Doom》', '自由嘻哈爆款'), wm('2024', '《Killin’ It》', '生涯打歌首冠')],
      members: [mm('Keeho', '尹起昊', '队长 / 主唱', '加/韩', ''), mm('Theo', '崔太洋', '主唱', '韩', ''), mm('Jiung', '崔智雄', '全能 / 主唱', '韩', ''), mm('Intak', '黄印拓', 'Rap / 舞蹈', '韩', ''), mm('Soul', '白翔太', '主舞', '日/韩', ''), mm('Jongseob', '金钟燮', '主 Rap / 忙内', '韩', '')],
      facts: ['是四代中型公司男团中海外口碑与巡演扩张最稳的代表之一。']
    },
    {
      id: 'fiftyfifty', name: 'FIFTY FIFTY', en: 'FIFTY FIFTY', gen: 4, company: 'attrakt',
      debut: '2022.11.18', state: 'active', status: '五人重组活跃', type: '女团', fandom: 'TWENY',
      tagline: '创下《Cupid》全球神话后重塑出发的小公司奇迹', wiki: 'Fifty Fifty (group)', accent: '#3ddc97', origin: 'ATTRAKT 企划',
      story: '出道仅 4 个月即凭《Cupid》空降 Billboard Hot 100 并最高打至第 17 位，创下当时 K-pop 最快纪录。经历 2023 年合约诉讼后，保留核心 Keena 并加入 4 名新成员于 2024 年重新出发。',
      works: [wm('2023', '《Cupid》', '全球 TikTok 现象级神曲'), wm('2024', '《SOS》', '新五人阵容高口碑回归')],
      members: [mm('Keena', '宋紫敬', '主 Rap / 副唱', '韩', ''), mm('Chanelle', '文香奈儿', '主唱', '美/韩', ''), mm('Yewon', '孙艺媛', '领唱', '韩', ''), mm('Hana', '林夏蓝', '主唱', '韩', ''), mm('Athena', '雅典娜', '忙内', '瑞典/韩', '')],
      facts: ['《Cupid》打破多项非四大社 K-pop 女团的全球流媒体纪录。']
    },
    {
      id: 'loona', name: 'LOONA（今月少女）', en: 'LOONA', gen: 4, company: 'indie',
      debut: '2018.08.19', state: 'hiatus', status: '成员分散重组（ARTMS / Loossemble 等）', type: '女团', fandom: 'Orbit',
      tagline: '耗时 18 个月、12 支单曲打造“月世界宇宙”先驱', wiki: 'Loona', accent: '#3ddc97', origin: 'Blockberry Creative',
      story: '史上企划野心最大的女团之一：出道前先逐月公开 12 位成员个人单曲与 3 支小分队。因公司欠薪诉讼全员胜诉解约后，衍生出 ARTMS、Loossemble、Chuu、Yves 等“多线第二人生”。',
      works: [wm('2018', '《Hi High》', '12 人完整体出道'), wm('2019', '《Butterfly》', '全球乐评封神艺术 MV'), wm('2020', '《So What》', '打歌首冠')],
      members: [mm('HeeJin', '全姬振', 'ARTMS', '韩', ''), mm('Kim Lip', '金定恩', 'ARTMS', '韩', ''), mm('JinSoul', '郑真率', 'ARTMS', '韩', ''), mm('Choerry', '崔艺琳', 'ARTMS', '韩', ''), mm('HaSeul', '曹夏瑟', 'ARTMS', '韩', ''), mm('Chuu', '金智雨', 'Solo / 国民综艺', '韩', ''), mm('Yves', '河秀映', 'Solo 独立音乐', '韩', '')],
      facts: ['直接启发了 Jaden Jeong 后来的 MODHAUS 与 tripleS 去中心化实验。']
    },
    {
      id: 'billlie', name: 'Billlie', en: 'Billlie', gen: 4, company: 'mystic',
      debut: '2021.11.10', state: 'active', status: '活跃（7 人）', type: '女团', fandom: 'Belllie’ve',
      tagline: '悬疑剧情宇宙与 Tsuki 百万直拍女团', wiki: 'Billlie', accent: '#3ddc97', origin: 'Mystic Story',
      story: '主打神秘感与爵士/摇滚融合的叙事概念，成员 Tsuki 因《GingaMingaYo》表情管理直拍引爆全球千万播放。',
      works: [wm('2022', '《GingaMingaYo》', 'Tsuki 神级表情直拍出圈曲'), wm('2023', '《EUNOIA》', '首冠主打')],
      members: [mm('Moon Sua', '文秀雅', '主 Rap', '韩', ''), mm('Suhyeon', '金秀炫', '主唱', '韩', ''), mm('Haram', '金夏蓝', '主唱', '韩', ''), mm('Tsuki', '福富月', '主舞 / 门面', '日', '千万直拍'), mm('Sheon', '金秀妍', '领舞', '韩', ''), mm('Siyoon', '金始允', '主 Rap', '韩', ''), mm('Haruna', '大里春菜', '忙内', '日', '')],
      facts: ['展现了音乐人厂牌 Mystic Story 独特的审美与叙事能力。']
    },
    {
      id: 'onf', name: 'ONF', en: 'ONF', gen: 3, company: 'wm',
      debut: '2017.08.03', state: 'active', status: '活跃（6 人）', type: '男团', fandom: 'FUSE',
      tagline: '五位韩国成员“集体同期入伍”的传奇概念男团', wiki: 'ONF (group)', accent: '#6c8cff', origin: 'WM 企划',
      story: '由制作团队 MonoTree 长期操刀，拥有极高水准的科幻电子流行曲库；五名韩国成员于 2021 年底集体同天入伍，创下最短“军白期”佳话。',
      works: [wm('2021', '《Beautiful Beautiful》', '首次一位名曲'), wm('2024', '《Bye My Monster》', '古典弦乐神曲')],
      members: [mm('Hyojin', '金晓珍', '队长 / 主唱', '韩', ''), mm('E-Tion', '李昌润', '主唱', '韩', ''), mm('Seungjun', '李升俊', '领舞 / 副唱', '韩', ''), mm('Wyatt', '沈宰营', '主 Rap', '韩', ''), mm('Minkyun', '朴珉均', '主唱', '韩', ''), mm('U', '水口裕斗', '主舞 / 忙内', '日', '')],
      facts: ['“全员同步入伍”模式成为后来许多中型男团参考的先例。']
    },

    /* === GEN 05 (+6 → 21) === */
    {
      id: 'triples', name: 'tripleS', en: 'tripleS', gen: 5, company: 'modhaus',
      debut: '2023.02.13', state: 'active', status: '活跃（24 人完整体）', type: '女团', fandom: 'WAV',
      tagline: '24 人完整体、粉丝投票决定主打的去中心化女团', wiki: 'TripleS', accent: '#c58cff', origin: 'MODHAUS 企划',
      story: 'K-pop 史上人数最多的活跃女团！24 位成员自由组合出无数“小分队（DIMENSION）”，《Girls Never Die》更以震撼群舞与青春痛感拿下五代口碑巅峰。',
      works: [wm('2023', '《Rising》', '十人初集合出道'), wm('2023', '《Girls’ Capitalism》', 'LOVElution 大热曲'), wm('2024', '《Girls Never Die》', '24 人完整体封神主打')],
      members: [mm('SeoYeon', '尹舒妍', 'S1', '韩', ''), mm('HyeRin', '郑慧潾', 'S2', '韩', ''), mm('JiWoo', '李知禹', 'S3 / 主唱', '韩', ''), mm('ChaeYeon', '金采嬿', 'S4', '韩', ''), mm('YooYeon', '金琉然', 'S5 / 门面', '韩', ''), mm('NaKyoung', '金娜景', 'S7 / BIBI 妹妹', '韩', ''), mm('Xinyu', '周心语', 'S15', '中', ''), mm('Sohyun', '朴昭贤', 'S14 / 创作', '韩', '')],
      facts: ['（注：完整体共 24 位成员，此处精选核心代表成员。）', '用区块链数字小卡 + 粉丝投票重构了偶像与粉丝的决策关系。']
    },
    {
      id: 'plave', name: 'PLAVE', en: 'PLAVE', gen: 5, company: 'vlast',
      debut: '2023.03.12', state: 'active', status: '活跃（5 人）', type: '男团', fandom: 'PLLI',
      tagline: '改写 K-pop 历史的现象级实时动捕虚拟男团', wiki: 'Plave', accent: '#c58cff', origin: 'VLAST 企划',
      story: '五位成员亲自作曲作词编舞，通过实时动作捕捉化身二次元漫画男主与粉丝互动，2024 年横扫韩国音源榜一位、实体百万销量与 KSPO Dome 万人演唱会！',
      works: [wm('2023', '《Wait for you》', '出道单曲'), wm('2024', '《WAY 4 LUV》', '夺得虚拟偶像首个无线台一位'), wm('2025', '《Dash》', '突破百万销量代表')],
      members: [mm('Yejun', '南艺俊', '队长 / 主唱 / 制作', '韩', ''), mm('Noah', '韩诺亚', '主唱 / 制作', '韩', ''), mm('Bamby', '蔡丰玖', '主舞 / 编舞', '韩', ''), mm('Eunho', '都银虎', '主 Rap / 制作', '韩', ''), mm('Hamin', '柳河玟', '主舞 / Rap / 忙内', '韩', '')],
      facts: ['打破“虚拟偶像只是噱头”的偏见，成为第五代最特殊也最成功的新物种。']
    },
    {
      id: 'qwer', name: 'QWER', en: 'QWER', gen: 5, company: 'indie',
      debut: '2023.10.18', state: 'active', status: '活跃（4 人）', type: '女团', fandom: 'Bawige',
      tagline: '从网红企划逆袭霸榜韩国全网的二次元女子乐队', wiki: 'QWER', accent: '#c58cff', origin: 'Tamago Production',
      story: '由网红/创作者组成、记录真实零基础练乐器过程的四人民谣摇滚乐队。没想到《T.B.H（烦恼中毒）》连续几个月杀进 MelOn 前三，成为五代最大黑马！',
      works: [wm('2023', '《Discord》', '出道曲逆袭'), wm('2024', '《T.B.H（烦恼中毒）》', '2024 韩国现象级年榜神曲'), wm('2024', '《My Name is Malguem》', '首拿打歌一位')],
      members: [mm('Chodan', '洪智慧', '队长 / 鼓手', '韩', ''), mm('Magenta', '李雅熙', '贝斯', '韩', ''), mm('Hina', '张娜英', '吉他 / 键盘', '韩', ''), mm('Siyeon', '李始娟', '主唱 / 吉他', '韩', '原 NMB48')],
      facts: ['证明在短视频时代，“成长养成叙事 + 极致抓耳副歌”同样能打穿主流女团赛道。']
    },
    {
      id: 'nexz', name: 'NEXZ', en: 'NEXZ', gen: 5, company: 'jyp',
      debut: '2024.05.20', state: 'active', status: '活跃（7 人）', type: '男团', fandom: 'NEX2Y',
      tagline: 'JYP × Sony 打造的次世代街头表演男团', wiki: 'Nexz', accent: '#c58cff', origin: '《Nizi Project S2》',
      story: '继 NiziU 之后通过《Nizi Project S2》诞生，主打高燃街舞能量与日韩双栖，象征 JYP 区域多厂牌模式的男团延伸。',
      works: [wm('2024', '《Ride the Vibe》', '全球出道单曲'), wm('2024', '《NALLINA》', '强化街头嘻哈能量')],
      members: [mm('Tomoya', '植村朋哉', '队长 / 全能', '日', ''), mm('Yu', '富安悠', '主舞 / 门面', '日', ''), mm('Haru', '井上阳', '主舞', '日', ''), mm('So Geon', '苏建', '副唱', '韩/日', ''), mm('Seita', '河嶋星太', '副唱', '日', ''), mm('Hyui', '小森优阳', 'Rap', '日', ''), mm('Yuki', '西山裕贵', '主唱 / 忙内', '日', '')],
      facts: ['代表 JYP 持续深耕日本练习生体系与本地化造星战略。']
    },
    {
      id: 'youngposse', name: 'YOUNG POSSE', en: 'YOUNG POSSE', gen: 5, company: 'dsp',
      debut: '2023.10.18', state: 'active', status: '活跃（5 人）', type: '女团', fandom: 'TELEPOSSE',
      tagline: 'DSP/RBW 打造的硬核西海岸复古嘻哈怪少女团', wiki: 'Young Posse', accent: '#c58cff', origin: 'DSP × Beats',
      story: '完全不走五代甜美 Y2K 路线，一头扎进 90 年代美式西海岸老学校嘻哈与恶搞美学，被誉为“DSP 文艺复兴小怪兽”。',
      works: [wm('2023', '《MACARONI CHEESE》', '鬼马嘻哈出道'), wm('2024', '《XXL》', '向经典嘻哈致敬出圈'), wm('2024', '《ATE THAT》', 'GTA 复古恶搞 MV')],
      members: [mm('Sunhye', '郑善惠', '队长 / Rap', '韩', ''), mm('Yeonjung', '魏延静', '主舞 / Rap', '韩', ''), mm('Jiana', '卢智安', '主唱', '韩', ''), mm('Doeun', '金度恩', 'Rap', '韩', ''), mm('Jieun', '韩智恩', '忙内', '韩', '')],
      facts: ['让老牌巨头 DSP 在被 RBW 收购后重新获得鲜明五代辨识度。']
    },
    {
      id: 'evnne', name: 'EVNNE', en: 'EVNNE', gen: 5, company: 'jellyfish',
      debut: '2023.09.19', state: 'active', status: '活跃（7 人）', type: '男团', fandom: 'ENNVE',
      tagline: 'Boys Planet 遗珠集结的高完成度派生男团', wiki: 'Evnne', accent: '#c58cff', origin: 'Jellyfish / Boys Planet 衍生',
      story: '集结了《Boys Planet》总决赛高人气落选练习生，被称作“复仇者联盟级派生团”，出道仅四个月即凭《UGLY》拿到打歌一位！',
      works: [wm('2023', '《TROUBLE》', '强势出道'), wm('2024', '《UGLY》', '夺得生涯双冠一位')],
      members: [mm('Keita', '寺园佳汰', '队长 / Rap', '日', ''), mm('Park Hanbin', '朴瀚彬', '主舞 / 领唱', '韩', ''), mm('Lee Jeonghyeon', '李政县', 'Rap / 门面', '韩', ''), mm('Yoo Seungeon', '刘昇彦', '主唱', '韩', ''), mm('Ji Yunseo', '池允瑞', '领唱', '韩', ''), mm('Mun Junghyun', '文净泫', '副唱', '韩', ''), mm('Park Jihoo', '朴祉厚', '忙内 / Rap', '韩', '')],
      facts: ['开创了 Mnet 选秀时代“落选热门练习生也能迅速组团爆发”的新路径。']
    }
  ];

  NEW_GROUPS.forEach((g) => {
    if (!K.groups.some((x) => x.id === g.id)) K.groups.push(g);
  });

  /* ---------- 3. 评级 S / A / B / C 映射 ---------- */
  const NEW_TIERS = {
    // GEN 01
    flytothesky: 'A', turbo: 'A', koyote: 'A',
    // GEN 02
    ftisland: 'A', infinite: 'A', tara: 'A', apink: 'A', browneyedgirls: 'A', '2am': 'A', blockb: 'A',
    afterschool: 'B', teentop: 'B', b1a4: 'B', bravegirls: 'B',
    // GEN 03
    btob: 'A', vixx: 'A', aoa: 'A', exid: 'A', ohmygirl: 'A', day6: 'A', theboyz: 'A',
    nuest: 'B', wjsn: 'B', dreamcatcher: 'B', pentagon: 'B', lovelyz: 'B', onf: 'B',
    // GEN 04
    nmixx: 'A',
    fromis9: 'B', everglow: 'B', cravity: 'B', p1harmony: 'B', fiftyfifty: 'B', loona: 'B', billlie: 'C',
    // GEN 05
    plave: 'A',
    triples: 'B', qwer: 'B', nexz: 'B',
    youngposse: 'C', evnne: 'C'
  };
  if (K.tiers && K.tiers.group) {
    Object.assign(K.tiers.group, NEW_TIERS);
  }

  /* ---------- 4. 粉丝文化补充 ---------- */
  const NEW_FAN = {
    flytothesky: ['Fly High', '天蓝', '—', '', '代表 SM 时代 R&B 双人组黄金年代。'],
    turbo: ['—', '—', '—', '', '跨世代国民舞曲回忆。'],
    koyote: ['—', '天蓝', '—', '', '韩国夏季音乐节永恒氛围王。'],
    ftisland: ['PRIMADONNA', '黄色', 'Pentastick（黄旗应援棒）', '', '象征乐队与粉丝互相成就的第一女主角。'],
    infinite: ['INSPIRIT', '珍珠金属金', 'Yeobong', '', '金色应援海与极致整齐应援口号闻名。'],
    tara: ['QUEEN’S', '珍珠象牙白', 'Crown Stick', '', '中韩日三地拥有极强情怀记忆。'],
    afterschool: ['Play Girlz', '—', '—', '', '小分队 Orange Caramel 也拥有标志性应援文化。'],
    apink: ['PANDA', '草莓牛奶粉', 'Panda Bong', '', '熊猫应援棒是二代最可爱应援棒之一。'],
    teentop: ['Angel', '珍珠浅薰衣草', '—', '', '粉丝以“天使”自称。'],
    b1a4: ['BANA', '萌芽绿', 'Bbongyi Bong', '', '取自“迷上你”的韩语谐音。'],
    browneyedgirls: ['Everlasting', '黑+金', '—', '', '代表成熟女团的长期守护。'],
    '2am': ['I AM', '金属灰', '—', '', '与 2PM 粉丝名 HOTTEST 形成“午后与清晨”呼应。'],
    blockb: ['BBC', '黄+黑条纹', 'Honey Bong（蜜蜂棒）', '', '蜂窝与蜜蜂造型极具辨识度。'],
    bravegirls: ['BBee / Fearless', '—', '—', '', '逆袭期间军迷与路人齐声应援的传奇画面。'],
    btob: ['MELODY', 'Slow Blue', 'Trumpet Bong（喇叭棒）', '', '寓意没有旋律（Melody）就无法诞生 BTOB 的音乐。'],
    vixx: ['ST☆RLIGHT', '海军蓝+闪耀金', 'Byulbit Bong（星光棒）', '', '星光般照亮 VIXX 概念舞台。'],
    nuest: ['L.O.Λ.E', '深粉+霓虹绿', 'Banjjak Bong', '', '由韩文团名首字母拼出 LOVE。'],
    aoa: ['ELVIS', '—', '—', '', '对应出道主打《Elvis》。'],
    exid: ['LEGGO', '—', '—', '', '寓意“Let’s go!”一起往前走。'],
    wjsn: ['UJUNG（友情）', '玫瑰石英蓝/珊瑚', 'Ujung Bong', '', '既是友情也是“宇宙站”双关。'],
    ohmygirl: ['MIRACLE', '三色 pastel', 'Deer Bong（小鹿棒）', '', '小鹿造型应援棒颜值极高。'],
    day6: ['My Day', '薄荷绿', 'My Day Light Band（手环）', '', '标志性可穿戴手环式应援灯，方便摇滚现场拍手！'],
    dreamcatcher: ['InSomnia', '—', 'Mongmongie（魔杖长棒！）', '', '可以无限加长拼接成超长法杖的应援棒闻名全网。'],
    pentagon: ['UNIVERSE', '藏青色', 'UniBong', '', '你就是我的宇宙。'],
    theboyz: ['THE B', '—', 'Megaphone Bong（扩音器应援棒！）', '', '喇叭状心形应援棒极具辨识度。'],
    lovelyz: ['Lovelinus', '—', '—', '', '寓意在 Lovelyz 身边的粉丝。'],
    onf: ['FUSE', '—', '—', '', '融合彼此电路的意象。'],
    nmixx: ['NSWER', '—', 'MIXXSTICK', '', '象征北南东西与解答（Answer）。'],
    fromis9: ['flover', '—', '—', '', '寓意粉丝与团体共同绽放的幸福瞬间。'],
    everglow: ['FOREVER', '—', '—', '', '永远站在彼此这边。'],
    cravity: ['LUVITY', '—', 'Remembrance Bong', '', '爱与重力结合。'],
    p1harmony: ['P1ece', '—', 'P1ece Bong', '', '粉丝是拼图最后一块核心。'],
    fiftyfifty: ['TWENY', '—', '—', '', '对应 Fifty Fifty 的镜像数字寓意。'],
    loona: ['Orbit', '—', 'Crown Staff（长冠法杖棒）', '', '史上最长、最具仪式感的皇冠应援棒之一。'],
    billlie: ['Belllie’ve', '—', '—', '', 'Believe 与团名的双关。'],
    triples: ['WAV', '—', '—', '', '象征粉丝如电波般连接 24 位成员。'],
    plave: ['PLLI', '—', '哑铃应援棒（超有梗！）', '', '“哑铃”造型应援棒成为五代最爆笑周边之一。'],
    qwer: ['Bawige（螃蟹）', '—', '—', '', '源于团内可爱梗，极具二次元社群氛围。'],
    nexz: ['NEX2Y', '—', '—', '', '寓意永远在彼此身边。'],
    youngposse: ['TELEPOSSE', '—', '—', '', '复古电波怪少女意象。'],
    evnne: ['ENNVE', '—', '—', '', 'Evening 衍生寓意。']
  };
  K.fanculture = K.fanculture || {};
  Object.assign(K.fanculture, NEW_FAN);

  /* ---------- 5. 应援色板补充（用于动态换肤/PK） ---------- */
  const NEW_COLORS = {
    flytothesky: ['#6ea8fe', '#d0e2ff'], turbo: ['#ff6b4a', '#ffd452'], koyote: ['#4fc3f7', '#ffe066'],
    ftisland: ['#ffd60a', '#fff099'], infinite: ['#e5b93a', '#fff0b3'], tara: ['#f4efe6', '#d4a373'],
    afterschool: ['#ff7a59', '#ffd166'], apink: ['#ff88b8', '#ffd1e4'], teentop: ['#c4a8ff', '#e4d8ff'],
    b1a4: ['#8be04e', '#d2f7b0'], browneyedgirls: ['#d4af37', '#262028'], '2am': ['#9ca3af', '#e5e7eb'],
    blockb: ['#ffd43b', '#1c1c22'], bravegirls: ['#4cc9f0', '#ffe066'],
    btob: ['#58a6ff', '#a8d5ff'], vixx: ['#4f6dff', '#ffd452'], nuest: ['#ff5ca8', '#3ef2b2'],
    aoa: ['#ff4d6d', '#ff9ab0'], exid: ['#ff5e78', '#b983ff'], wjsn: ['#ff94c2', '#7cb8ff'],
    ohmygirl: ['#a8e6cf', '#ffccd5'], day6: ['#3ddc97', '#9cf5ce'], dreamcatcher: ['#ff3855', '#2a1622'],
    pentagon: ['#5a7dff', '#c5d2ff'], theboyz: ['#ff5e78', '#ffccd5'], lovelyz: ['#ff9ec4', '#ffd9e8'],
    onf: ['#54b4ff', '#ffd452'],
    nmixx: ['#4dd4ff', '#ff5ca8'], fromis9: ['#ff9a62', '#ffccd5'], everglow: ['#c084ff', '#ff5ca8'],
    cravity: ['#ff5e78', '#a0c4ff'], p1harmony: ['#ff8547', '#ffd452'], fiftyfifty: ['#ff8ad4', '#ffe1f2'],
    loona: ['#a855f7', '#ff5ca8'], billlie: ['#8c9eff', '#ff80ab'],
    triples: ['#b8ff4f', '#ff7ab8'], plave: ['#6eb5ff', '#c084ff'], qwer: ['#ff5e8e', '#5ce1e6'],
    nexz: ['#ff7847', '#4dd4ff'], youngposse: ['#ff4d4d', '#ffd60a'], evnne: ['#7c5cff', '#3ef2b2']
  };
  K.fanColors = K.fanColors || {};
  Object.assign(K.fanColors, NEW_COLORS);

  /* ---------- 6. 重点争议记录补充（仅收录公开司法/官方/重大事件） ---------- */
  if (K.controversies && K.controversies.group) {
    Object.assign(K.controversies.group, {
      ftisland: [{ y: '2019', type: 'legal', title: '前队长崔钟勋卷入郑俊英聊天室案', text: '崔钟勋因涉非法拍摄及集体性侵等重罪退出 FTISLAND 并获刑；组合此后重组持续活动。' }],
      tara: [{ y: '2012', type: 'dispute', title: '“孤立风波”引发全网抵制', text: '2012 年成员变动与网络截图引发重大舆论海啸，团体在韩国事业重挫；多年后多名工作人员发声澄清部分传言，但巅峰期已受重创。' }],
      aoa: [{ y: '2020', type: 'allegation', title: '前成员珉娥指控队内霸凌', text: '珉娥公开指控前队长智珉长期施压导致退团，智珉随后道歉并退队；事件令 AOA 活动彻底停摆。' }],
      vixx: [{ y: '2023', type: 'legal', title: '前成员 Ravi 兵役作弊案', text: 'Ravi 因涉嫌虚假诊断逃避兵役被判缓刑并退出 VIXX，随后重新以社会服务要员身份履行兵役。' }],
      fiftyfifty: [{ y: '2023—2024', type: 'contract', title: '原成员专属合约诉讼与重组', text: '《Cupid》爆红后原成员申请解除合约引发巨大版权与经纪权争议；最终仅 Keena 回归 ATTRAKT 并率领新成员重组。' }],
      loona: [{ y: '2022—2023', type: 'contract', title: '全员胜诉解约与薪资纠纷', text: '因公司严重拖欠收益与单方面开除 Chuu，12 位成员先后通过法院禁令成功脱离原公司，开启多团重组。' }]
    });
  }

  /* ---------- 7. 补充关系网络边 ---------- */
  const NEW_RELATIONS = [
    { a: 'rbw', b: 'wm', type: 'capital', label: '2021 收购', note: 'RBW 收购 WM Entertainment（B1A4、Oh My Girl、ONF）。' },
    { a: 'blockb', b: 'koz', type: 'alumni', label: 'Zico 创业', note: 'Block B 队长 Zico 创立 KOZ Entertainment，后于 2020 年并入 HYBE。' },
    { a: '2pm', b: '2am', type: 'lineage', label: 'One Day 双生团', note: '同属 JYP“One Day”企划，2PM 主打野兽唱跳、2AM 主打极致抒情。' },
    { a: 'wjsn', b: 'ioi', type: 'alumni', label: '俞延静联动', note: 'I.O.I 主唱俞延静加入 Starship 的宇宙少女。' },
    { a: 'nuest', b: 'wannaone', type: 'alumni', label: '黄旼炫入团', note: '黄旼炫通过《Produce 101 S2》以 Wanna One 身份活动并带动 NU’EST 翻红。' },
    { a: 'zerobaseone', b: 'evnne', type: 'survival', label: 'Boys Planet 兄弟团', note: '均诞生自 Mnet《Boys Planet》节目体系。' },
    { a: 'loona', b: 'triples', type: 'lineage', label: 'Jaden Jeong 企划传承', note: '制作人郑炳基先后主导 LOONA 与 tripleS，延续个人宇宙到去中心化矩阵。' },
    { a: 'infinite', b: 'teentop', type: 'compare', label: '二代刀群舞双雄', note: '同以惊人整齐度与高速编舞成为二代男团舞台标杆。' },
    { a: 'ftisland', b: 'cnblue', type: 'lineage', label: 'FNC 乐队传承', note: 'FTISLAND 与 CNBLUE 共同确立韩国“乐队偶像”主流赛道。' },
    { a: 'day6', b: 'qwer', type: 'compare', label: '韩流乐队双现象', note: '2024 年韩国音源榜罕见同时出现男女乐队霸榜奇观。' },
    { a: 'nmixx', b: 'itzy', type: 'lineage', label: 'JYP 四代女团双线', note: 'ITZY 的 Teen Crush 与 NMIXX 的 MIXX POP 构成 JYP 四代两套解法。' },
    { a: 'kara', b: 'youngposse', type: 'lineage', label: 'DSP 女团跨代', note: 'RBW 收购 DSP 后推出 YOUNG POSSE，延续厂牌女团血脉。' },
    { a: 'apink', b: 'ohmygirl', type: 'compare', label: '清纯梦幻双代表', note: '分别定义二代末与三代的清新系女团审美巅峰。' },
    { a: 'tara', b: 'exid', type: 'compare', label: '国民神曲与逆袭传奇', note: '都曾凭极高传唱度在韩国街头形成全民模仿浪潮。' },
    { a: 'btob', b: 'day6', type: 'compare', label: '信听实力派双标杆', note: '分别以全员铁肺和声与全员词曲乐队征服韩国大众音源。' },
    { a: 'aespa', b: 'plave', type: 'compare', label: '虚拟叙事两种解法', note: 'aespa 用真人+虚拟形象，PLAVE 用全实时动捕虚拟人打穿主流榜。' }
  ];
  if (Array.isArray(K.relations)) {
    NEW_RELATIONS.forEach((r) => {
      if (!K.relations.some((x) => x.a === r.a && x.b === r.b && x.type === r.type)) {
        K.relations.push(r);
      }
    });
  }

  /* ---------- 8. 编辑向评级维度分（用于抽屉与评级大厅可视化展示） ---------- */
  const BASE_SCORES = {
    S: [96, 94, 95, 96],
    A: [84, 86, 82, 85],
    B: [72, 74, 70, 73],
    C: [60, 62, 58, 63]
  };
  K.ratingDims = ['全球影响', '大众认知', '产业地位', '代表作力'];
  K.tierBreakdown = function (g) {
    const tier = (K.tiers && K.tiers.group && K.tiers.group[g.id]) || 'B';
    const base = BASE_SCORES[tier] || BASE_SCORES.B;
    // 用团体属性做确定性微调（非官方榜单，仅编辑指数参考）
    const hash = Array.from(g.id).reduce((s, ch) => s + ch.charCodeAt(0), 0);
    const worksBonus = Math.min(4, Math.floor((g.works || []).length / 2));
    const genBoost = g.gen <= 2 ? 3 : g.gen === 3 ? 2 : 0;
    return [
      Math.min(99, base[0] + ((hash % 5) - 2) + (g.gen === 3 || g.gen === 4 ? 2 : 0)),
      Math.min(99, base[1] + (((hash >> 2) % 5) - 2) + genBoost),
      Math.min(99, base[2] + (((hash >> 3) % 5) - 2) + (tier === 'S' ? 2 : 0)),
      Math.min(99, base[3] + worksBonus - 1)
    ];
  };
})();
