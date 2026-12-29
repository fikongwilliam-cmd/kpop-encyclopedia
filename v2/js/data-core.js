/* K-POP 公司·世代·关系图谱 — 基础数据
   资料截止：2026-12-27。世代划分与部分公司归属在业界存在争议，页面内已标注。 */
window.KPOP = {
  meta: {
    title: "K-POP 公司·世代·关系图谱",
    cutoff: "2026.12.27",
    edition: "FROM SEO TAEJI TO THE FIFTH GENERATION"
  },
  groups: [],
  generations: [
    {
      id: 1, code: "GEN 01", name: "第一代", years: "1996—2002", accent: "#f2c14e",
      label: "偶像诞生", sub: "从地下冲击到流水线",
      summary: "徐太志和孩子们证明了青少年市场的爆发力；SM 把偶像变成可复制的练习生体系。H.O.T. 与水晶男孩、S.E.S. 与 Fin.K.L 构成双雄对垒，JYP 用 g.o.d 打开“亲切感”，YG 用 JINUSEAN、1TYM 埋下嘻哈支线。",
      traits: ["练习生—集训—企划—出道", "专辑销量与粉丝应援战争", "SM / DSP 双雄对峙", "韩流向中国、日本试水"],
      companies: ["sm", "dsp", "jyp", "yg", "drmusic"],
      icons: ["hot", "sechskies", "ses", "finkl", "god"],
      shift: "产业关键词：造星工业化。"
    },
    {
      id: 2, code: "GEN 02", name: "第二代", years: "2003—2011", accent: "#ff6b6b",
      label: "韩流扩张", sub: "三足鼎立与中型公司崛起",
      summary: "东方神起打开日本市场，BIGBANG 让偶像成为创作者与潮流定义者，Super Junior 验证大型团体与分队体系。2007 年少女时代、Wonder Girls、KARA 同年出道，女团进入产业化竞争；DSP 在 KARA 之后逐渐掉队，Cube、Starship、Pledis 等中型公司批量出现。",
      traits: ["日本市场与亚洲巡演", "大型团体 / 分队体系", "偶像自作曲与制作人化", "2007 三大女团", "DSP 从巨头滑落"],
      companies: ["sm", "yg", "jyp", "dsp", "cube", "starship", "fnc"],
      icons: ["tvxq", "bigbang", "snsd", "wondergirls", "kara"],
      shift: "产业关键词：Big 3 成形。"
    },
    {
      id: 3, code: "GEN 03", name: "第三代", years: "2012—2017", accent: "#6c8cff",
      label: "全球平台化", sub: "BTS、BLACKPINK 与 Z 世代",
      summary: "EXO 与 BTS 把男团竞争推向全球；TWICE、BLACKPINK、Red Velvet 重塑女团版图。SEVENTEEN 用“自给自足”证明中型公司也能造顶流，BTS 借 YouTube、Twitter 与 ARMY 把 K-pop 从“亚洲出口”变成“全球平台”。Big Hit 由此从中小公司跃升为新一代资本力量。",
      traits: ["YouTube / 社交平台直连全球粉丝", "BTS 与 ARMY 的平台化", "BLACKPINK 的全球时尚化", "SEVENTEEN 自给自足型偶像", "选秀节目进入主流"],
      companies: ["sm", "yg", "jyp", "bighit", "pledis"],
      icons: ["exo", "bts", "twice", "blackpink", "seventeen"],
      shift: "产业关键词：从亚洲韩流到全球 K-pop。"
    },
    {
      id: 4, code: "GEN 04", name: "第四代", years: "2018—2022", accent: "#3ddc97",
      label: "四巨头时代", sub: "HYBE 上市与女团重组",
      summary: "BTS 登顶 Billboard，HYBE 完成上市与多厂牌化，“Big 3”变成“Big 4”。Stray Kids、TXT、ATEEZ、ENHYPEN 接棒男团；aespa 把虚拟宇宙写进概念，ITZY、IVE、LE SSERAFIM、NewJeans 以不同审美重写女团。疫情后的巡演与专辑战争，让“全球动员力”成为公司价值的新单位。",
      traits: ["HYBE 上市与多厂牌", "专辑销量百万团常态化", "aespa 的虚拟偶像叙事", "IVE / LE SSERAFIM / NewJeans 三种女团路线", "选秀团体与企划合约"],
      companies: ["hybe", "sm", "jyp", "yg", "starship", "wakeone", "highup"],
      icons: ["straykids", "aespa", "ive", "newjeans", "enhypen"],
      shift: "产业关键词：资本化与超大规模粉丝经济。"
    },
    {
      id: 5, code: "GEN 05", name: "第五代", years: "2023—2026", accent: "#c58cff",
      label: "超全球化", sub: "没有唯一中心的多厂牌时代",
      summary: "RIIZE、ZEROBASEONE、TWS、BOYNEXTDOOR、BABYMONSTER、ILLIT、KATSEYE、CORTIS 等新团同时起跑，公司竞争从“谁能造顶流”变成“谁的厂牌网络更能持续试错”。全球本地化、选秀合约、粉丝经济与法律纠纷交织；2026 年 NewJeans 的成员变动、Kep1er 以 6 人体制续行、ZB1 缩为 5 人、SM 收购 High Up，说明第五代仍在高速改写规则。",
      traits: ["多厂牌 / 多中心竞争", "全球本地化团体", "选秀合约与企划团转折", "粉丝经济进入存量竞争", "法律、资本与艺人自主权冲突"],
      companies: ["hybe", "sm", "jyp", "yg", "wakeone", "kq", "theblacklabel"],
      icons: ["riize", "zerobaseone", "babymonster", "illit", "katseye"],
      shift: "产业关键词：网络化，而非单极。"
    }
  ],

  companies: [
    {
      id: "sm", name: "SM Entertainment", short: "SM", kind: "巨头", camp: "Kakao 集团",
      founded: "1995", founder: "李秀满（Lee Soo-man）", hq: "首尔",
      status: "活跃 · 2023 年起 Kakao 为最大股东", color: "#ff7a9c", monogram: "SM",
      tagline: "偶像工业的流水线发明者",
      wiki: "SM Entertainment",
      story: "SM 把日本杰尼斯的练习生制度改造成韩国版本：选拔、长期训练、企划包装、成员分工与概念化视觉。1996 年 H.O.T. 成功，1997 年 S.E.S. 接棒，此后 TVXQ、Super Junior、少女时代、SHINee、EXO、NCT、aespa 几乎每一代都定义过一种男团或女团范式。2023 年 Kakao 成为最大股东，SM 进入“SM 3.0”多厂牌阶段；2025 年出售 Mystic Story，2026 年 12 月又收购 High Up 74.6% 股权，把 STAYC、UNCHILD 纳入生态。",
      strategy: ["练习生长期培训", "SMP 舞台叙事", "视觉概念与世界观", "SM 3.0 多厂牌与外部并购"],
      timeline: [["1995", "李秀满创立 SM"], ["1996", "H.O.T. 出道"], ["1997", "S.E.S. 出道"], ["2003", "东方神起出道"], ["2005", "Super Junior 出道"], ["2007", "少女时代出道"], ["2008", "SHINee 出道"], ["2009", "f(x) 出道"], ["2012", "EXO 出道"], ["2014", "Red Velvet 出道"], ["2016", "NCT 出道"], ["2020", "aespa 出道"], ["2023", "Kakao 成为最大股东；SM 3.0"], ["2024", "RIIZE 活动；NCT WISH 出道"], ["2025", "Hearts2Hearts 出道；出售 Mystic Story"], ["2026", "收购 High Up 74.6% 股权"]],
      current: "NCT（127 / Dream / WayV / WISH）、aespa、RIIZE、Hearts2Hearts；Solo：Kangta、泰妍、孝渊、Key、珉豪、泰民、Wendy、Joy、涩琪、Irene、Suho、灿烈、D.O.、Kai、Lay、Mark、Ten 等。STAYC 通过 High Up 纳入关联生态。",
      labels: "SM 3.0 多厂牌；Kakao 集团核心娱乐子公司",
      wikiExtra: "SM 的厂牌化并非把一切装进一个部门：SM 本社、ScreaM Records、Mystic Story（2017—2025 曾为子公司）、High Up（2026 起）各自保留制作与艺人管理。"
    },
    {
      id: "hybe", name: "HYBE", short: "HYBE", kind: "巨头", camp: "独立上市 · 多厂牌控股",
      founded: "2005（Big Hit） / 2021（HYBE）", founder: "方时赫（Bang Si-hyuk）", hq: "首尔龙山",
      status: "活跃 · 全球多厂牌集团", color: "#7c5cff", monogram: "H",
      tagline: "用多厂牌把全球爆款变成系统",
      wiki: "Hybe",
      story: "HYBE 的前身 Big Hit 在 2000 年代只是一家小型公司，BTS 的全球成功改写了它的命运。2021 年更名为 HYBE 后，它不再以单一厂牌经营：BigHit、Pledis、BELIFT、SOURCE、ADOR、KOZ 各自拥有制作与艺人；HYBE x Geffen 又用 KATSEYE 试验全球本地化。2020 年上市让它成为资本市场的“K-pop 第一股”，2023 年对 SM 的收购战虽败，却暴露出四大社之间的资本竞争。2024—2026 年 ADOR 与 NewJeans 的冲突，则把“厂牌自治”与“艺人自主权”推到台前。",
      strategy: ["多厂牌（Multi-label）", "全球本地化（KATSEYE）", "Weverse 粉丝平台", "收购与少数股权投资", "BTS IP 的长周期运营"],
      timeline: [["2005", "Big Hit 成立"], ["2013", "BTS 出道"], ["2018", "BELIFT 成立（与 CJ ENM 合资）"], ["2019", "收购 SOURCE MUSIC、KOZ"], ["2020", "收购 Pledis；HYBE 上市"], ["2021", "Big Hit 更名 HYBE；设立 ADOR"], ["2022", "NewJeans 出道"], ["2023", "参与 SM 收购战，最终由 Kakao 取得最大股东地位"], ["2024", "ADOR 与 NewJeans 冲突公开化"], ["2025", "BTS 全员回归；NewJeans 合约诉讼一审"], ["2026", "CORTIS 同时代扩张；NewJeans 转为 2 人体制"]],
      current: "BTS、TOMORROW X TOGETHER、CORTIS（BigHit）；SEVENTEEN、TWS（Pledis）；ENHYPEN、ILLIT（BELIFT）；LE SSERAFIM（SOURCE）；NewJeans（ADOR，2 人体制）；BOYNEXTDOOR（KOZ）；KATSEYE（HYBE x Geffen）。",
      labels: "BigHit Music · Pledis · BELIFT LAB · SOURCE MUSIC · ADOR · KOZ · HYBE x Geffen · HYBE Labels Japan",
      wikiExtra: "HYBE 是“控股公司 + 厂牌网络”：集团提供资本、平台、巡演与发行，厂牌保留各自的制作人、练习生与艺人关系。"
    },
    {
      id: "jyp", name: "JYP Entertainment", short: "JYP", kind: "巨头", camp: "独立上市",
      founded: "1996", founder: "朴振英（J.Y. Park）", hq: "首尔",
      status: "活跃 · 全球多区域厂牌", color: "#ff9f43", monogram: "JYP",
      tagline: "把“亲近感”做成全球生意",
      wiki: "JYP Entertainment",
      story: "JYP 的初始命题与 SM 不同：朴振英不想只造神秘偶像。1999 年 g.o.d 以“邻家哥哥”形象打开大众市场，Wonder Girls 在 2007 年用复古三部曲把 K-pop 带进美国主流视野，2PM 制造“野兽偶像”，miss A、TWICE、ITZY、Stray Kids 则不断调整女团与男团的边界。JYP 的全球化更像“区域公司”而非单一中心：日本 NiziU、NEXZ，中国 BOY STORY、CIIU，美国 GIRLSET，各自服务本地市场。",
      strategy: ["音乐大众化", "区域本地化厂牌", "JYP 3.0 制作人中心制", "选秀与全球练习生"],
      timeline: [["1996", "JYP 成立"], ["1999", "g.o.d 出道"], ["2007", "Wonder Girls 出道"], ["2008", "2PM 出道"], ["2010", "miss A 出道"], ["2015", "TWICE 出道"], ["2017", "Stray Kids 出道"], ["2019", "ITZY 出道"], ["2020", "NiziU 出道"], ["2021", "NMIXX 预备；JYP 3.0"], ["2022", "NMIXX 出道"], ["2024", "NEXZ 出道"], ["2025", "KickFlip、CIIU、GIRLSET 等新团扩张"], ["2026", "全球区域厂牌继续扩编"]],
      current: "2PM、TWICE、Stray Kids、ITZY、NMIXX、KickFlip；日本 NiziU、NEXZ；中国 BOY STORY、CIIU；美国 GIRLSET。Solo：J.Y. Park、Jun. K、Nichkhun、俊昊、灿盛、娜琏、志效、子瑜、礼志、铉辰、Felix 等。",
      labels: "JYP 本社 · JYP Japan · JYP China · JYP USA / Eden Entertainment 等",
      wikiExtra: "JYP 的强项是把“听得懂、看得亲”的歌曲与舞台做成可复制的产品；它的风险也在这里：当全球市场更追求差异化时，JYP 必须在“大众化”与“稀缺性”之间重新找平衡。"
    },
    {
      id: "yg", name: "YG Entertainment", short: "YG", kind: "巨头", camp: "独立上市",
      founded: "1996", founder: "梁铉锡（Yang Hyun-suk）", hq: "首尔",
      status: "活跃 · 2026 年创立 30 周年", color: "#d7ff3f", monogram: "YG",
      tagline: "从徐太志的舞台里长出来的嘻哈帝国",
      wiki: "YG Entertainment",
      story: "YG 的血统来自徐太志和孩子们：成员梁铉锡在组合解散后创立“铉企划”，1997 年推出 JINUSEAN，1998 年推出 1TYM，把地下嘻哈带进主流。2006 年 BIGBANG 改变了偶像的定义——成员参与创作、拥有强烈个人风格；2009 年 2NE1 用 Girl Crush 打开女团另一条路。BLACKPINK 把 YG 的时尚与全球影响力推到顶点，TREASURE 与 BABYMONSTER 则承担第四、第五代的接力。2019 年 Burning Sun 事件与梁铉锡退居幕后让公司经历重创，2026 年 30 周年是它的修复与再出发节点。",
      strategy: ["嘻哈与制作人文化", "艺人自作曲", "时尚 / 全球品牌合作", "YG Plus / THEBLACKLABEL 厂牌化"],
      timeline: [["1996", "梁铉锡创立铉企划"], ["1997", "JINUSEAN 出道"], ["1998", "1TYM 出道"], ["2006", "BIGBANG 出道"], ["2009", "2NE1 出道"], ["2014", "WINNER 出道"], ["2015", "iKON 出道"], ["2016", "BLACKPINK 出道"], ["2019", "Burning Sun 争议；梁铉锡退出经营一线"], ["2020", "TREASURE 出道"], ["2022", "BLACKPINK 世界巡演；2NE1 合体"], ["2023", "BABYMONSTER 出道"], ["2024", "2NE1 重组巡演"], ["2025", "BABYMONSTER 巡演扩张"], ["2026", "YG 创立 30 周年；BIGBANG 20 周年"]],
      current: "BIGBANG（3 人）、WINNER、TREASURE、BABYMONSTER；Solo：G-Dragon、Taeyang、Daesung、Jinu、Sean、Eun Ji-won（后加入 YG）等。THEBLACKLABEL 运营 MEOVV、全昭弥、太阳等。",
      labels: "YG Entertainment · THEBLACKLABEL · YG PLUS · YGEX",
      wikiExtra: "YG 不是 SM 式“全封闭工厂”的对立面，而是另一种垂直整合：作词作曲、制作人、视觉导演和艺人品牌共享同一套嘻哈审美。"
    },
    {
      id: "dsp", name: "DSP Media", short: "DSP", kind: "中型", camp: "RBW 子公司",
      founded: "1991（大成企划）", founder: "李浩延（Lee Ho-yeon）", hq: "首尔",
      status: "活跃 · 2022 年起为 RBW 子公司", color: "#4aa8ff", monogram: "DSP",
      tagline: "曾经与 SM 分庭抗礼的“现实主义”对手",
      wiki: "DSP Media",
      story: "DSP 的第一代叙事是 SM 的镜像：水晶男孩对抗 H.O.T.，Fin.K.L 对抗 S.E.S.，公司强调“现实感”与亲近感，而不是神秘感。第二代又用 SS501 与 KARA 证明它仍有打造顶流的能力，KARA 更成为 2007 年女团三强之一。但在 KARA 合约纠纷、成员变动与后续团体运营失速之后，DSP 没把单点成功转化为公司能力。2022 年 RBW 完成收购，DSP 从“双雄”之一降格为中型子公司，这是第一代公司分化最直观的注脚。",
      strategy: ["现实感 / 亲近感偶像", "演员与歌手双线", "第一代对垒叙事", "被 RBW 收购后的厂牌化"],
      timeline: [["1991", "大成企划成立"], ["1997", "水晶男孩出道"], ["1998", "Fin.K.L 出道"], ["2005", "SS501 出道"], ["2007", "KARA 出道"], ["2011", "KARA 日本爆发"], ["2014", "KARA 成员变动"], ["2016", "KARD 预备；DSP 进入中型化"], ["2022", "RBW 收购 DSP"], ["2024", "Young Posse 等新团扩张"], ["2026", "作为 RBW 子公司持续运营"]],
      current: "KARD、Young Posse、许英智等；KARA 以重组形态活动。",
      labels: "DSP Media · RBW 集团子公司",
      wikiExtra: "第一代的“双雄”没有延续成第二代的双雄：SM 完成了体系升级，DSP 则在艺人合约、团体延续与资本化上连续失分。"
    },
    {
      id: "rbw", name: "RBW", short: "RBW", kind: "中型", camp: "RBW 集团",
      founded: "2010", founder: "金道勋（Kim Do-hoon）", hq: "首尔",
      status: "活跃 · 2026 年仍为 DSP / WM 控股方", color: "#ffb84d", monogram: "RBW",
      tagline: "靠一个女团和一连串收购做大的中型集团",
      wiki: "RBW (company)",
      story: "RBW 以 MAMAMOO 为核心资产起家，随后把“收购”变成规模策略：2021 年收购 WM Entertainment（Oh My Girl、ONF、B1A4），2022 年收购 DSP Media（KARA、KARD），形成横跨多厂牌的中型集团。RBW 的挑战也很清楚：MAMAMOO 的个人合约分散之后，集团需要新的头部 IP；而子公司整合能否产生协同，而不是简单叠加。",
      strategy: ["MAMAMOO 与实力型女团", "并购多厂牌", "日本 / 海外发行", "制作人中心制"],
      timeline: [["2010", "RBW 成立"], ["2014", "MAMAMOO 出道"], ["2019", "MAMAMOO 进入全球巡演"], ["2021", "收购 WM Entertainment"], ["2022", "收购 DSP Media"], ["2023", "Purple Kiss、Young Posse 等扩张"], ["2026", "DSP / WM 继续作为子公司运营"]],
      current: "MAMAMOO、KARD、Purple Kiss、Young Posse；子公司 WM：Oh My Girl、ONF、B1A4；DSP：KARD、Young Posse 等。",
      labels: "RBW · DSP Media · WM Entertainment",
      wikiExtra: "RBW 是理解“中型公司如何用资本换时间”的样本：它没有从零复制一个 SM，而是买下第一代旧巨头与一代中型公司的资产。"
    },
    {
      id: "starship", name: "Starship Entertainment", short: "Starship", kind: "中型", camp: "Kakao 集团",
      founded: "2008", founder: "金时代（Kim Shi-dae）", hq: "首尔",
      status: "活跃 · Kakao Entertainment 子公司", color: "#4dd4ff", monogram: "SS",
      tagline: "从 SISTAR 到 IVE：中型公司的长跑",
      wiki: "Starship Entertainment",
      story: "Starship 在 2010 年代用 SISTAR 建立辨识度：健康、性感、夏日，且不依赖“神秘感”。此后 MONSTA X、WJSN 接力，2021 年 IVE 的爆发让 Starship 第一次拥有真正意义上的第四代顶流女团。作为 Kakao 娱乐的子公司，Starship 与 SM、High Up 处在同一资本阵营，这为它在发行、平台与全球巡演上提供了支撑。",
      strategy: ["高辨识度女团", "夏季概念", "Kakao 集团协同", "演员与综艺多线"],
      timeline: [["2008", "Starship 成立"], ["2010", "SISTAR 出道"], ["2015", "MONSTA X 出道"], ["2016", "宇宙少女出道"], ["2019", "CRAVITY 预备"], ["2020", "CRAVITY 出道"], ["2021", "IVE 出道"], ["2023", "IVE 全球巡演"], ["2026", "Kakao 集团内多厂牌协同"]],
      current: "MONSTA X、WJSN、CRAVITY、IVE；Solo：K.Will、韶宥等。",
      labels: "Starship · Kakao Entertainment 子公司",
      wikiExtra: "Starship 的路径说明：中型公司不必每代都赢，只要在一代里抓住一个全民级女团，就能重新回到牌桌。"
    },
    {
      id: "cube", name: "Cube Entertainment", short: "Cube", kind: "中型", camp: "独立上市",
      founded: "2008", founder: "洪胜成（Hong Seung-sung）", hq: "首尔",
      status: "活跃 · 独立运营", color: "#ffcd4d", monogram: "CUBE",
      tagline: "音乐性与舞台表现力的中型强者",
      wiki: "Cube Entertainment",
      story: "Cube 由原 JYP 制作人洪胜成创立，早期用 BEAST 与 4Minute 迅速跻身一线，随后 BTOB、CLC、PENTAGON 延续中型公司的稳定产出。2018 年 (G)I-DLE 的出道让 Cube 再次拥有全球级女团；2025 年团体去掉“G”，以 i-dle 名义继续。Cube 的故事也是中型公司的典型：爆款可以来自一个自给自足的创作核心，但公司规模的跃迁需要更多连续成功。",
      strategy: ["音乐性优先", "自给自足型偶像", "舞台表现力", "中型公司多团并行"],
      timeline: [["2008", "Cube 成立"], ["2009", "BEAST、4Minute 出道"], ["2013", "BTOB 出道"], ["2015", "CLC 出道"], ["2016", "PENTAGON 出道"], ["2018", "(G)I-DLE 出道"], ["2021", "BTOB 合约调整"], ["2024", "NOWADAYS 出道"], ["2025", "(G)I-DLE 更名为 i-dle"]],
      current: "i-dle、BTOB、PENTAGON、NOWADAYS 等。",
      labels: "Cube Entertainment",
      wikiExtra: "Cube 的强项是“让艺人参与创作”：BEAST、BTOB、PENTAGON、(G)I-DLE 都有成员写歌，这降低了公司对单一制作人的依赖。"
    },
    {
      id: "s2", name: "S2 Entertainment", short: "S2", kind: "小型", camp: "独立",
      founded: "2021", founder: "洪胜成（Hong Seung-sung）", hq: "首尔",
      status: "活跃 · 小型公司", color: "#ff7a9c", monogram: "S2",
      tagline: "Cube 创始人的第二次创业",
      wiki: "S2 Entertainment",
      story: "S2 由前 Cube Entertainment 代表洪胜成于 2021 年创立，2023 年推出 KISS OF LIFE。公司规模不大，但成员配置刻意避开“全练习生”路线：Julie 有长期海外训练经历，Natty 参加过《Sixteen》《Idol School》并 solo 出道，Belle 是已有署名的创作型主唱，Haneul 是新人。四人都具备“能单独站上舞台”的能力，这使 KISS OF LIFE 以现场与声线而非大规模企划取胜。",
      strategy: ["实力型四人女团", "成员个人先行曲", "创作与现场", "小型公司差异化"],
      timeline: [["2021", "S2 成立"], ["2023", "KISS OF LIFE 出道"], ["2024", "《Midas Touch》《Sticky》连续走红"], ["2025", "日本出道"], ["2026", "持续全球活动"]],
      current: "KISS OF LIFE。",
      labels: "S2 Entertainment",
      wikiExtra: "KISS OF LIFE 是“小公司靠成员完成度突围”的样本：S2 没有大型练习生池，但四名成员各自已有训练与作品积累。"
    },
    {
      id: "fnc", name: "FNC Entertainment", short: "FNC", kind: "中型", camp: "独立上市",
      founded: "2006", founder: "韩成豪（Han Seong-ho）", hq: "首尔",
      status: "活跃 · 乐队与偶像双线", color: "#ff785a", monogram: "FNC",
      tagline: "把乐队做成偶像，把偶像做成乐队",
      wiki: "FNC Entertainment",
      story: "FNC 以 FTISLAND、CNBLUE 开创“乐队偶像”品类：既有现场演奏，也有偶像工业的脸与粉丝运营。2010 年代 FNC 用 AOA、SF9 扩展版图，2010 年代末至 2020 年代又以 P1Harmony 进入第四代。FNC 证明中型公司可以靠一个清晰的品类切口长期存在，但也始终受制于头部团的周期性。",
      strategy: ["乐队偶像", "韩剧 / 演员经纪", "日本市场", "综艺与音乐并行"],
      timeline: [["2006", "FNC 成立"], ["2007", "FTISLAND 出道"], ["2009", "CNBLUE 日本出道"], ["2012", "AOA 出道"], ["2016", "SF9 出道"], ["2020", "P1Harmony 出道"], ["2023", "P1Harmony 全球巡演"], ["2026", "乐队与偶像双线运营"]],
      current: "FTISLAND、CNBLUE、SF9、P1Harmony、AMPERS&ONE 等。",
      labels: "FNC Entertainment",
      wikiExtra: "在清一色“舞蹈男团”的市场里，FNC 的乐队偶像是一种差异化定位：现场能力是产品的一部分，而不只是附加项。"
    },
    {
      id: "kq", name: "KQ Entertainment", short: "KQ", kind: "中型", camp: "独立",
      founded: "2016", founder: "金奎旭（Kim Kyu-wook）", hq: "首尔",
      status: "活跃 · 表演型男团强国", color: "#ff4f6d", monogram: "KQ",
      tagline: "靠“舞台怪物”从中小公司杀出",
      wiki: "KQ Entertainment",
      story: "KQ 是第四代最典型的“中小公司逆袭”样本：没有四大社的练习生池与平台，ATEEZ 以高密度现场、世界观叙事和全球巡演建立粉丝基本盘，随后 xikers 接力。KQ 的成长说明，在 YouTube 与巡演时代，中型公司可以绕开传统电视资源，直接用舞台能力换取全球市场。",
      strategy: ["表演与现场", "世界观叙事", "全球巡演", "自制内容"],
      timeline: [["2016", "KQ 成立"], ["2017", "KQ Fellaz 预备"], ["2018", "ATEEZ 出道"], ["2019", "ATEEZ 首次全球巡演"], ["2020", "ATEEZ 专辑销量突破"], ["2022", "ATEEZ 世界巡演"], ["2023", "xikers 出道"], ["2026", "ATEEZ / xikers 双团并行"]],
      current: "ATEEZ、xikers；Solo：弘中、伞等。",
      labels: "KQ Entertainment",
      wikiExtra: "KQ 的竞争力不是“大”，而是“准”：把有限资源集中在一组能打的现场舞台上。"
    },
    {
      id: "wakeone", name: "WAKEONE", short: "WAKEONE", kind: "平台", camp: "CJ ENM",
      founded: "2021", founder: "CJ ENM 整合", hq: "首尔",
      status: "活跃 · CJ ENM 旗下", color: "#7cf5d6", monogram: "W1",
      tagline: "选秀工业的终点与起点",
      wiki: "WakeOne",
      story: "WAKEONE 由 CJ ENM 整合 Stone Music、OTR 等厂牌而来，是 Mnet 选秀节目与企划团的主要承接方。Kep1er、ZEROBASEONE、izna 都从这里出发；它的角色介于“厂牌”和“节目运营公司”之间：节目负责制造关注度，WAKEONE 负责合约期内的专辑、巡演与商业运营。2026 年 Kep1er 以 6 人体制继续、ZB1 从 9 人缩为 5 人，正是选秀工业化最现实的一面。",
      strategy: ["Mnet 选秀联动", "企划团运营", "CJ ENM 发行与平台", "多团并行"],
      timeline: [["2021", "WAKEONE 成立"], ["2021", "Kep1er 出道"], ["2022", "Kep1er 日本活动"], ["2023", "ZEROBASEONE 出道"], ["2024", "Kep1er 续约；izna 出道"], ["2025", "ZB1 企划期延长"], ["2026", "Kep1er 以 6 人体制继续；ZB1 转为 5 人体制"]],
      current: "ZEROBASEONE（5 人）、Kep1er（6 人）、izna；Solo：金在奂、曹柔理、李锡勋等。",
      labels: "WAKEONE · CJ ENM",
      wikiExtra: "选秀团是“高开高走”的典型：出道即拥有节目流量，但合约期、成员归属与续约意愿决定了它们往往不能按普通团体的生命周期成长。"
    },
    {
      id: "highup", name: "High Up Entertainment", short: "High Up", kind: "中型", camp: "Kakao / SM 系",
      founded: "2017", founder: "Black Eyed Pilseung（Rado）", hq: "首尔",
      status: "活跃 · 2026.12 起 SM 持股 74.6%", color: "#ff7ab8", monogram: "H!",
      tagline: "制作人主导的“清新高 teen”",
      wiki: "High Up Entertainment",
      story: "High Up 由制作组合 Black Eyed Pilseung 的 Rado 创立，2020 年推出 STAYC。它的产品逻辑与大型公司不同：以制作人的歌曲品味为中心，强调“TEEN FRESH”的清新辨识度。2026 年 12 月 1 日，SM 宣布以 100 亿韩元认购新股，取得 74.6% 股权；STAYC 与 2026 年出道的 UNCHILD 被纳入 SM 3.0 的多厂牌版图。",
      strategy: ["制作人中心制", "TEEN FRESH 概念", "中小公司高效出道", "SM 3.0 外部厂牌"],
      timeline: [["2017", "High Up 成立"], ["2020", "STAYC 出道"], ["2021", "Kakao Entertainment 成为大股东"], ["2024", "STAYC 全球活动扩张"], ["2025", "UNCHILD 预备"], ["2026", "SM 收购 74.6% 股权"]],
      current: "STAYC、UNCHILD。",
      labels: "High Up · 2026 起 SM 3.0 关联厂牌",
      wikiExtra: "High Up 被收购说明：中型公司的出路不一定只有独立做大，也可能是成为巨头多厂牌网络里的“内容供给单元”。"
    },
    {
      id: "theblacklabel", name: "THEBLACKLABEL", short: "TBL", kind: "厂牌", camp: "YG 系",
      founded: "2016", founder: "Teddy（朴洪俊）", hq: "首尔",
      status: "活跃 · YG Plus 关联厂牌", color: "#d3ff5a", monogram: "TBL",
      tagline: "YG 的制作人品牌，被单独拆出来经营",
      wiki: "The Black Label",
      story: "THEBLACKLABEL 是 YG 制作人 Teddy 的品牌化实验：它既服务 YG 艺人，也独立签约全昭弥、太阳、MEOVV 等。它的存在说明 YG 的核心资产不只是“偶像”，还有一整套可授权的制作、视觉与潮流方法论。MEOVV 于 2024 年出道，是 THEBLACKLABEL 从制作厂牌走向完整艺人公司的重要一步。",
      strategy: ["制作人品牌", "潮流视觉", "独立艺人经纪", "与 YG 共享制作资源"],
      timeline: [["2016", "THEBLACKLABEL 成立"], ["2018", "全昭弥加入"], ["2022", "太阳加入"], ["2024", "MEOVV 出道"], ["2025", "MEOVV 全球活动"], ["2026", "继续作为 YG 关联厂牌运营"]],
      current: "MEOVV、全昭弥、太阳、Zion.T、LØREN 等。",
      labels: "THEBLACKLABEL · YG Plus",
      wikiExtra: "把制作人单独做成品牌，是 K-pop 从“偶像工厂”向“创作者品牌”转型的一个信号。"
    },
    {
      id: "fantagio", name: "Fantagio", short: "Fantagio", kind: "中型", camp: "独立",
      founded: "2008", founder: "罗丙俊（Na Byung-jun）", hq: "首尔",
      status: "活跃 · 演员与偶像并行", color: "#d4a373", monogram: "FTG",
      tagline: "演员经纪与偶像团的双轮公司",
      wiki: "Fantagio",
      story: "Fantagio 以演员经纪起家，2016 年推出 ASTRO，把“清爽少年感”带入第三代男团竞争。ASTRO 在音源与演戏两条线都取得成功，但 2023 年 Moonbin 去世、Rocky 离队让团体进入调整期。Fantagio 的案例说明：中型公司可以在“演员 + 偶像”之间建立协同，但艺人个人风险也会直接传导到团体。",
      strategy: ["演员经纪", "清爽少年感男团", "音源与影视联动", "多线艺人管理"],
      timeline: [["2008", "Fantagio 成立"], ["2016", "ASTRO 出道"], ["2018", "ASTRO 日本出道"], ["2020", "文彬与产贺小分队"], ["2023", "Moonbin 去世；Rocky 离队"], ["2024", "ASTRO 以 4 人继续"], ["2026", "演员与团体双线运营"]],
      current: "ASTRO（4 人）、Wei 等；演员阵容包括车银优等。",
      labels: "Fantagio",
      wikiExtra: "ASTRO 的演员成员车银优是“偶像—演员”双向导流的典型，但这也让团体活动更容易受个人行程影响。"
    },
    {
      id: "drmusic", name: "DR Music", short: "DR", kind: "小型", camp: "独立",
      founded: "1994", founder: "李泰元（Lee Tae-won）", hq: "首尔",
      status: "活跃 · 小型公司", color: "#ffb347", monogram: "DR",
      tagline: "第一代女团生态里的“强悍独立女性”",
      wiki: "DR Music",
      story: "DR Music 在 1997 年推出 Baby V.O.X，以强势、独立的女性形象区别于 S.E.S. 与 Fin.K.L 的少女感。Baby V.O.X 在中国与东南亚拥有超出韩国本土的影响力，是早期韩流外扩的重要一环。DR Music 此后长期在中小规模运营，说明第一代生态并非只有 SM 与 DSP 两家。",
      strategy: ["强势女团形象", "海外市场", "小型公司长期运营"],
      timeline: [["1994", "DR Music 成立"], ["1997", "Baby V.O.X 出道"], ["1998", "Baby V.O.X 亚洲活动"], ["1999", "《Ya Ya Ya》走红"], ["2004", "成员更替"], ["2006", "组合活动停止"], ["2024", "重组演出讨论"], ["2026", "小型厂牌运营"]],
      current: "Baby V.O.X（重组形态）、旗下小型艺人。",
      labels: "DR Music",
      wikiExtra: "Baby V.O.X 证明：第一代的女团竞争不是“少女感”的单一路径，强势与独立同样可以形成大众记忆。"
    },
    /* ---------- HYBE 厂牌 ---------- */
    {
      id: "bighit", name: "BigHit Music", short: "BigHit", kind: "厂牌", camp: "HYBE",
      founded: "2005", founder: "方时赫", hq: "首尔", parent: "hybe",
      status: "活跃 · HYBE 核心厂牌", color: "#9d8cff", monogram: "BH",
      tagline: "BTS 的原点，也是 HYBE 的起点",
      wiki: "Big Hit Music",
      story: "Big Hit 从一家小型嘻哈公司变成全球现象，靠的是 BTS。它没有选择 SM 式的“完美偶像”，而是让成员持续参与创作、在社交媒体上直接与粉丝建立关系。2021 年组织重组后，Big Hit 作为 HYBE 旗下厂牌独立运营，先后推出 TXT 与 CORTIS，负责延续“艺术家型偶像”的路线。",
      strategy: ["艺术家型偶像", "粉丝直连", "长周期叙事", "多世代男团接力"],
      timeline: [["2005", "Big Hit 成立"], ["2013", "BTS 出道"], ["2016", "BTS 全球扩张"], ["2019", "TXT 出道"], ["2020", "BTS 登顶 Billboard Hot 100"], ["2021", "HYBE 重组，BigHit Music 独立"], ["2022", "BTS 进入军白期"], ["2025", "BTS 全员回归"], ["2025", "CORTIS 出道"], ["2026", "BTS《ARIRANG》世界巡演"]],
      current: "BTS、TOMORROW X TOGETHER、CORTIS、李贤。",
      labels: "BigHit Music · HYBE",
      wikiExtra: "Big Hit 的路径不可复制：它用一个团赌赢了全球市场，但之后必须用 TXT、CORTIS 证明自己不是“单团公司”。"
    },
    {
      id: "pledis", name: "Pledis Entertainment", short: "Pledis", kind: "厂牌", camp: "HYBE",
      founded: "2007", founder: "韩成洙（Han Seong-soo）", hq: "首尔", parent: "hybe",
      status: "活跃 · HYBE 子公司", color: "#7ed6ff", monogram: "PL",
      tagline: "从毕业制实验到“自给自足”神话",
      wiki: "Pledis Entertainment",
      story: "Pledis 早期以 After School 的毕业制、NU'EST 的跨国成员实验闻名，2015 年 SEVENTEEN 的成功彻底改变了公司的位置：13 名成员自己写歌、编舞、做企划，把“自给自足”变成品牌。2020 年 HYBE 收购 Pledis，SEVENTEEN 的全球巡演与 TWS 的出道获得更大的平台支撑。",
      strategy: ["自给自足型偶像", "大型团体", "毕业制 / 分队实验", "HYBE 平台协同"],
      timeline: [["2007", "Pledis 成立"], ["2009", "After School 出道"], ["2012", "NU'EST 出道"], ["2015", "SEVENTEEN 出道"], ["2019", "NU'EST 重组"], ["2020", "HYBE 收购 Pledis"], ["2022", "SEVENTEEN 全球巡演"], ["2024", "TWS 出道"], ["2026", "SEVENTEEN / TWS 并行"]],
      current: "SEVENTEEN、TWS、BSS 等分队；Solo：黄旼炫、Bumzu 等。",
      labels: "Pledis · HYBE",
      wikiExtra: "SEVENTEEN 证明中型公司也能靠“成员参与创作”建立护城河：公司提供训练与舞台，作品与企划由团体共同完成。"
    },
    {
      id: "belift", name: "BELIFT LAB", short: "BELIFT", kind: "厂牌", camp: "HYBE",
      founded: "2018", founder: "HYBE × CJ ENM 合资", hq: "首尔", parent: "hybe",
      status: "活跃 · HYBE 子公司", color: "#72f1c8", monogram: "BL",
      tagline: "选秀节目与厂牌工业的接口",
      wiki: "Belift Lab",
      story: "BELIFT 由 HYBE 与 CJ ENM 合资成立，2020 年通过 Mnet《I-LAND》推出 ENHYPEN。2023 年 HYBE 收购 CJ ENM 所持股份后，BELIFT 成为 HYBE 全资厂牌。2024 年 ILLIT 出道，延续了“节目造势 + 厂牌运营”的模式。",
      strategy: ["选秀节目联动", "全球男团", "HYBE 制作体系", "日本市场"],
      timeline: [["2018", "BELIFT 成立"], ["2020", "《I-LAND》与 ENHYPEN"], ["2021", "ENHYPEN 出道后首张专辑"], ["2023", "HYBE 全资控股"], ["2024", "ILLIT 出道"], ["2025", "ENHYPEN 世界巡演"], ["2026", "ILLIT / ENHYPEN 双线"]],
      current: "ENHYPEN、ILLIT。",
      labels: "BELIFT LAB · HYBE",
      wikiExtra: "BELIFT 是“节目流量 → 厂牌长期运营”的典型；但节目能带来开局，能否长跑仍取决于厂牌的音乐与全球运营。"
    },
    {
      id: "source", name: "SOURCE MUSIC", short: "SOURCE", kind: "厂牌", camp: "HYBE",
      founded: "2009", founder: "苏成镇（So Sung-jin）", hq: "首尔", parent: "hybe",
      status: "活跃 · HYBE 子公司", color: "#ff93b3", monogram: "SRC",
      tagline: "从 GFRIEND 到 LE SSERAFIM 的女团厂牌",
      wiki: "Source Music",
      story: "SOURCE 以 GFRIEND 起家，2019 年被 HYBE 收购。GFRIEND 在 2021 年解散后，SOURCE 于 2022 年推出 LE SSERAFIM，并把“无畏”作为团体核心叙事。LE SSERAFIM 的全球成绩证明了 SOURCE 能在失去一个顶流女团后迅速重建，但也提醒人们：女团厂牌的连续性依赖练习生储备与企划能力。",
      strategy: ["女团专门厂牌", "无畏 / 自信叙事", "全球市场", "HYBE 平台"],
      timeline: [["2009", "SOURCE 成立"], ["2015", "GFRIEND 出道"], ["2019", "HYBE 收购"], ["2021", "GFRIEND 解散"], ["2022", "LE SSERAFIM 出道"], ["2023", "LE SSERAFIM 全球巡演"], ["2025", "GFRIEND 重组"], ["2026", "LE SSERAFIM 持续活动"]],
      current: "LE SSERAFIM；GFRIEND 以重组形态活动。",
      labels: "SOURCE MUSIC · HYBE",
      wikiExtra: "SOURCE 两次女团都强调“组合叙事”：GFRIEND 的校园力量感、LE SSERAFIM 的无畏姿态，都是先有概念再有成员。"
    },
    {
      id: "ador", name: "ADOR", short: "ADOR", kind: "厂牌", camp: "HYBE",
      founded: "2021", founder: "闵熙珍（Min Hee-jin）", hq: "首尔", parent: "hybe",
      status: "活跃 · 2026 年 NewJeans 转为 2 人体制", color: "#8cc8ff", monogram: "ADOR",
      tagline: "Y2K 审美与“艺人自主权”风暴的中心",
      wiki: "ADOR",
      story: "ADOR 是 HYBE 在 2021 年设立的厂牌，由前 SM 视觉总监闵熙珍主导。NewJeans 以 Y2K、松弛感与高完成度视觉迅速走红，2023 年《Get Up》登上 Billboard 200。2024 年 HYBE 与闵熙珍的冲突公开化，NewJeans 成员公开支持闵熙珍并在 11 月宣布解除合约；法院在 2025 年 10 月判定合约有效。2026 年 12 月，ADOR 宣布 NewJeans 以 Haerin、Hyein 两人体制准备新专辑，Minji 转向演戏、Hanni 发展个人音乐、Danielle 合约终止。",
      strategy: ["视觉 / 审美驱动", "Y2K 与复古未来", "品牌联名", "厂牌自治"],
      timeline: [["2021", "ADOR 成立"], ["2022", "NewJeans 出道"], ["2023", "《Get Up》登顶 Billboard 200"], ["2024", "HYBE–闵熙珍冲突；成员宣布解约"], ["2025", "法院判定合约有效；成员陆续回归"], ["2026", "NewJeans 转为 Haerin / Hyein 2 人体制"]],
      current: "NewJeans（Haerin、Hyein）；Minji 演戏、Hanni 个人音乐、Danielle 已离开 ADOR。",
      labels: "ADOR · HYBE",
      wikiExtra: "ADOR 事件是第五代的分水岭：它把“厂牌自治”“制作人权力”“艺人个人品牌”与“母公司控制”之间的矛盾公开化，也改变了粉丝对公司叙事的期待。"
    },
    {
      id: "koz", name: "KOZ Entertainment", short: "KOZ", kind: "厂牌", camp: "HYBE",
      founded: "2019", founder: "Zico（禹智皓）", hq: "首尔", parent: "hybe",
      status: "活跃 · HYBE 子公司", color: "#b28dff", monogram: "KOZ",
      tagline: "嘻哈制作人厂牌，意外长出了五代男团",
      wiki: "Koz Entertainment",
      story: "KOZ 由 Zico 创立，2020 年被 HYBE 收购。它原本是嘻哈 / R&B 制作人厂牌，2023 年推出 BOYNEXTDOOR，以“邻家少年”与生活化叙事切入第五代男团。BOYNEXTDOOR 的成长说明：在大型企划团与世界观男团之外，轻量、真实的少年感仍然有市场。",
      strategy: ["嘻哈 / R&B 制作", "邻家少年感", "生活化内容", "HYBE 平台"],
      timeline: [["2019", "KOZ 成立"], ["2020", "HYBE 收购"], ["2023", "BOYNEXTDOOR 出道"], ["2024", "BOYNEXTDOOR 首张专辑"], ["2025", "全球巡演"], ["2026", "持续扩张"]],
      current: "BOYNEXTDOOR、Zico、Dvwn 等。",
      labels: "KOZ · HYBE",
      wikiExtra: "KOZ 是 HYBE 多厂牌战略的收益样本：母公司给平台，厂牌保留自己的审美与制作人文化。"
    }
  ],

  external: [
    { id: "seotaiji", name: "徐太志和孩子们", kind: "起源", years: "1992—1996", note: "K-pop 的引爆点；成员梁铉锡后来创立 YG。", color: "#f2c14e" },
    { id: "ioi", name: "I.O.I", kind: "企划团", years: "2016—2017", note: "《Produce 101》第一季；成员流向 Somi、请夏、世正等。", color: "#72f1c8" },
    { id: "wannaone", name: "Wanna One", kind: "企划团", years: "2017—2019", note: "《Produce 101 S2》；姜丹尼尔、朴志训、AB6IX 等。", color: "#72f1c8" },
    { id: "izone", name: "IZ*ONE", kind: "企划团", years: "2018—2021", note: "《Produce 48》；张员瑛、安宥真 → IVE；宫胁咲良、金采源 → LE SSERAFIM。", color: "#72f1c8" },
    { id: "x1", name: "X1", kind: "企划团", years: "2019—2020", note: "《Produce X 101》；因投票造假争议提前解散。", color: "#72f1c8" },
    { id: "unis", name: "UNIS", kind: "企划团", years: "2024—", note: "《Universe Ticket》；第五代女性企划团。", color: "#c58cff" },
    { id: "closeyoureyes", name: "CLOSE YOUR EYES", kind: "企划团", years: "2024—", note: "《Project 7》；第五代男性企划团。", color: "#c58cff" },
    { id: "jtL", name: "jtL", kind: "衍生团", years: "2001—2005", note: "H.O.T. 三位成员离开 SM 后组成。", color: "#f2c14e" },
    { id: "viviz", name: "VIVIZ", kind: "衍生团", years: "2022—", note: "GFRIEND 银河、信飞、严智组成。", color: "#3ddc97" },
    { id: "shinhwaco", name: "Shinhwa Company", kind: "自立厂牌", years: "2003—", note: "神话集体离开 SM 后自设公司，偶像自主权的早期样本。", color: "#f2c14e" },
    { id: "aroundus", name: "Around Us", kind: "自立厂牌", years: "2017—", note: "Highlight（原 BEAST）离开 Cube 后成立。", color: "#3ddc97" },
    { id: "143ent", name: "143 Entertainment", kind: "经纪公司", years: "2023—", note: "iKON 离开 YG 后签约的公司。", color: "#6c8cff" },
    { id: "wm", name: "WM Entertainment", kind: "子公司", years: "2021—", note: "Oh My Girl、ONF、B1A4；2021 年起为 RBW 子公司。", color: "#ffb84d" },
    { id: "kakao", name: "Kakao Entertainment", kind: "资本平台", years: "—", note: "SM、Starship、High Up 的资本阵营。", color: "#ffd166" },
    { id: "cjenm", name: "CJ ENM", kind: "资本平台", years: "—", note: "WAKEONE 的母公司；Mnet 选秀与 CJ ENM 发行体系的核心。", color: "#7cf5d6" }
  ],

  timeline: [
    { y: "1992", title: "徐太志和孩子们登上舞台", text: "《Nan Arayo（我知道）》在 MBC 获得巨大反响，现代舞曲、说唱与青少年偶像第一次成为韩国乐坛的中心。" },
    { y: "1995", title: "SM 成立", text: "李秀满把日本杰尼斯的练习生制度引入韩国，偶像从“歌手”变成可被企划、训练、包装的产品。" },
    { y: "1996", title: "H.O.T. 出道", text: "第一代男团的原点。随后水晶男孩、S.E.S.、Fin.K.L 在 1997—1998 年形成双雄对垒。" },
    { y: "1997", title: "亚洲金融危机与偶像外扩", text: "韩国唱片业受冲击，SM 与 DSP 开始把中国市场作为增量；韩流的第一轮外扩由此开始。" },
    { y: "2001", title: "H.O.T. 解散 / 神话离开 SM", text: "合约与分成矛盾第一次被公开化；神话集体转投新公司，成为偶像自主权的早期案例。" },
    { y: "2003", title: "东方神起出道", text: "第二代的开端。全员主唱、日本市场与大型粉丝应援，把偶像产业推向“亚洲韩流”。" },
    { y: "2006", title: "BIGBANG 出道", text: "成员自作曲、强烈个人风格与嘻哈制作，让偶像从“被制作的产品”变成“创作主体”。" },
    { y: "2007", title: "女团大年", text: "Wonder Girls、KARA、少女时代同年出道，女团从“少数派”变成产业核心品类。" },
    { y: "2009", title: "2NE1、f(x)、4Minute、BEAST 出道", text: "女团审美开始分化，中型公司批量出现；YG 从“异类”变成真正的竞争者。" },
    { y: "2012", title: "EXO 与《江南 Style》", text: "EXO 用“双队并行”探索中日韩市场；PSY 则让 K-pop 第一次成为全球网络现象。" },
    { y: "2013", title: "BTS 出道", text: "起初并不被看好，却在此后十年改写 K-pop 的全球结构；Big Hit 由此成为新资本力量。" },
    { y: "2015", title: "TWICE、SEVENTEEN、GFRIEND 出道", text: "女团走向“日韩双市场”，男团出现“自给自足”模式；第四代女团的雏形在这一年埋下。" },
    { y: "2016", title: "BLACKPINK、NCT 出道", text: "YG 把女团做成全球时尚品牌；SM 用 NCT 推进“无限成员 / 多分队”实验。" },
    { y: "2018", title: "BTS 登顶 Billboard 200", text: "《Love Yourself: Tear》成为首张登顶 Billboard 200 的韩语专辑；K-pop 进入“全球主流”阶段。" },
    { y: "2020", title: "HYBE 上市 / BTS《Dynamite》", text: "BTS 首次登顶 Billboard Hot 100；HYBE 上市，多厂牌与粉丝平台成为资本市场的新故事。" },
    { y: "2022", title: "DSP 被 RBW 收购", text: "第一代“双雄”之一正式成为中型子公司；同年 LE SSERAFIM、NewJeans 出道。" },
    { y: "2023", title: "SM 收购战 / 第五代揭幕", text: "HYBE 与 Kakao 争夺 SM，最终 Kakao 成为最大股东；ZB1、RIIZE、BABYMONSTER 等第五代团体出道。" },
    { y: "2024", title: "ADOR–NewJeans 冲突公开化", text: "闵熙珍与 HYBE 的矛盾公开化；NewJeans 成员在 11 月宣布解除合约，K-pop 史上最公开的公司—艺人冲突之一。" },
    { y: "2025", title: "BTS 全员回归 / 法院判定 NewJeans 合约有效", text: "BTS 结束军白期；法院在 10 月判定 NewJeans 与 ADOR 的合约仍有效，成员此后陆续回归。" },
    { y: "2026", title: "第五代进入“合约与资本”深水区", text: "Kep1er 以 6 人体制续行；ZB1 从 9 人转为 5 人；SM 收购 High Up；NewJeans 于 12 月转为 Haerin / Hyein 两人体制。第五代没有稳定成“几大”，而是变成一张不断重组的公司网络。" }
  ],

  showLineage: [
    { show: "Produce 101", year: "2016", group: "I.O.I", members: ["Somi（全昭弥）", "金请夏", "金世正", "郑彩妍", "周洁琼"], note: "限定一年；成员随后分散到各公司。", link: "ioi" },
    { show: "Produce 101 S2", year: "2017", group: "Wanna One", members: ["姜丹尼尔", "朴志训", "金在奂", "邕圣祐", "李大辉（AB6IX）"], note: "限定一年半；解散后成员进入 CIX、AB6IX、WEi 等。", link: "wannaone" },
    { show: "Produce 48", year: "2018", group: "IZ*ONE", members: ["张员瑛 → IVE", "安宥真 → IVE", "宫胁咲良 → LE SSERAFIM", "金采源 → LE SSERAFIM", "曹柔理"], note: "韩日联合企划；解散后成员成为第四代女团的核心资产。", link: "izone" },
    { show: "Produce X 101", year: "2019", group: "X1", members: ["金曜汉 → WEi", "金宇硕 → WEi", "韩胜宇 → VICTON", "宋亨俊 → CRAVITY", "李垠尚"], note: "投票造假争议后提前解散，成为选秀工业的转折点。", link: "x1" },
    { show: "Girls Planet 999", year: "2021", group: "Kep1er", members: ["崔有真", "沈小婷", "金采炫", "金多娟", "休宁巴伊叶"], note: "企划期延长后以 6 人体制继续活动（2026）。", link: "kep1er" },
    { show: "Boys Planet", year: "2023", group: "ZEROBASEONE", members: ["成韩彬", "金地雄", "石马修", "金泰来", "朴乾旭"], note: "2026 年 3 月从 9 人转为 5 人体制。", link: "zerobaseone" },
    { show: "I-LAND", year: "2020", group: "ENHYPEN", members: ["梁祯元", "李羲承", "朴综星", "沈载伦", "朴成训"], note: "BELIFT 与 Mnet 合作；HYBE 多厂牌的起点之一。", link: "enhypen" },
    { show: "I-LAND 2", year: "2024", group: "izna", members: ["Mai", "尹智允", "Koko", "柳思朗", "郑世菲"], note: "WAKEONE 与 THEBLACKLABEL 合作推出。", link: "izna" },
    { show: "The Debut: Dream Academy", year: "2024", group: "KATSEYE", members: ["Sophia", "Lara", "Daniela", "Manon", "Megan", "Yoonchae"], note: "HYBE x Geffen 的全球女团实验。", link: "katseye" }
  ],

  extras: [
    { name: "Jellyfish", note: "VIXX、VERIVERY 等；中型公司以概念男团见长。" },
    { name: "WM", note: "B1A4、Oh My Girl、ONF；2021 年起为 RBW 子公司。" },
    { name: "Woollim", note: "Infinite、Lovelyz、Golden Child、DRIPPIN；SM 关联生态。" },
    { name: "C9", note: "CIX、EPEX 等。" },
    { name: "TOP Media", note: "Teen Top、UP10TION、MCND。" },
    { name: "Mystic Story", note: "Billlie、Yoon Jong-shin；2017—2025 曾为 SM 子公司。" },
    { name: "P NATION", note: "PSY 创立；Heo Sung-hyun、TNX 等。" },
    { name: "MODHAUS", note: "tripleS 的“24 人无限成员”实验。" },
    { name: "MNH", note: "8TURN、Chungha 等。" },
    { name: "143 Entertainment", note: "iKON 2023 年后的经纪公司。" },
    { name: "Around Us", note: "Highlight（原 BEAST）自立厂牌。" },
    { name: "Antenna", note: "柳喜烈、成始璄、李孝利、Zico 等；以“音乐人友好”著称。" }
  ],

  sources: [
    { label: "Wikipedia: K-pop", url: "https://en.wikipedia.org/wiki/K-pop" },
    { label: "Wikipedia: Seo Taiji and Boys", url: "https://en.wikipedia.org/wiki/Seo_Taiji_and_Boys" },
    { label: "Wikipedia: SM Entertainment", url: "https://en.wikipedia.org/wiki/SM_Entertainment" },
    { label: "Wikipedia: HYBE", url: "https://en.wikipedia.org/wiki/Hybe" },
    { label: "Wikipedia: JYP Entertainment", url: "https://en.wikipedia.org/wiki/JYP_Entertainment" },
    { label: "Wikipedia: YG Entertainment", url: "https://en.wikipedia.org/wiki/YG_Entertainment" },
    { label: "Wikipedia: DSP Media", url: "https://en.wikipedia.org/wiki/DSP_Media" },
    { label: "BBC: NewJeans to return as duo", url: "https://www.bbc.com/news/articles/cmq5vpdw4ne9o" },
    { label: "Music Business Worldwide: SM to acquire High Up", url: "https://www.musicbusinessworldwide.com/sm-entertainment-to-acquire-majority-stake-in-k-pop-agency-high-up-entertainment-for-7-5m/" },
    { label: "Soompi: ZEROBASEONE to continue as 5-member group", url: "https://www.soompi.com/article/1818949wpp/zerobaseone-confirmed-to-continue-as-5-member-group" },
    { label: "Chosun: BABYMONSTER's Coachella debut", url: "https://www.chosun.com/english/kpop-culture-en/2026/11/11/GBN43BXIBVG27LHR5DGM2J6TEQ/" },
    { label: "YG Life: YG's new chapter toward the next 30 years", url: "https://yg-life.com/archives/196848?lang=en" },
    { label: "Yonhap: Supreme Court confirms Taeil's 3 1/2-year term", url: "https://en.yna.co.kr/view/AEN20251227000900315" },
    { label: "Yonhap: Shoo gets suspended prison term for gambling", url: "https://en.yna.co.kr/view/AEN20190218006300315" },
    { label: "Reuters: Suga fined for drunk driving on e-scooter", url: "https://www.reuters.com/world/asia-pacific/bts-member-suga-fined-11500-drunk-driving-e-scooter-2024-09-30/" },
    { label: "Yonhap: B.I gets suspended sentence for drug abuse", url: "https://en.yna.co.kr/view/AEN20210910005900315" },
    { label: "Forbes: Wonho cleared of drug charges", url: "https://www.forbes.com/sites/jeffbenjamin/2020/03/14/wonho-kpop-star-former-monsta-x-member-cleared-drug-charges/" },
    { label: "NME: Seungri released after 18-month term", url: "https://www.nme.com/news/music/former-k-pop-star-seungri-serve-18-month-jail-term-appeal-rejected-big-bang-3233932" },
    { label: "BBC: Hyunjin apology for school bullying", url: "https://www.bbc.com/news/world-asia-56235160" },
    { label: "Yonhap: Shin Hye-sung gets suspended sentence", url: "https://en.yna.co.kr/view/AEN20230420005900315" },
    { label: "SBS: Ko Ji-yong confirms divorce", url: "https://news.sbs.co.kr/english/article.do?news_id=N1008680003" },
    { label: "Chosun: Lee Min-woo marries Lee Ami", url: "https://prod.biz.chosun.com/en/en-entertainment/2026/03/30/D6LOSRTV3JH6JK4LXPHILXYM4Q" }
  ]
};

/* 全局辅助函数：成员 / 作品 */
function m(stage, real, role, nat, solo, wiki, flag, note) {
  return {
    stage: stage,
    real: real || "",
    role: role || "成员",
    nat: nat || "韩",
    solo: solo || "",
    wiki: wiki || stage,
    flag: flag || "",
    note: note || ""
  };
}
function w(y, t, n) {
  return { y: y, t: t, n: n || "" };
}
