/* 知名度等级（编辑索引）
   口径：以截至 2026 年的累计大众认知为主，兼顾全球影响力、产业地位、代表作品与粉丝规模；
   不是单一销量榜，也不评价音乐质量。成员不单独排名，成员页展示“所属团体等级”。 */
window.KPOP.tiers = {
  meta: {
    title: "知名度等级",
    note: "这是编辑索引，不是权威榜单：以累计大众认知为主，兼顾全球影响、产业位置、代表作品与粉丝规模，不按单一销量排序，也不评价音乐质量。成员个人不单独排名；成员页展示所属团体的等级。",
    order: ["S", "A", "B", "C"],
    levels: {
      S: {
        label: "S 级",
        name: "世代符号 / 全球级",
        color: "#ffd35c",
        desc: "跨代际、跨市场的大众认知；作品、巡演、品牌与粉丝规模处于顶层，或对整个产业产生过范式级影响。"
      },
      A: {
        label: "A 级",
        name: "一线顶流 / 国民级",
        color: "#d7ff3f",
        desc: "在本土或全球拥有稳定一线地位；拥有代表一个时期的热门作品与高辨识度。"
      },
      B: {
        label: "B 级",
        name: "稳定知名 / 强圈层",
        color: "#8aa7ff",
        desc: "在特定市场、特定代际或核心粉丝圈层中有稳定认知；可能拥有爆款，但跨市场大众认知弱于 A 级。"
      },
      C: {
        label: "C 级",
        name: "新锐 / 特定市场",
        color: "#b7b3a8",
        desc: "出道时间较短，或主要面向特定市场；知名度仍在上升，尚未形成跨市场大众认知。"
      }
    }
  },
  group: {
    /* S — 世代符号 / 全球级 */
    hot: "S",
    snsd: "S",
    tvxq: "S",
    suju: "S",
    bigbang: "S",
    exo: "S",
    bts: "S",
    twice: "S",
    blackpink: "S",
    seventeen: "S",
    nct: "S",
    straykids: "S",
    ive: "S",
    aespa: "S",
    newjeans: "S",

    /* A — 一线顶流 / 国民级 */
    ses: "A",
    sechskies: "A",
    god: "A",
    shinhwa: "A",
    finkl: "A",
    shinee: "A",
    "2ne1": "A",
    wondergirls: "A",
    kara: "A",
    "2pm": "A",
    redvelvet: "A",
    got7: "A",
    winner: "A",
    ikon: "A",
    mamamoo: "A",
    gfriend: "A",
    monstax: "A",
    highlight: "A",
    txt: "A",
    enhypen: "A",
    ateez: "A",
    gidle: "A",
    lesserafim: "A",
    itzy: "A",
    treasure: "A",
    zerobaseone: "A",
    riize: "A",
    babymonster: "A",
    illit: "A",

    /* B — 稳定知名 / 强圈层 */
    jinusean: "B",
    "1tym": "B",
    babyvox: "B",
    fx: "B",
    missa: "B",
    ss501: "B",
    "4minute": "B",
    sistar: "B",
    cnblue: "B",
    astro: "B",
    kep1er: "B",
    stayc: "B",
    boynextdoor: "B",
    tws: "B",
    kissoflife: "B",
    katseye: "B",
    xikers: "B",

    /* C — 新锐 / 特定市场 */
    nctwish: "C",
    hearts2hearts: "C",
    izna: "C",
    meovv: "C",
    cortis: "C",
    kickflip: "C"
  }
};
