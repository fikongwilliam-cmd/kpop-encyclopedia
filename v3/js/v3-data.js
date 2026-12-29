/* ==========================================================================
   K/ARCHIVE V3 — era dossiers + career-sim data
   ========================================================================== */
(function () {
  'use strict';
  window.KPOP = window.KPOP || {};

  /* ---------- 1. Per-generation event dossiers ---------- */
  window.KPOP.generationEvents = {
    1: [
      { y: '1996', tag: 'DEBUT', title: 'H.O.T. 打开第一代', text: 'SM 用《战士的后裔》把青少年偶像推成大众现象；练习生—企划—出道的流水线由此成形。' },
      { y: '1997', tag: 'FANDOM', title: '白色与黄色的战争', text: 'H.O.T. 与水晶男孩同年对垒；应援色、气球与粉丝阵营成为 K-pop 最早的“身份政治”。' },
      { y: '1997', tag: 'RIVAL', title: 'S.E.S. 与 Fin.K.L.', text: 'SM 与 DSP 各自推出女团，清亮和声与“现实感”少女心正面竞争，第一代女团版图完成。' },
      { y: '1998', tag: 'MARKET', title: '专辑销量成为硬通货', text: 'H.O.T.、水晶男孩、S.E.S. 的百万销量让“偶像经济学”第一次被唱片公司当作核心业务。' },
      { y: '1999', tag: 'CULTURE', title: 'H.O.T.《I Yah!》', text: '以幼儿园火灾惨案为题材，偶像第一次大规模触碰公共议题。SMP 不只是舞台，也是社会表达。' },
      { y: '2000', tag: 'CRISIS', title: '水晶男孩突然停下', text: '巅峰期突然宣布解散；第一代偶像的合约、团体寿命与成员选择，第一次被摆到台面上。' },
      { y: '2001', tag: 'CRISIS', title: 'H.O.T. 解散与粉丝抗议', text: '成员与 SM 的分歧公开化；数百名粉丝在清潭洞公司楼下抗议，偶像产业第一次面对“粉丝能做什么”。' },
      { y: '2002', tag: 'GLOBAL', title: 'BoA 登顶日本 Oricon', text: '首张日语专辑《Listen to My Heart》成为首张登顶日本 Oricon 周榜的韩国专辑；K-pop 开始把日本当作正式发行市场。' }
    ],
    2: [
      { y: '2003', tag: 'DEBUT', title: '东方神起与神话自立', text: 'SM 推出五人男团 TVXQ；同一年，神话拒绝续约并成立自己的公司，偶像开始争取品牌与合约的自主权。' },
      { y: '2004', tag: 'JAPAN', title: 'TVXQ 正式日本出道', text: '《Stay with Me Tonight》开始日本发行；K-pop 的海外扩张从短期演出，转为当地语言与长期活动。' },
      { y: '2005', tag: 'SYSTEM', title: 'Super Junior 的大型团体实验', text: '12 人男团出道，2006 年再加入奎贤。大型团体、分队与成员个人活动成为后续男团运营模板。' },
      { y: '2007', tag: 'AUTEUR', title: 'BIGBANG《谎言》', text: 'BIGBANG 用自作曲登顶音源榜，偶像不再只是“被制作出来的歌手”，也可以是创作者和潮流定义者。' },
      { y: '2007', tag: 'BOOM', title: '女团三强同一年', text: '少女时代、Wonder Girls、KARA 同年出道。女团竞争从单点爆红，变成公司之间的系统化竞争。' },
      { y: '2008', tag: 'GENRE', title: 'SHINee 与 2PM 的分叉', text: 'SHINee 用清爽 R&B 打开“初恋男团”路线；2PM 以野兽豆形象出道，男团审美开始分化。' },
      { y: '2009', tag: 'PRODUCER', title: '2NE1 与 G-Dragon 的个人化', text: '2NE1 以 Girl Crush 出道；G-Dragon 的《Heartbreaker》让“偶像制作人”成为可见的职业路径。' },
      { y: '2010', tag: 'GLOBAL', title: 'KARA 与少女时代的日本爆发', text: 'KARA《Mister》、少女时代日语版《Genie》等接连打开日本市场；二代女团把“日本巡演+发行”做成标准配置。' },
      { y: '2011', tag: 'CONTRACT', title: 'KARA 合约风波', text: '四名成员与 DSP 的合约争议公开化；虽然团体最终继续活动，DSP 却从巨头位置逐步滑落。' }
    ],
    3: [
      { y: '2012', tag: 'DEBUT', title: 'EXO 与 BTS 同时起跑', text: 'EXO 以超能力世界观出道，BTS 以校园叙事出道。两种男团路线，在同一年开始分叉。' },
      { y: '2012', tag: 'VIRAL', title: '《江南Style》的全球病毒', text: 'PSY 用一首非偶像歌曲把 K-pop 送进全球短视频与欧美榜单；平台时代的门先被一首“梗曲”推开。' },
      { y: '2013', tag: 'STYLE', title: 'EXO《Growl》', text: '一镜到底 MV、校服与群舞，成为三代男团第一个国民级爆款，也定义了“刀群舞”的新标准。' },
      { y: '2014', tag: 'LINEUP', title: 'Red Velvet 与新一代女团', text: 'Red Velvet 出道；SM 用“Red / Velvet”双概念给女团赋予新的叙事结构。' },
      { y: '2015', tag: 'YOUTH', title: 'BTS《I NEED U》与花样年华', text: '青春、成长与不安被写进一整张专辑；BTS 开始从“男团”变成“可以连载的故事”。' },
      { y: '2015', tag: 'RUSH', title: 'TWICE、SEVENTEEN 与选秀', text: 'TWICE 通过《SIXTEEN》出道；SEVENTEEN 以自给自足出道；iKON、MONSTA X 同代竞争，三代团体进入密集爆发。' },
      { y: '2016', tag: 'GLOBAL', title: 'BLACKPINK、NCT 与平台化', text: 'BLACKPINK 以四人制出道，NCT 以开放成员制出道；BTS 的短剧式 MV 与社交内容开始撬动全球粉丝。' },
      { y: '2017', tag: 'BILLBOARD', title: 'BTS《DNA》进入 Hot 100', text: 'K-pop 男团首次进入 Billboard Hot 100；Billboard 从“海外成绩”变成 K-pop 的日常指标。' },
      { y: '2017', tag: 'SURVIVAL', title: 'Produce 101 与 Wanna One', text: '选秀节目成为限定团发动机；Wanna One 出道即顶流，也把“企划合约的寿命”写进产业问题清单。' }
    ],
    4: [
      { y: '2018', tag: 'BILLBOARD', title: 'BTS 登顶 Billboard 200', text: '《Love Yourself: Tear》成为首张登顶 Billboard 200 的韩语专辑；K-pop 开始争夺美国主流专辑榜。' },
      { y: '2018', tag: 'AUTEUR', title: 'Stray Kids 的自给自足', text: 'JYP 用选秀节目推出自作曲男团；从出道起，成员的创作参与就被写进团体的核心叙事。' },
      { y: '2019', tag: 'FESTIVAL', title: 'BLACKPINK 登 Coachella', text: 'BLACKPINK 成为首个登上 Coachella 主舞台的 K-pop 女团；K-pop 的现场影响力进入欧美音乐节体系。' },
      { y: '2019', tag: 'MAINSTREAM', title: 'BTS《Boy With Luv》', text: '与 Halsey 的合作把 K-pop 的“跨语种合作”推成主流发行策略，也加速了欧美主流艺人与 K-pop 的互访。' },
      { y: '2020', tag: 'CAPITAL', title: 'BTS《Dynamite》与 HYBE 上市', text: '疫情巡演停摆的年份，英语单曲与社交平台成为增长引擎；HYBE 完成上市，“K-pop 第一股”进入资本市场。' },
      { y: '2020', tag: 'NEXT', title: 'aespa、ENHYPEN 与虚拟/选秀', text: 'aespa 把虚拟世界写进女团，ENHYPEN 通过 I-LAND 出道；第四代团体开始批量出现。' },
      { y: '2021', tag: 'M&A', title: 'BTS《Butter》与 HYBE 收购 Ithaca', text: '《Butter》再登 Hot 100；HYBE 收购 Scooter Braun 的 Ithaca Holdings，资本化进一步加速。' },
      { y: '2022', tag: 'PAUSE', title: 'BTS 暂停团体活动', text: 'BTS 宣布团体活动暂停、成员转向个人发展；K-pop 第一次面对“顶级男团主动空窗”的产业冲击。' },
      { y: '2022', tag: 'GIRLGROUP', title: 'IVE、LE SSERAFIM、NewJeans', text: '同一年，三种女团路线同时上升：IVE 的完成型、LE SSERAFIM 的表演型、NewJeans 的 Y2K 极简型。' }
    ],
    5: [
      { y: '2023', tag: 'SHORT', title: 'NewJeans《Ditto》与 FIFTY FIFTY《Cupid》', text: '极简 Y2K 与短视频副歌同时爆发；第五代女团的传播方式开始明显分化。' },
      { y: '2023', tag: 'DEBUT', title: 'RIIZE、ZB1、BABYMONSTER 同时出道', text: 'SM 新男团、选秀限定团和 YG 女团在同年起跑；第五代进入密集出道期。' },
      { y: '2023', tag: 'SOLO', title: 'BTS 个人展开', text: 'Jungkook《Seven》、Jimin、V 等个人作品发行；团体空白期成为成员个人品牌的试验场。' },
      { y: '2024', tag: 'CONFLICT', title: 'HYBE / ADOR 冲突公开化', text: 'HYBE 与 ADOR、闵熙珍的矛盾公开化，NewJeans 的厂牌自治与合约归属成为舆论中心；ILLIT 也被卷入抄袭争议。' },
      { y: '2024', tag: 'LAW', title: 'NewJeans 紧急记者会', text: 'NewJeans 召开紧急记者会，随后围绕 ADOR 的合约与厂牌归属进入诉讼；艺人、厂牌与资本的关系被重新讨论。' },
      { y: '2025', tag: 'RETURN', title: 'BTS 全员回归', text: '军白期结束，BTS 以完整体回到舞台；HYBE 的全球男团核心重新运转，第五代竞争进入新阶段。' },
      { y: '2025', tag: 'LAW', title: 'NewJeans 诉讼继续', text: '围绕 ADOR 合约有效性与成员活动归属的诉讼持续；K-pop 的“厂牌自治”变成法院与股东大会的议题。' },
      { y: '2026', tag: 'RESET', title: 'NewJeans 两人、ZB1 五人、Kep1er 六人', text: '成员变动、企划团到期与公司重组同时发生；第五代没有稳定中心，只有不断重组的中心。' },
      { y: '2026', tag: 'CAPITAL', title: 'SM 收购 High Up，CORTIS 出道', text: 'SM 把 High Up 纳入生态，HYBE 推出 CORTIS；第四巨头的厂牌网络继续膨胀，第五代向“资本网络竞争”收束。' }
    ]
  };

  /* ---------- 2. Career simulation data ---------- */
  const STAT_LABELS = {
    cash: ['资金', 'MONEY'], buzz: ['话题', 'BUZZ'], fandom: ['粉丝', 'FANDOM'],
    critical: ['口碑', 'CRITICS'], production: ['制作', 'PRODUCTION'], trust: ['信任', 'TRUST'],
    vocal: ['主唱', 'VOCAL'], dance: ['舞蹈', 'DANCE'], rap: ['说唱', 'RAP'],
    visual: ['镜头', 'VISUAL'], variety: ['综艺', 'VARIETY'], mind: ['心态', 'MIND'],
    popularity: ['人气', 'POPULARITY'], reputation: ['声望', 'REPUTATION']
  };

  const CEO_ACTIONS_PRE = [
    { id: 'ceoPreEval', label: '月末评价', tag: 'TRAIN', desc: '把练习生推到镜头前，看看谁能扛住压力。', fx: { production: 6, critical: 4, buzz: 2, cash: -4 } },
    { id: 'ceoPreDoc', label: '公开练习生纪录片', tag: 'PR', desc: '让四个陌生人先被看见，再被记住。', fx: { cash: -8, buzz: 10, fandom: 4 } },
    { id: 'ceoPreFund', label: '投资人路演', tag: 'MONEY', desc: '用未来三年的故事，换今天的现金流。', fx: { cash: 28, trust: -3, buzz: 2 } },
    { id: 'ceoPreConcept', label: '概念定位工作坊', tag: 'A&R', desc: '拒绝“什么都有”，只做一个能被记住的记忆点。', fx: { critical: 6, production: 4, buzz: 2 } },
    { id: 'ceoPreTrain', label: '声乐 / 舞蹈特训', tag: 'TRAIN', desc: '把基本功练到能被镜头原谅。', fx: { cash: -5, production: 8, trust: 3 } },
    { id: 'ceoPreTeam', label: '团队建设', tag: 'CARE', desc: '在出道前，先让他们成为一队人。', fx: { cash: -3, trust: 8, fandom: 1 } }
  ];

  const CEO_ACTIONS = [
    { id: 'ceoAlbum', label: '高概念迷你专辑', tag: 'RELEASE', desc: '把预算、概念和主打歌一次性压上去。', fx: { cash: -22, critical: 8, production: 6, buzz: 5, fandom: 4 } },
    { id: 'ceoShort', label: '短视频挑战', tag: 'VIRAL', desc: '15 秒的副歌，有时比 15 分钟采访更有效。', fx: { cash: -10, buzz: 12, fandom: 6 } },
    { id: 'ceoStage', label: '打歌舞台连轴转', tag: 'STAGE', desc: '一周六个舞台，换一次被看见的机会。', fx: { cash: -8, fandom: 7, critical: 4, trust: -3 } },
    { id: 'ceoFansign', label: '粉丝签售', tag: 'FANDOM', desc: '把新粉变成会等下一次回归的人。', fx: { cash: -6, fandom: 8, trust: 3 } },
    { id: 'ceoTour', label: '亚洲巡演', tag: 'TOUR', desc: '用现场把音源粉变成付费粉。', fx: { cash: -18, fandom: 7, buzz: 5, trust: -4 } },
    { id: 'ceoSolo', label: '成员个人活动', tag: 'SOLO', desc: '让一个人先出圈，再把光带回团体。', fx: { cash: 8, buzz: 8, fandom: 3, trust: -3 } },
    { id: 'ceoAcquire', label: '收购小厂牌', tag: 'M&A', desc: '把别人的练习生、制作人和渠道一起买下来。', fx: { cash: -35, production: 8, buzz: 6, critical: 2 } },
    { id: 'ceoFix', label: '内部整顿', tag: 'OPS', desc: '停一次回归，修合同、修流程、修人心。', fx: { cash: -4, critical: 5, trust: 6, buzz: -2 } },
    { id: 'ceoWorld', label: '世界巡演', tag: 'TOUR', desc: '把团推到全球场馆，但每一站都在消耗人。', fx: { cash: -30, fandom: 10, buzz: 8, trust: -5 } },
    { id: 'ceoFund', label: '新一轮融资', tag: 'MONEY', desc: '用股权换现金流，也把 KPI 写进合同。', fx: { cash: 30, trust: -5, critical: -2 } }
  ];

  const IDOL_ACTIONS_PRE = [
    { id: 'idolVocal', label: '声乐课', tag: 'VOCAL', desc: '把音准、气息和高音练成肌肉记忆。', fx: { vocal: 8, mind: -3 } },
    { id: 'idolDance', label: '舞蹈课', tag: 'DANCE', desc: '镜子不会给同情分。', fx: { dance: 8, mind: -3 } },
    { id: 'idolVariety', label: '综艺感训练', tag: 'VARIETY', desc: '学会在镜头前接话，也学会在镜头前闭嘴。', fx: { variety: 8, mind: 1 } },
    { id: 'idolEval', label: '月末评价', tag: 'EVAL', desc: '公司把所有人排成一列，逐项打分。', fx: { vocal: 4, dance: 4, visual: 2, mind: -5 } },
    { id: 'idolRest', label: '休息日', tag: 'CARE', desc: '把手机静音，睡到自然醒。', fx: { mind: 8, popularity: -2 } },
    { id: 'idolWrite', label: '自作曲练习', tag: 'AUTEUR', desc: '试着把说不出口的东西写进旋律里。', fx: { rap: 5, vocal: 3, reputation: 3, mind: -1 } }
  ];

  const IDOL_ACTIONS = [
    { id: 'idolComeback', label: '组合回归', tag: 'RELEASE', desc: '新歌、新造型、新的打歌期。', fx: { vocal: 3, dance: 3, popularity: 7, mind: -4 } },
    { id: 'idolSolo', label: '个人 Solo', tag: 'SOLO', desc: '把团体的聚光灯，分一束给自己。', fx: { vocal: 5, popularity: 8, reputation: 4, mind: -4 } },
    { id: 'idolShow', label: '综艺固定', tag: 'VARIETY', desc: '让更多人记住你的名字，而不只是你的舞台。', fx: { variety: 10, popularity: 5, mind: -2 } },
    { id: 'idolAct', label: '演技挑战', tag: 'ACTING', desc: '台词、表情和镜头感，都是新的基本功。', fx: { visual: 4, variety: 4, popularity: 4, reputation: 3 } },
    { id: 'idolFanmeet', label: '粉丝见面会', tag: 'FANDOM', desc: '近距离听到自己的名字被喊出来。', fx: { popularity: 6, mind: 3 } },
    { id: 'idolRest', label: '休息充电', tag: 'CARE', desc: '停下来，才能继续走。', fx: { mind: 10, popularity: -2 } },
    { id: 'idolWrite', label: '自作曲发行', tag: 'AUTEUR', desc: '把个人主页写成一张 EP。', fx: { vocal: 4, rap: 4, reputation: 6, popularity: 2 } },
    { id: 'idolSNS', label: '社交平台营业', tag: 'SNS', desc: '在 24 小时里，挑一个最好的自己发出去。', fx: { popularity: 7, mind: -3 } },
    { id: 'idolChallenge', label: '舞蹈挑战', tag: 'VIRAL', desc: '一个副歌，一段手势，一次指数级传播。', fx: { dance: 6, popularity: 5 } },
    { id: 'idolCollab', label: '跨团合作', tag: 'COLLAB', desc: '让两个粉丝宇宙发生一次碰撞。', fx: { vocal: 3, popularity: 4, reputation: 4, mind: -1 } }
  ];

  const CEO_EVENTS_PRE = [
    { id: 'ceoInvestor', title: '投资人只给一笔钱', text: '对方愿意加注，但要求你在规定时间内让组合出道。', choices: [
      { label: '接受，先把钱拿到', fx: { cash: 25, trust: -3 }, result: '钱到账了。练习室的空调终于能开到 24 度，但日历上也多了一条倒计时。' },
      { label: '拒绝，保住节奏', fx: { trust: 4, critical: 2 }, result: '你放弃了最容易的钱，换来一次按自己节奏做决定的机会。' }
    ] },
    { id: 'ceoQuit', title: '一名练习生想退出', text: '“我可能不适合站在镜头前。”Ta 把练习室的门轻轻带上。', choices: [
      { label: '加钱挽留', fx: { cash: -8, trust: 3, fandom: 1 }, result: '你留下了 Ta。条件是一份更长的合约，和一次公开的舞台。' },
      { label: '放人', fx: { production: -4, trust: -2 }, result: '你送 Ta 到电梯口。空出来的位置，要重新找人填上。' }
    ] },
    { id: 'ceoExpose', title: '练习室故事提前泄露', text: '一段练习视频在小圈子里流传，评论开始替你们决定“该是什么样”。', choices: [
      { label: '顺势公开', fx: { buzz: 7, fandom: 3, critical: -1 }, result: '你让团队直接发出完整版。评论从“凭什么”变成了“什么时候出道”。' },
      { label: '压下去，重新打磨', fx: { critical: 3, production: 3, buzz: -2 }, result: '视频消失了。你把精力收回练习室，准备一次性交出更好的东西。' }
    ] }
  ];

  const CEO_EVENTS = [
    { id: 'ceoCollision', title: '回归撞上同代顶流', text: '音源榜已经有一首大热曲。公司会议室里，所有人都在等你决定。', choices: [
      { label: '正面撞', fx: { buzz: 8, fandom: 2, critical: 1 }, result: '你们没有改期。数据很难看，但讨论度第一次真正起来了。' },
      { label: '错开一周', fx: { buzz: -2, critical: 2, fandom: 1 }, result: '你选择错峰。媒体热度少了一点，但舞台完成度更高。' }
    ] },
    { id: 'ceoScandal', title: '成员被曝练习生时期争议', text: '指控出现在匿名论坛，证据并不完整。公关团队在等一个口径。', choices: [
      { label: '暂停活动，公开核查', fx: { trust: 4, buzz: -3, fandom: -1 }, result: '你暂停了这名成员的行程。品牌方先沉默，随后撤下了海报。' },
      { label: '先否认，私下处理', fx: { buzz: 4, trust: -4 }, result: '声明发出后，讨论暂时降温。但公司内部开始有人问：下次呢？' }
    ] },
    { id: 'ceoSolo', title: '核心成员想单飞', text: 'Ta 说想试试一个人的舞台，合约还剩两年。', choices: [
      { label: '加薪留人', fx: { cash: -15, trust: 3, fandom: 2 }, result: '你留下了核心。加薪数字很好看，财务表也变得很诚实。' },
      { label: '放 Ta 走', fx: { fandom: -4, buzz: -2, critical: 2 }, result: '你放走了 Ta。团体照空出来的位置，被一个新的名字填上。' }
    ] },
    { id: 'ceoVariety', title: '综艺只想要一个人', text: '制作方指定了队内最会说话的成员，其他成员在练习室里等消息。', choices: [
      { label: '全团一起去', fx: { buzz: 8, fandom: 3, trust: 2 }, result: '你把“个人邀约”谈成了“团体出演”。镜头变多了，队形反而更整。' },
      { label: '只派一个人', fx: { buzz: 5, cash: 8, trust: -2 }, result: '个人曝光换来了通告费。回来后，练习室里的空气安静了几秒。' }
    ] },
    { id: 'ceoCopy', title: '概念被指抄袭', text: '有人把两张海报并排放在一起，说你们的视觉“似曾相识”。', choices: [
      { label: '发长文回应', fx: { critical: 1, buzz: -2, trust: 2 }, result: '长文没有说服所有人，但至少把你们的设计流程讲清楚了。' },
      { label: '公开制作过程', fx: { critical: 6, buzz: 2, cash: -5 }, result: '你把分镜、参考和改稿记录全部公开。争议没有消失，但专业度被看见了。' }
    ] },
    { id: 'ceoAcquire', title: '资本想买下你的公司', text: '对方开出一个很难拒绝的数字，条件是你要交出部分创作控制权。', choices: [
      { label: '接受', fx: { cash: 70, trust: -8, buzz: 4 }, result: '你拿到了足够撑五年的现金，也把公司的一半方向盘交了出去。' },
      { label: '拒绝', fx: { trust: 5, critical: 2 }, result: '你拒绝了收购。公司还是你的，但下一张专辑的预算需要自己想办法。' }
    ] },
    { id: 'ceoHealth', title: '成员健康亮红灯', text: '连续行程后，一名成员在后台站不起来。医生说：需要休息。', choices: [
      { label: '暂停团体活动', fx: { trust: 4, fandom: -2, buzz: -1 }, result: '你取消了接下来的行程。粉丝在评论区等了很久，然后开始留言“健康第一”。' },
      { label: '只取消个人行程', fx: { buzz: 2, trust: -3 }, result: '团体行程继续，但那名成员先下车。镜头里少了一个人，气氛也变了。' }
    ] },
    { id: 'ceoDating', title: '成员被拍到恋爱', text: '照片很模糊，但粉丝论坛已经认出那件外套。', choices: [
      { label: '公开', fx: { buzz: 8, fandom: -3, critical: 1 }, result: '公司发出承认声明。有人脱粉，也有人第一次觉得你们像个真实的人。' },
      { label: '否认', fx: { trust: -2, buzz: -2 }, result: '声明说是“朋友聚会”。信的人信了，不信的人截图存了档。' }
    ] },
    { id: 'ceoContract', title: '第一批合约要谈了', text: '第一批练习生的合约即将到期，他们开始问：下一段路，还要不要一起走？', choices: [
      { label: '全员续约', fx: { cash: -15, trust: 4, fandom: 2 }, result: '你把续约金和未来写进新合同。留下的人，开始自己承担自己的舞台。' },
      { label: '重组阵容', fx: { cash: 5, fandom: -3, buzz: 2 }, result: '新名字替掉了旧名字。粉丝还在找上一张合照里的那个人。' }
    ] },
    { id: 'ceoHot', title: '门票一秒售罄', text: '粉丝在开票三秒后刷出“Sold Out”，场馆方问你要不要加场。', choices: [
      { label: '加场', fx: { cash: 25, fandom: 3, trust: -3 }, result: '你加了两场。灯牌更亮了，成员下台时几乎说不出话。' },
      { label: '不加场，保质量', fx: { critical: 5, trust: 2 }, result: '你拒绝加场。那一晚没有多赚多少钱，但所有人都记得舞台的状态。' }
    ] }
  ];

  const IDOL_EVENTS_PRE = [
    { id: 'idolRival', title: '同期练习生抢走镜头', text: '月末评价的 C 位只有一个，老师把你们放在同一列。', choices: [
      { label: '把练习室当成战场', fx: { dance: 5, mind: -4 }, result: '你练到最后一个走。镜子里的动作终于不再需要数拍。' },
      { label: '主动找 Ta 合作', fx: { variety: 4, reputation: 2, mind: 1 }, result: '你们把两个人的段落改成双人舞。老师第一次在评价表上写了“配合”。' }
    ] },
    { id: 'idolDoubt', title: '“你真的适合出道吗”', text: '一个匿名帖子把你的旧照片和现在的舞台剪在一起，评论区在算你变了几次。', choices: [
      { label: '把手机交给公司', fx: { mind: 3, popularity: -1 }, result: '你暂时不看评论。第二天进练习室时，耳机里只剩节拍。' },
      { label: '用舞台回应', fx: { dance: 3, vocal: 3, mind: -3 }, result: '你在下一次评价里把所有高音都唱满。掌声比评论更真实，也更短暂。' }
    ] }
  ];

  const IDOL_EVENTS = [
    { id: 'idolFirstWin', title: '第一次音乐节目一位', text: '主持人念出你们的名字，镜头推到你脸上。', choices: [
      { label: '先感谢粉丝', fx: { popularity: 5, reputation: 2 }, result: '你把奖杯举向台下。那一片灯牌，成了你后来很多年的底气。' },
      { label: '把聚光灯让给成员', fx: { reputation: 5, mind: 2 }, result: '你把成员推到话筒前。团体照里，中心不再只有一个人。' }
    ] },
    { id: 'idolDating', title: '恋爱被拍', text: '一张便利店门口的合照流出，公司问你：要不要公开？', choices: [
      { label: '公开', fx: { popularity: 3, reputation: -2, mind: 3 }, result: '你承认了。粉丝分成两派，但你第一次觉得自己的私人生活属于自己。' },
      { label: '否认', fx: { popularity: -2, mind: -4 }, result: '声明说只是朋友。之后的每次同框，都被放大成另一种证据。' },
      { label: '先分开', fx: { popularity: 2, mind: -5 }, result: '你把手机调成静音。下一张专辑里，多了一首谁都没问过的情歌。' }
    ] },
    { id: 'idolHate', title: '恶评铺天盖地', text: '你的每一句话都被剪成短视频，配上同一个嘲笑的表情包。', choices: [
      { label: '休息一阵', fx: { mind: 8, popularity: -2 }, result: '你给自己放了一个很短的假。世界没有停下来，但你重新能睡着了。' },
      { label: '用作品回应', fx: { vocal: 3, reputation: 4, mind: -4 }, result: '下一张作品里，你把最刺耳的那句话写进了前置。' }
    ] },
    { id: 'idolVariety', title: '综艺邀约', text: '节目组想要你，但录制要占掉三周打歌期。', choices: [
      { label: '接下固定', fx: { variety: 8, popularity: 5, mind: -3 }, result: '你在综艺里第一次不用唱跳也能让人笑。舞台粉和综艺粉开始在评论区互相认人。' },
      { label: '回排练室', fx: { dance: 4, reputation: 3, mind: 1 }, result: '你拒绝了曝光，换回三周的排练。下一次现场，动作整齐得像换了一个团。' }
    ] },
    { id: 'idolSolo', title: '个人 Solo 机会', text: '公司愿意给你一张 EP，但团体回归要往后推。', choices: [
      { label: '接受', fx: { popularity: 7, reputation: 2, mind: -3 }, result: '你开始学着一个人填满封面、舞台和采访。有人第一次只记得你的名字。' },
      { label: '留给团体', fx: { reputation: 4, mind: 2 }, result: '你把机会交还给团体。没人说你傻，但那张 EP 的 demo 一直留在你的手机里。' }
    ] },
    { id: 'idolActing', title: '演技邀约', text: '一个校园剧想让你演男二号/女二号，角色刚好和你公众形象相反。', choices: [
      { label: '尝试', fx: { visual: 3, variety: 4, popularity: 4, mind: -2 }, result: '你在片场被喊了三十次“卡”。播出后，弹幕开始讨论“原来 Ta 还会这个”。' },
      { label: '专注舞台', fx: { vocal: 3, dance: 3, reputation: 2 }, result: '你把剧本合上，回到练习室。舞台上没有 NG。' }
    ] },
    { id: 'idolConflict', title: '和成员发生冲突', text: '一场排练分配让气氛冷了下来，成员们在等一个先开口的人。', choices: [
      { label: '先沟通', fx: { mind: 3, reputation: 2, variety: 2 }, result: '你们在便利店门口聊到凌晨。第二天的群聊里，多了一个新的分工表。' },
      { label: '冷战', fx: { mind: -4, popularity: -1 }, result: '没有人先开口。舞台照常完成，但团体照里的距离很奇怪。' }
    ] },
    { id: 'idolHealth', title: '身体发出警报', text: '你在后台蹲了很久才站起来。工作人员说，今天可以取消。', choices: [
      { label: '暂停', fx: { mind: 9, popularity: -3 }, result: '你上了车。粉丝在直播里看不到你，但你知道自己需要这次缺席。' },
      { label: '硬撑', fx: { popularity: 4, mind: -6 }, result: '你完成了舞台。镜头切走之后，你在后台吐了很久。' }
    ] },
    { id: 'idolContract', title: '续约倒计时', text: '公司把新合同放在桌上，条件比第一份好，但也不是没有代价。', choices: [
      { label: '续约', fx: { mind: 2, popularity: 2 }, result: '你签下名字。下一段旅程仍然有熟悉的楼、熟悉的人。' },
      { label: '寻找新公司', fx: { popularity: -3, reputation: 2, mind: -2 }, result: '你把电话打给了别的厂牌。未来不确定，但至少这一次选择是你自己做的。' }
    ] }
  ];

  const IDOL_DEBUT_EVENT = {
    id: 'idolDebut', title: '你被写进出道名单', text: '公司公布新团的最终阵容。你的名字在第三行，前面还有两个名字。', choices: [
      { label: '接受分配的位置', fx: { mind: 3, reputation: 2 }, result: '你站到了自己的位置。灯亮起来时，镜头先是别人的，但你听到自己的应援在台下响起。' },
      { label: '争取中心', fx: { popularity: 5, mind: -3 }, result: '你找室长谈了很久。最终你拿到一个桥段，和一个被放在显微镜下看的名字。' }
    ]
  };

  const CEO_DEBUT_EVENT = {
    id: 'ceoDebut', title: '出道日', text: '一切准备就绪。你只剩一次决定：把第一次亮相做成什么规模？', choices: [
      { label: '把预算压在出道 Showcase', fx: { cash: -20, buzz: 12, fandom: 5 }, result: '场馆被灯牌点亮。媒体报道你们的次数，比公司过去三年接受采访的总和还多。' },
      { label: '先发 MV，把钱留给下一张', fx: { cash: -8, critical: 4, buzz: 6 }, result: '你在预算表上留了一行空白。MV 发出后，评论区的第一句话是“下一首什么时候”。' }
    ]
  };

  window.KPOP.v3Game = {
    maxTurns: 12,
    statLabels: STAT_LABELS,
    setup: {
      eras: [2, 3, 4, 5],
      labelDna: [
        { id: 'concept', label: '概念实验', sub: '世界观 · 视觉', desc: '用概念留下记忆点；口碑与制作更强，但每一张都要说服市场。', fx: { critical: 10, production: 5, buzz: 4 } },
        { id: 'performance', label: '舞台强团', sub: '刀群舞 · 现场', desc: '把练习室里的完成度搬到舞台；粉丝与制作更强。', fx: { fandom: 8, production: 6, buzz: 2 } },
        { id: 'global', label: '全球平台', sub: '海外 · 本地化', desc: '一开始就把字幕、巡演和本地化写进计划；话题更高，成本也更高。', fx: { buzz: 8, fandom: 5, cash: 10 } },
        { id: 'indie', label: '独立厂牌', sub: '创作 · 长线', desc: '小而清楚，用作品攒口碑；信任与口碑更强，热度起得慢。', fx: { critical: 8, trust: 6, fandom: -2 } },
        { id: 'survival', label: '选秀工厂', sub: '节目 · 企划', desc: '把练习生送上节目；话题与粉丝更强，但口碑会被拿去交换。', fx: { buzz: 10, fandom: 6, critical: -4 } }
      ],
      labelDnaHint: '厂牌 DNA 决定开局倾向：没有“绝对正确”，只有你想先赢哪一项。',
      companyTiers: [
        { id: 'big', label: '巨头', sub: '资源更足 · 期待更高', power: 18, popularity: 8, mind: -4 },
        { id: 'mid', label: '中型', sub: '有空间 · 要证明自己', power: 10, popularity: 3, mind: 0 },
        { id: 'small', label: '小型', sub: '从零开始 · 更像自己的团', power: 4, popularity: 0, mind: 4 }
      ],
      positions: [
        { id: 'vocal', label: '主唱', desc: '把最难的部分留给你。', fx: { vocal: 10 } },
        { id: 'dance', label: '主舞', desc: '用身体记歌词。', fx: { dance: 10 } },
        { id: 'rap', label: '主说唱', desc: '在八拍里写自己的句子。', fx: { rap: 10 } },
        { id: 'visual', label: '门面 / 中心', desc: '第一个被看见的人。', fx: { visual: 10 } },
        { id: 'variety', label: '综艺担当', desc: '把采访变成自己的第二舞台。', fx: { variety: 10 } },
        { id: 'leader', label: '队长', desc: '第一个到，最后一个走。', fx: { mind: 10, reputation: 4 } }
      ],
      namePools: {
        boy: ['SORA', 'RIN', 'MIRO', 'ZEN', 'KAI', 'YUKI'],
        girl: ['HANA', 'SORA', 'YUKI', 'RIN', 'MIREI', 'SEIRA']
      },
      roles: {
        boy: ['队长', '主唱', '主舞', '主说唱', '门面'],
        girl: ['队长', '主唱', '主舞', '主说唱', '门面']
      }
    },
    ceo: {
      start: { cash: 130, buzz: 20, fandom: 12, critical: 22, production: 30, trust: 60 },
      preActions: CEO_ACTIONS_PRE,
      actions: CEO_ACTIONS,
      preEvents: CEO_EVENTS_PRE,
      events: CEO_EVENTS,
      debutEvent: CEO_DEBUT_EVENT
    },
    idol: {
      start: { vocal: 36, dance: 36, rap: 24, visual: 44, variety: 24, mind: 62, popularity: 10, reputation: 50 },
      preActions: IDOL_ACTIONS_PRE,
      actions: IDOL_ACTIONS,
      preEvents: IDOL_EVENTS_PRE,
      events: IDOL_EVENTS,
      debutEvent: IDOL_DEBUT_EVENT
    }
  };
})();
