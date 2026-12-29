/* 争议与低潮（粉丝语境里的“黑料”）
   原则：只收录有公开报道、官方回应或司法结果的事件；“指控”不等于定罪；
   不收录未证实谣言、私生活八卦与匿名爆料。低潮包括合约、成员变动、健康与产业环境。 */
window.KPOP.controversies = {
  note: "只收录有公开报道、官方回应或司法结果的事件；“指控”不等于定罪。不收录未证实谣言、私生活八卦和匿名爆料。低潮包括合约、成员变动、健康与产业环境，不等于丑闻。",
  kinds: {
    legal: "司法",
    allegation: "指控 / 争议",
    official: "官方",
    low: "低潮",
    lineup: "成员变动",
    health: "健康",
    contract: "合约",
    dispute: "争议"
  },
  group: {
    hot: [
      { y: "1998", type: "dispute", title: "《Line Up!》被指抄袭", text: "《Resurrection》主打《Line Up!》被指与 Rage Against the Machine《Killing in the Name》相似。H.O.T. 与 SM 否认抄袭；争议未有司法定论。" },
      { y: "2001", type: "contract", title: "合约破裂与粉丝抗议", text: "Tony An、Lee Jae-won、Jang Woo-hyuk 与 SM 就新合约谈崩，H.O.T. 解散。粉丝在 SM 总部前抗议，成为 K-pop 产业史上第一次大规模“公司—艺人—粉丝”冲突。" }
    ],
    ses: [
      { y: "2002", type: "lineup", title: "合约到期解散", text: "组合在 2002 年合约到期后解散；2016 年以出道 20 周年特别专辑短暂回归，但未恢复长期活动。" },
      { y: "2019", type: "legal", title: "Shoo 惯赌案", text: "Shoo 被查明 2016—2017 年在澳门等地多次赌博，涉案金额约 7.9 亿韩元。2019 年法院判处 6 个月有期徒刑、缓刑 2 年，并责令 80 小时社区服务。" }
    ],
    shinhwa: [
      { y: "2003", type: "contract", title: "六人集体离开 SM", text: "合约到期后，神话拒绝续约，集体转投新公司并成立 Shinhwa Company。组合名与商标归属一度成为争议焦点，但最终由成员继续使用。" },
      { y: "2022—2024", type: "legal", title: "申彗星酒驾与误开他人车辆", text: "2022 年 10 月，申彗星酒后驾驶，并在他人车辆内睡着；警方以拒绝呼气检测与非法使用车辆移送。2023 年 4 月一审判处有期徒刑 6 个月、缓刑 1 年，2024 年上诉维持原判。此后他长期停止公开活动。" }
    ],
    sechskies: [
      { y: "2000", type: "lineup", title: "巅峰期突然解散", text: "2000 年，水晶男孩在活动高峰突然宣布解散；2001 年推出最后一张专辑后停止团体活动，直到 2016 年才通过《无限挑战》重聚。" },
      { y: "2018—2019", type: "dispute", title: "Kang Sung-hoon 争议与退队", text: "Kang Sung-hoon 被粉丝起诉涉嫌挪用募捐款（本人否认），并涉及债务纠纷；2019 年 1 月宣布与 YG 解约并退出水晶男孩，称自己存在心理问题。" }
    ],
    finkl: [
      { y: "2005", type: "low", title: "无重大公开丑闻，长期停止团体活动", text: "Fin.K.L 没有重大司法或道德争议；主要低潮是 2005 年后成员各自发展、组合长期空白，直到 2019 年才通过综艺合体。" }
    ],
    god: [
      { y: "2004", type: "lineup", title: "Yoon Kye-sang 退出", text: "Yoon Kye-sang 在合约到期后退出组合，转向演员；g.o.d 以四人继续，之后进入长期休整，2014 年才以完整体重组。" }
    ],
    jinusean: [
      { y: "—", type: "low", title: "无重大公开争议", text: "JINUSEAN 没有重大司法或道德争议；主要低潮是 2000 年代后长期处于个人活动与综艺，团体活动稀少，2015 年才短暂重组。" }
    ],
    "1tym": [
      { y: "2006", type: "low", title: "无重大公开争议，团体解散", text: "1TYM 没有重大公开丑闻；低潮主要是成员各自转向制作、solo 与幕后，2006 年发行最后一张专辑后停止团体活动。" }
    ],
    babyvox: [
      { y: "2004—2006", type: "lineup", title: "成员更替与活动停止", text: "Baby V.O.X 后期成员变动频繁，2006 年后基本停止团体活动；尹恩惠转向演员，团体长期以重组演出形式出现。" }
    ],
    tvxq: [
      { y: "2009", type: "contract", title: "SM 专属合约纠纷与 JYJ 分裂", text: "Jaejoong、Yoochun、Junsu 与 SM 的专属合约纠纷公开化，三人离队并组成 JYJ；东方神起以允浩、昌珉两人继续。这场分裂改变了 K-pop 对“合约期限、分成与艺人自主权”的讨论。" },
      { y: "2019", type: "legal", title: "Park Yoochun 毒品案", text: "前成员 Park Yoochun 因购买并使用冰毒被起诉，2019 年被判 10 个月有期徒刑、缓刑 2 年，并处罚金；他随后宣布退出演艺圈。" }
    ],
    suju: [
      { y: "2006", type: "health", title: "车祸与成员重伤", text: "利特、希澈、圭贤等人在行程途中遭遇严重车祸，圭贤重伤住院。这是 Super Junior 早期最严重的团体危机。" },
      { y: "2009", type: "contract", title: "Hangeng 解约诉讼", text: "Hangeng 以合约条款与工作安排为由向 SM 提出解约，2010 年离开团体并转向中国市场；SJ-M 的中国活动由此受挫。" },
      { y: "2016", type: "legal", title: "Kangin 酒驾争议", text: "Kangin 曾于 2009 年、2016 年两次因酒驾引发争议；2019 年他退出 Super Junior，团体以个人活动与分队继续。" }
    ],
    snsd: [
      { y: "2014", type: "lineup", title: "Jessica 退出", text: "SM 宣布 Jessica 因个人品牌与团体行程冲突退出少女时代；Jessica 方面则称自己是在不知情的情况下被通知。双方说法不同，团体转为八人。" }
    ],
    shinee: [
      { y: "2017", type: "low", title: "Jonghyun 离世", text: "2017 年 12 月，Jonghyun 离世。团体暂停活动，后以四人继续；这是 SHINee 发展中最沉痛的低谷，并无公开丑闻。" }
    ],
    fx: [
      { y: "2014", type: "lineup", title: "Sulli 因恶评退出", text: "Sulli 因持续的网络恶评与行程压力退出 f(x)，团体转为四人；2015 年《4 Walls》后长期停止团体活动。" },
      { y: "2019", type: "low", title: "Sulli 离世与网络恶评争议", text: "Sulli 于 2019 年离世，引发韩国社会对网络恶评与艺人心理健康的广泛讨论；f(x) 未再以完整体回归。" }
    ],
    bigbang: [
      { y: "2011", type: "legal", title: "G-Dragon 大麻检测阳性", text: "G-Dragon 在日本接受检测时大麻呈阳性。检方考虑其初犯与数量较小，决定不起诉；事件仍对其“艺术家偶像”形象造成冲击。" },
      { y: "2017", type: "legal", title: "T.O.P 吸食大麻案", text: "T.O.P 被查出在 2016 年多次吸食大麻，2017 年被判 10 个月有期徒刑、缓刑 2 年，并接受 120 小时社区服务。" },
      { y: "2019—2023", type: "legal", title: "Seungri 与 Burning Sun 事件", text: "Seungri 因 Burning Sun 夜店事件被调查，涉及安排性交易、赌博、挪用资金等九项罪名。2022 年终审判处 1 年 6 个月有期徒刑，2023 年刑满释放；他于 2019 年退出 BIGBANG。" }
    ],
    "2ne1": [
      { y: "2014", type: "dispute", title: "Park Bom 的 Adderall 争议", text: "Park Bom 被曝 2010 年从美国携带 Adderall 入境，引发“毒品”争议。检方最终未起诉，但事件令她长期中断活动。" },
      { y: "2016", type: "lineup", title: "Minzy 离队与组合解散", text: "Minzy 于 2016 年离开 YG，2NE1 以三人继续；2017 年团体解散，直到 2024 年才以完整体重组。" }
    ],
    wondergirls: [
      { y: "2007—2010", type: "lineup", title: "成员频繁更替", text: "Hyuna 因健康原因在出道前退出，Sunmi 2010 年离队，Sunye、Sohee 先后离开。成员变动使团体难以维持稳定完整体。" },
      { y: "2017", type: "low", title: "正式解散", text: "2017 年团体在发行《Why So Lonely》后解散；没有重大司法丑闻，主要低潮是成员流失与团体周期结束。" }
    ],
    "2pm": [
      { y: "2009", type: "dispute", title: "Jay Park 出道前言论争议", text: "Jay Park 练习生时期在社交平台发表的贬低韩国言论被曝光，引发舆论反弹；他随后退队。2010 年他回归韩国乐坛，但未再回到 2PM。" },
      { y: "2012", type: "legal", title: "Nichkhun 酒驾", text: "Nichkhun 在首尔酒驾被查，血液酒精浓度超过吊销驾照标准；他公开道歉并暂停活动，后恢复团体活动。" }
    ],
    missa: [
      { y: "2016", type: "lineup", title: "Jia 离队", text: "Jia 约满离开 JYP，转向中国市场；2017 年 miss A 正式解散。没有重大司法争议，主要问题是成员个人活动强于团体活动。" }
    ],
    ss501: [
      { y: "2010", type: "contract", title: "合约到期与团体停止", text: "2010 年合约到期后成员分属不同公司，SS501 长期停止完整体活动；2025 年三位成员以 FIVE O ONE 名义展开 20 周年项目，并非全员重组。" },
      { y: "2014—2020", type: "legal", title: "Kim Hyun-joong 与前女友的长期诉讼", text: "前女友指控 Kim Hyun-joong 施暴并导致流产，索赔 16 亿韩元；Kim 否认并反诉。韩国法院最终判 Kim 胜诉，前女友因诈骗未遂等被判有罪。" }
    ],
    kara: [
      { y: "2011", type: "contract", title: "成员与 DSP 的合约纠纷", text: "KARA 四名成员与 DSP 就收入分配与合约条款发生公开纠纷，一度传出解散；最终双方和解，团体继续活动。" },
      { y: "2018—2019", type: "legal", title: "Goo Hara 与前男友的诉讼", text: "Goo Hara 2018 年与男友发生冲突并遭对方威胁；相关案件进入司法程序。2019 年 11 月，Goo Hara 离世。" }
    ],
    highlight: [
      { y: "2016", type: "lineup", title: "Jang Hyun-seung 离队", text: "Jang Hyun-seung 退出 BEAST，团体以五人继续，随后在 2017 年离开 Cube、成立 Around Us 并改名 Highlight。" },
      { y: "2017", type: "dispute", title: "团名商标争议", text: "BEAST 的商标留在 Cube，五名成员无法继续使用旧名；他们改名为 Highlight，成为“偶像商标权”讨论的代表案例。" },
      { y: "2019", type: "legal", title: "Yong Jun-hyung 卷入聊天室事件", text: "Yong Jun-hyung 在 2019 年“郑俊英聊天室”事件中被指接收非法拍摄视频，他承认相关事实并退出 Highlight。" }
    ],
    "4minute": [
      { y: "2016", type: "low", title: "只有 Hyuna 续约、组合解散", text: "2016 年合约到期时，只有 Hyuna 与 Cube 续约，4Minute 随即解散；没有重大司法争议，但“一人气成员带走全团”的结构性风险集中暴露。" }
    ],
    sistar: [
      { y: "2017", type: "low", title: "巅峰期解散", text: "2017 年 SISTAR 在仍具音源号召力时宣布解散，成员各自发展；没有重大公开丑闻。2022 年曾以完整体在节目合体，但未发行团体新作。" }
    ],
    cnblue: [
      { y: "2019", type: "legal", title: "Lee Jong-hyun 卷入聊天室事件", text: "Lee Jong-hyun 在“郑俊英聊天室”事件中被指接收非法拍摄视频，他承认并道歉，随后退出 CNBLUE；团体以三人继续。" }
    ],
    exo: [
      { y: "2014—2015", type: "contract", title: "Kris、Luhan、Tao 相继离队", text: "三名中国成员先后以健康、资源分配与合约问题为由解约或离队，EXO 从 12 人转为以韩国成员为主。相关诉讼与和解持续多年。" },
      { y: "2020", type: "dispute", title: "Chen 突然宣布结婚", text: "Chen 在 2020 年突然宣布与圈外女友结婚并即将成为父亲，引发部分粉丝抗议与“偶像私生活”争议；他没有退团，仍参与后续团体活动。" },
      { y: "2023", type: "contract", title: "CBX 与 SM 的合约争议", text: "Chen、Baekhyun、Xiumin 就专属合约与 SM 发生争议，成立 INB100 并展开对抗；2026 年 EXO 以六人回归时，三人未参与。" }
    ],
    bts: [
      { y: "2024", type: "legal", title: "Suga 酒后驾驶电动滑板车", text: "Suga 于 2024 年 8 月酒后驾驶电动滑板车被查，血液酒精浓度约 0.227%。他公开道歉，法院后以简易程序判处罚金 1500 万韩元。" }
    ],
    twice: [
      { y: "2019", type: "health", title: "Mina 因焦虑症暂停活动", text: "Mina 因舞台焦虑与健康问题暂停活动，TWICE 一度以八人活动；她后于 2020 年逐步回归。" },
      { y: "2023", type: "dispute", title: "Chaeyoung 纳粹符号 T 恤争议", text: "Chaeyoung 在机场穿着带有纳粹万字符图案的 T 恤，引发国际舆论批评；她公开道歉，称自己未意识到符号含义。" }
    ],
    blackpink: [
      { y: "2023", type: "dispute", title: "Lisa 的 Crazy Horse 演出争议", text: "Lisa 在巴黎疯马秀登台表演，引发“是否物化女性/是否符合 K-pop 形象”的争论。演出本身合法，争议主要在形象与粉丝期待。" },
      { y: "2024", type: "dispute", title: "Jennie 室内吸烟争议", text: "Jennie 在室内化妆间吸烟的视频曝光，引发违反室内禁烟规定的批评；她公开道歉并解释当时情况；争议主要围绕室内吸烟与工作人员待遇。" }
    ],
    redvelvet: [
      { y: "2020", type: "allegation", title: "Irene 的“耍大牌”争议", text: "一名造型师公开指控 Irene 在合作中态度恶劣、言语施压；Irene 与 SM 随后道歉，双方见面沟通。事件没有进入司法程序，但重创其“温柔门面”形象。" }
    ],
    got7: [
      { y: "2021", type: "contract", title: "全员离开 JYP", text: "2021 年合约到期后七名成员全部离开 JYP，但团体没有解散；他们以完整体 EP、巡演继续。没有重大司法丑闻，核心变量是合约与成员个人发展。" }
    ],
    winner: [
      { y: "2016", type: "lineup", title: "Nam Tae-hyun 离队", text: "Nam Tae-hyun 因健康与个人原因退出 WINNER，团体转为四人；此后他以个人活动为主，离队本身以健康理由公布。" }
    ],
    ikon: [
      { y: "2019", type: "legal", title: "B.I 毒品案", text: "B.I 被查出 2016 年购买大麻与 LSD 并部分使用，2019 年退出 iKON。2021 年法院判处 3 年有期徒刑、缓刑 4 年，并责令 80 小时社区服务与 40 小时戒毒课程。" }
    ],
    mamamoo: [
      { y: "2021", type: "contract", title: "Wheein 离开 RBW", text: "Wheein 合约到期后离开 RBW，加入新公司，但仍保留 MAMAMOO 成员身份；没有重大公开丑闻，低潮主要是成员个人合约分散、团体活动减少。" }
    ],
    seventeen: [
      { y: "2023—2025", type: "health", title: "伤病与军白期", text: "S.Coups 2023 年十字韧带受伤，随后成员陆续入伍，SEVENTEEN 进入“团体 + 分队 + 个人”并行期；没有重大公开争议，主要挑战是完整体活动周期被拉长。" }
    ],
    nct: [
      { y: "2021—2023", type: "allegation", title: "Lucas 私生活争议", text: "Lucas 被多名前女友指控同时交往、冷暴力与欺骗；他承认过去行为并暂停活动，2023 年 5 月退出 NCT 与 WayV。" },
      { y: "2024—2025", type: "legal", title: "Taeil 性犯罪案", text: "Taeil 2024 年因性犯罪相关指控被调查并退出 NCT。2025 年 12 月，韩国最高法院终审维持 3 年 6 个月有期徒刑；案件涉及对醉酒女性的性侵，具体细节以法院公开信息为准。" }
    ],
    monstax: [
      { y: "2019—2020", type: "allegation", title: "Wonho 被控吸毒，后获澄清", text: "Wonho 2019 年被匿名指控吸食大麻并涉及债务问题，随后退出 MONSTA X。首尔警方调查五个月后未发现指控，2020 年 3 月以“无嫌疑”结案；他之后以 solo 活动。" },
      { y: "2019", type: "lineup", title: "Wonho 退队", text: "在争议发酵后，Wonho 与 Starship 解约并退出 MONSTA X；团体转为六人。后来被证清白的部分，也成为“舆论审判”争议的案例。" }
    ],
    gfriend: [
      { y: "2021", type: "low", title: "突然解散", text: "2021 年 5 月，SOURCE MUSIC 宣布 GFRIEND 合约到期不续约，团体突然解散，未举行完整体告别演出；粉丝对“无预警解散”强烈不满。2025 年六人以 10 周年重组。" }
    ],
    astro: [
      { y: "2023", type: "low", title: "Moonbin 离世", text: "2023 年 4 月，Moonbin 离世，ASTRO 暂停团体活动；这是团体最沉痛的低谷，也引发对偶像心理健康与高压行程的讨论。" },
      { y: "2023", type: "lineup", title: "Rocky 退队", text: "Rocky 于 2023 年合约到期后离开 Fantagio 与 ASTRO，团体转为四人。没有公开司法争议。" }
    ],
    straykids: [
      { y: "2019", type: "lineup", title: "Woojin 退队", text: "Woojin 于 2019 年 10 月因个人原因退出 Stray Kids，团体转为八人；官方未公开具体原因，之后也未再恢复团体活动。" },
      { y: "2021", type: "allegation", title: "Hyunjin 校园暴力指控", text: "匿名网友指控 Hyunjin 中学时期言语霸凌；JYP 调查后让他暂停活动，Hyunjin 当面道歉并公开反省，2021 年 6 月回归。" }
    ],
    txt: [
      { y: "2022", type: "low", title: "风格转型期的评价分化", text: "TXT 没有重大司法或道德争议；2022 年《Good Boy Gone Bad》从青春叙事转向暗黑摇滚，评价两极，是其成长过程中少见的“风格争议”。" }
    ],
    ateez: [
      { y: "—", type: "low", title: "无重大公开争议，结构性低潮是本土认知", text: "ATEEZ 没有重大公开丑闻；主要低潮是长期“全球巡演热度高于韩国本土大众认知”的结构性落差。" }
    ],
    enhypen: [
      { y: "—", type: "low", title: "无重大公开争议", text: "ENHYPEN 没有重大司法或道德争议；主要争议来自选秀节目《I-LAND》的赛制与剪辑讨论，属于节目层面，而非成员个人丑闻。" }
    ],
    aespa: [
      { y: "—", type: "low", title: "无重大公开争议", text: "aespa 没有重大司法或道德争议；低潮主要是早期“虚拟概念”不被理解、以及 2021 年前后作品与舞台经验的成长阵痛。" }
    ],
    itzy: [
      { y: "2023—2024", type: "health", title: "Lia 因焦虑症暂停活动", text: "Lia 于 2023 年因焦虑症暂停活动，ITZY 一度以四人活动；她在 2024 年恢复。没有重大公开丑闻，主要是健康与团体完整体问题。" }
    ],
    treasure: [
      { y: "2022", type: "lineup", title: "Mashiho、Yedam 离队", text: "Mashiho 与 Bang Ye-dam 于 2022 年离开 YG 与 TREASURE，团体转为十人；Yedam 转向 solo，Mashiho 暂停活动。没有重大司法争议。" }
    ],
    gidle: [
      { y: "2021", type: "allegation", title: "Soojin 校园暴力指控与退队", text: "Soojin 被前同学指控校园霸凌；她与 Cube 否认。2021 年 8 月她退出 (G)I-DLE，2022 年 Cube 与她解约。警方认定举报者不构成诽谤，Soojin 方则称校暴委曾判定其无嫌疑，事件至今是罗生门。" }
    ],
    ive: [
      { y: "—", type: "low", title: "无重大公开争议", text: "IVE 没有重大司法或道德争议；主要低潮是 2024 年《IVE SWITCH》转型期的音源表现波动，以及高曝光下的舞台实力讨论。" }
    ],
    lesserafim: [
      { y: "2022", type: "allegation", title: "Kim Garam 校园暴力争议", text: "出道前，Kim Garam 被指中学时期参与校园暴力；SOURCE MUSIC 否认并一度让她暂停活动，2022 年 7 月宣布解约、退出团体。事件未形成明确司法结论。" },
      { y: "2024", type: "dispute", title: "Coachella 现场唱功争议", text: "LE SSERAFIM 在 Coachella 的现场演唱受到大规模批评，被认为音准与稳定性不足；事后成员在节目中回应并道歉，成为“偶像现场能力”讨论的代表案例。" }
    ],
    newjeans: [
      { y: "2023", type: "dispute", title: "《Cookie》歌词与“幼态化”争议", text: "《Cookie》的英文歌词被部分听众认为带有性暗示，与成员年龄和“Y2K 少女”形象冲突；所属方未因此下架，但争议持续存在。" },
      { y: "2024—2026", type: "legal", title: "ADOR / HYBE 冲突与合约诉讼", text: "2024 年 HYBE 与闵熙珍的矛盾公开化，NewJeans 成员公开支持闵熙珍并宣布解除合约；法院 2025 年判定合约有效。2026 年 12 月，ADOR 宣布组合以 Haerin、Hyein 两人体制活动，Danielle 合约终止。" }
    ],
    kep1er: [
      { y: "2024", type: "lineup", title: "Mashiro、Yeseo 离队", text: "2024 年 5 月，WakeOne 宣布七名成员续约，Mashiro 与 Yeseo 约满离队；Kep1er 转为七人，成为少数延长活动的 Mnet 企划团。" },
      { y: "2026", type: "health", title: "Youngeun 因健康原因离队", text: "Seo Youngeun 自 2025 年 7 月因健康原因暂停活动，2026 年 3 月正式结束团体活动；Kep1er 以六人体制继续，并在 3 月发行《CRACK CODE》。" }
    ],
    stayc: [
      { y: "—", type: "low", title: "无重大公开争议", text: "STAYC 没有重大司法或道德争议；低潮主要是 2023—2024 年音源成绩波动，以及“TEEN FRESH”概念进入第五代竞争后的辨识度挑战。" }
    ],
    zerobaseone: [
      { y: "2026", type: "lineup", title: "四名成员约满离队", text: "2026 年 3 月，Zhang Hao、Ricky、Kim Gyuvin、Han Yujin 四名乐华成员合约到期离开，ZEROBASEONE 转为五人体制；这是企划团“成员原公司归属”问题的集中体现。" }
    ],
    riize: [
      { y: "2023—2024", type: "allegation", title: "Seunghan 私生活争议与退队", text: "Seunghan 出道前及出道初期的私生活照片与通话内容被曝光，引发粉丝抗议；2023 年 11 月暂停活动，2024 年 10 月 SM 宣布他永久退出 RIIZE。" }
    ],
    boynextdoor: [
      { y: "—", type: "low", title: "无重大公开争议", text: "BOYNEXTDOOR 没有重大司法或道德争议；低潮主要是出道初期“邻家感”路线被部分听众认为缺少冲击力，以及第五代男团竞争激烈。" }
    ],
    tws: [
      { y: "—", type: "low", title: "无重大公开争议", text: "TWS 没有重大司法或道德争议；主要争议是“校园清风”风格被部分听众认为过于安全、缺少差异化。" }
    ],
    babymonster: [
      { y: "2023—2024", type: "health", title: "Ahyeon 出道期缺席", text: "Ahyeon 因健康原因未参与出道初期活动，BABYMONSTER 先以六人活动；2024 年她回归，团体以七人完整体发行《SHEESH》。" }
    ],
    illit: [
      { y: "2024", type: "dispute", title: "被卷入 HYBE 内部厂牌冲突", text: "2024 年 HYBE/ADOR 冲突中，前 ADOR CEO 闵熙珍公开指控 ILLIT 抄袭 NewJeans，ILLIT 与 BELIFT 否认；法院在 2025—2026 年多次未认定抄袭，2026 年警方以诽谤等嫌疑将闵熙珍移送检方。ILLIT 未被确认有过错。" }
    ],
    kissoflife: [
      { y: "—", type: "low", title: "无重大公开争议", text: "KISS OF LIFE 没有重大司法或道德争议；主要低潮是小型公司资源有限、初期音源成绩慢热，以及“实力派”标签需要更长期的作品验证。" }
    ],
    nctwish: [
      { y: "—", type: "low", title: "无重大公开争议", text: "NCT WISH 没有重大司法或道德争议；主要挑战是日本市场优先的定位与“NCT 品牌”继承压力，尚未出现重大负面事件。" }
    ],
    xikers: [
      { y: "—", type: "low", title: "无重大公开争议", text: "xikers 没有重大司法或道德争议；低潮主要是作为 KQ 第二组男团，长期被拿来与 ATEEZ 比较，需要建立独立认知。" }
    ],
    hearts2hearts: [
      { y: "—", type: "low", title: "无重大公开争议", text: "Hearts2Hearts 没有重大司法或道德争议；作为 2025 年出道的新团，主要挑战是 SM 女团内部竞争与“出道即高期待”的压力。" }
    ],
    izna: [
      { y: "2025", type: "health", title: "Yoon Jiyoon 因健康原因退出", text: "Yoon Jiyoon 自 2025 年因健康原因暂停活动，2025 年 8 月正式退出 izna；团体转为六人，并在 2025 年发行《Not Just Pretty》。" }
    ],
    meovv: [
      { y: "—", type: "low", title: "无重大公开争议", text: "MEOVV 没有重大司法或道德争议；主要争议是“猫系高级时尚”路线被部分听众认为距离大众较远，以及 THEBLACKLABEL 女团的高期待。" }
    ],
    katseye: [
      { y: "—", type: "low", title: "无重大公开争议", text: "KATSEYE 没有重大司法或道德争议；主要争议是全球选秀与“HYBE x Geffen”模式本身引发的“是否算 K-pop”讨论。" }
    ],
    cortis: [
      { y: "—", type: "low", title: "无重大公开争议", text: "CORTIS 没有重大司法或道德争议；作为 2025 年出道的新团，主要压力来自“BigHit 继 BTS、TXT 之后”的高期待与比较。" }
    ],
    kickflip: [
      { y: "2026", type: "health", title: "Amaru 因健康原因休养", text: "Amaru 于 2026 年因健康原因暂时休养，未参与部分专辑与宣传；KickFlip 以六人进行部分活动。没有重大司法或道德争议。" }
    ]
  }
};
