/**
 * 西安3D地图：宗教古迹、孔庙民俗与核心地标数据集
 * 坐标系：GCJ-02（高德坐标系）
 * 分类体系：双维度正交分类（归属种类 affiliation × 空间区位 zone）
 */

// 西安明城墙四至核心轮廓点（GCJ-02，用于高亮展示“明城墙内”边界）
window.XIAN_CITY_WALL_PATH = [
  [108.9206, 34.2772], // 西北角（广仁寺外城角）
  [108.9325, 34.2772], // 尚武门附近
  [108.9470, 34.2773], // 安远门（北门）
  [108.9628, 34.2772], // 尚德门/解放门（火车站南侧城墙）
  [108.9760, 34.2771], // 东北角
  [108.9762, 34.2692], // 朝阳门
  [108.9761, 34.2610], // 长乐门（东门）
  [108.9760, 34.2504], // 东南角
  [108.9625, 34.2503], // 建国门/和平门
  [108.9470, 34.2503], // 永宁门（南门）
  [108.9324, 34.2504], // 朱雀门/勿幕门
  [108.9204, 34.2505], // 西南角（含光门西）
  [108.9203, 34.2610], // 安定门（西门）
  [108.9204, 34.2702], // 玉祥门
  [108.9206, 34.2772]  // 闭合西北角
];

// 主维度：归属种类元数据（决定筛选标签、地图标记配色与图例）
window.XIAN_AFFILIATIONS = [
  {
    id: "buddhist",
    label: "佛教寺院",
    shortLabel: "佛教",
    color: "#e5b963",
    isReligiousOrShrine: true
  },
  {
    id: "taoist",
    label: "道教宫观",
    shortLabel: "道教",
    color: "#3fb994",
    isReligiousOrShrine: true
  },
  {
    id: "folk_confucian",
    label: "民俗与孔庙",
    shortLabel: "民俗孔庙",
    color: "#ef5b6c",
    isReligiousOrShrine: true
  },
  {
    id: "islamic",
    label: "清真寺",
    shortLabel: "清真寺",
    color: "#2fb4c8",
    isReligiousOrShrine: true
  },
  {
    id: "christian",
    label: "历史教堂",
    shortLabel: "教堂",
    color: "#9d84f7",
    isReligiousOrShrine: true
  },
  {
    id: "landmark",
    label: "历史地标",
    shortLabel: "地标",
    color: "#5ca8f5",
    isReligiousOrShrine: false
  }
];

// 副维度：空间区位元数据
window.XIAN_ZONES = [
  { id: "in_wall", label: "明城墙内" },
  { id: "wall_ring", label: "环城四关" },
  { id: "south_tang", label: "城南唐城" }
];

window.XIAN_SPOTS = [
  // ================= 佛教寺院（汉传 + 藏传） =================
  {
    id: "guangren-temple",
    name: "广仁寺",
    searchKeyword: "西安广仁寺",
    vrUrl: "guangren-temple-vr/dist/index.html?from=xian-map",
    vrLabel: "广仁寺 3D 漫游",
    affiliation: "buddhist",
    zone: "in_wall",
    sect: "藏传佛教 · 格鲁派（黄教）",
    era: "清康熙四十四年（1705年）",
    inWall: true,
    lnglat: [108.92587, 34.27455],
    address: "莲湖区西北一路152号（明城墙西北角内）",
    duration: "1 - 1.5 小时",
    ticket: "免费开放（需领香或扫码预约）",
    summary: "陕西唯一藏传佛教格鲁派寺院，康熙皇帝敕建，中国唯一绿度母主道场。",
    highlights: [
      "红墙金顶与明城墙西北角同框，极具庄严美感",
      "供奉明代鎏金绿度母像与清代“万年灯”",
      "藏式转经长廊与康熙御制《广仁寺碑》"
    ],
    story: "清康熙四十二年，康熙西巡陕西时，为团结蒙藏诸部、祈愿边陲安宁，特赐银在西安城内西北角敕建广仁寺，并亲书寺额与碑文。寺内古树繁花，香火绵延三百年。"
  },
  {
    id: "wolong-temple",
    name: "卧龙寺",
    searchKeyword: "西安卧龙寺",
    vrUrl: "wolong-temple-vr/dist/index.html?from=xian-map",
    vrLabel: "卧龙寺 3D 漫游",
    affiliation: "buddhist",
    zone: "in_wall",
    sect: "汉传佛教 · 禅宗十方丛林",
    era: "东汉始建 · 隋名福应禅院 · 宋赐卧龙寺",
    inWall: true,
    lnglat: [108.95335, 34.25352],
    address: "碑林区柏树林街东侧开通西巷66号（紧邻碑林博物馆）",
    duration: "1 小时",
    ticket: "免费开放",
    summary: "城内最清幽的千年禅宗古刹（西北第一禅林），紧邻西安碑林与文昌门，闹中取静。",
    highlights: [
      "宋太宗敕赐“卧龙寺”额，西院拥有陕西最大440㎡禅堂",
      "院内古银杏与古柏参天，珍藏唐吴道子画观音像碑、明佛足迹碑与唐代双经幢",
      "殿内留存水火二将、关帝护伽蓝、二十四诸天及罕见韦驮坐像（支持1900清末盛景复原）"
    ],
    story: "卧龙寺始建于东汉灵帝时期，唐代因吴道子画观音碑俗称“观音寺”，宋太宗因高僧惟果常卧修禅敕赐“卧龙寺”。1900年慈禧与光绪驻跸西安时曾赐银重修并御题匾额。"
  },
  {
    id: "xiwutai-temple",
    name: "西五台云居寺",
    searchKeyword: "西五台云居寺",
    affiliation: "buddhist",
    zone: "in_wall",
    sect: "汉传佛教 · 尼众道场",
    era: "北周至唐宋 · 明代重修",
    inWall: true,
    lnglat: [108.92618, 34.26635],
    address: "莲湖区西五台街41号（洒金桥北侧城内）",
    duration: "0.5 - 1 小时",
    ticket: "免费开放",
    summary: "依托唐长安城宫墙台基而建的城内古刹，曾被称为“安西第一胜地”。",
    highlights: [
      "建于古土台之上，五座殿宇依台递进，俯瞰老街巷",
      "历史上唐太宗为其母祈福的古刹遗存",
      "紧邻洒金桥美食街，晨钟暮鼓与烟火早餐相伴"
    ],
    story: "西五台云居寺因依唐皇城西北角高台而建、共有五个高台殿阁而得名。它深藏于莲湖区老居民区巷弄之间，清幽庄严，是资深老西安才知道的城内宝藏古寺。"
  },
  {
    id: "baoqingsi-pagoda",
    name: "宝庆寺华塔",
    searchKeyword: "西安宝庆寺华塔",
    affiliation: "buddhist",
    zone: "in_wall",
    sect: "汉传佛教 · 隋唐古刹密檐砖塔",
    era: "隋仁寿初年建寺 · 唐代建塔 · 明代迁现址",
    inWall: true,
    lnglat: [108.94895, 34.25285],
    address: "碑林区南门内书院门街北侧",
    duration: "0.5 小时",
    ticket: "外观免费（国保文物院落）",
    summary: "隐于书院门闹市中的六角七层古塔，以五色砖砌筑并镶嵌珍贵北魏隋唐佛造像。",
    highlights: [
      "全国重点文物保护单位，高约23米六角七层楼阁密檐式砖塔",
      "塔身嵌有北魏、隋、唐时期珍贵石刻佛造像（含七宝台遗珍）",
      "明代关中大儒冯从吾曾在此讲学，与书院门文脉相连"
    ],
    story: "宝庆寺始建于隋文帝仁寿年间，唐文宗时以五色砖造塔，色泽绚丽称“华塔”。五代寺毁唯塔独存，明景泰二年迁建至书院门现址，是明城墙内极珍贵的佛教古塔遗存。"
  },
  {
    id: "wangji-temple",
    name: "罔极寺",
    searchKeyword: "西安罔极寺",
    affiliation: "buddhist",
    zone: "wall_ring",
    sect: "汉传佛教 · 唐代皇家寺院（现尼众道场）",
    era: "唐神龙元年（705年）",
    inWall: false,
    lnglat: [108.98105, 34.25982],
    address: "碑林区炮房街49号（东门外东关，紧邻兴庆宫）",
    duration: "0.5 - 1 小时",
    ticket: "免费开放",
    summary: "唐太平公主为其母武则天祈福而建的皇家大寺，取《诗经》“罔极之恩”为名。",
    highlights: [
      "少见的唐代“大明宫外皇家孝道名刹”历史渊源",
      "寺内环境极为幽静，古木参天，少有游客喧哗",
      "与八仙庵、兴庆宫公园步行可达，可串联成东关古刹线"
    ],
    story: "唐中宗神龙元年，太平公主在长安城大宁坊建寺为母后武则天祈福，取《诗经》“欲报之德，昊天罔极”之意赐名罔极寺。历经千年风雨，至今依然钟磬清越。"
  },
  {
    id: "daci-en-temple",
    name: "大慈恩寺（大雁塔）",
    searchKeyword: "大慈恩寺",
    affiliation: "buddhist",
    zone: "south_tang",
    sect: "汉传佛教 · 法相宗（唯识宗）祖庭",
    era: "唐贞观二十二年（648年）",
    inWall: false,
    lnglat: [108.96426, 34.21944],
    address: "雁塔区慈恩路1号",
    duration: "2 - 3 小时",
    ticket: "景区 40 元（登大雁塔另计）",
    summary: "唐高宗李治为追念母后文德皇后所建，玄奘大师亲自主持寺务并督造大雁塔。",
    highlights: [
      "登七层方形楼阁式砖塔大雁塔，俯瞰盛唐中轴",
      "玄奘三藏院内珍藏玄奘顶骨舍利与西行取经壁画",
      "大雁塔北广场亚洲大型音乐喷泉与大唐不夜城夜景"
    ],
    story: "公元648年太子李治敕建大慈恩寺，玄奘大师在此翻译经卷一千三百余卷，并亲自设计督建大雁塔用以珍藏从天竺带回的经书与佛像，是盛唐长安佛教的最高殿堂。"
  },
  {
    id: "daxingshan-temple",
    name: "大兴善寺",
    searchKeyword: "西安大兴善寺",
    affiliation: "buddhist",
    zone: "south_tang",
    sect: "汉传佛教 · 密宗（唐密）祖庭",
    era: "西晋武帝时期（约266年）",
    inWall: false,
    lnglat: [108.94385, 34.22568],
    address: "雁塔区兴善寺西街55号（小寨商圈旁）",
    duration: "1 - 1.5 小时",
    ticket: "免费开放",
    summary: "西安现存历史最悠久的古刹之一（1700余年），隋唐皇家寺院及汉传密宗发源地。",
    highlights: [
      "隋开皇年间规模宏大，与大慈恩寺、荐福寺齐名",
      "唐玄宗时期开元三大士在此译出大量密宗经典",
      "闹市小寨旁的一方清净古刹，参天古木与转经筒极具灵气"
    ],
    story: "始建于晋武帝泰始年间，隋文帝扩建长安城时改名“大兴善寺”，意为“大兴善法”。唐开元年间，印度高僧善无畏、金刚智、不空先后驻锡译经，使这里成为中国密宗祖庭。"
  },
  {
    id: "jianfu-temple",
    name: "荐福寺（小雁塔）",
    searchKeyword: "小雁塔荐福寺",
    affiliation: "buddhist",
    zone: "south_tang",
    sect: "汉传佛教 · 净土/译经道场（关中八景）",
    era: "唐文明元年（684年）",
    inWall: false,
    lnglat: [108.94228, 34.24002],
    address: "碑林区友谊西路76号（西安博物院内）",
    duration: "2 小时",
    ticket: "免费预约（需提前预约西安博物院）",
    summary: "唐代三大译经场之一，义净大师归国译经之地，清代关中八景“雁塔晨钟”所在。",
    highlights: [
      "密檐式唐代砖塔小雁塔，历经七十余次地震“三裂三合”奇迹",
      "金代万斤大铁钟，晨钟声闻十里",
      "院内与西安博物院一体，可赏唐长安城沙盘与馆藏珍宝"
    ],
    story: "唐高宗去世百日后皇室建献福寺为其祈福，武则天改称荐福寺。唐景龙年间建十五级小雁塔，著名高僧义净曾在此译经五十六部，其清雅园林堪比江南。"
  },
  {
    id: "qinglong-temple",
    name: "青龙寺",
    searchKeyword: "西安青龙寺",
    affiliation: "buddhist",
    zone: "south_tang",
    sect: "汉传佛教 · 唐密祖庭（日本真言宗祖庭）",
    era: "隋开皇二年（582年）",
    inWall: false,
    lnglat: [108.99125, 34.23142],
    address: "雁塔区西影路与雁翔路十字北侧",
    duration: "1.5 - 2 小时",
    ticket: "免费预约",
    summary: "唐代密宗宗师惠果驻锡之地，日本空海大师入唐求法受法于此，春樱闻名全国。",
    highlights: [
      "惠果阿阇梨与空海大师师徒传法的历史圣地",
      "唐风仿古殿宇与乐游原遗址登高远眺",
      "每年3-4月千株樱花盛开，被誉为“长安最美樱花古刹”"
    ],
    story: "青龙寺位于唐长安城乐游原之上，唐代时是长安三大密宗道场之一。公元804年日本僧人空海入唐，在此拜惠果为师受灌顶密法，归国开创真言宗，使青龙寺成为中日文化交流的丰碑。"
  },

  // ================= 道教宫观 =================
  {
    id: "xiangzi-temple",
    name: "湘子庙",
    searchKeyword: "西安湘子庙",
    affiliation: "taoist",
    zone: "in_wall",
    sect: "道教全真派宫观",
    era: "宋代始建 · 明清重修",
    inWall: true,
    lnglat: [108.94372, 34.25322],
    address: "碑林区湘子庙街18号（城内南门里西侧）",
    duration: "0.5 - 1 小时",
    ticket: "免费开放",
    summary: "相传八仙之一韩湘子故居，城内烟火巷陌中难得的小巧道教古观。",
    highlights: [
      "供奉韩湘子祖师，门前老槐树与古青砖牌楼",
      "山门、灵官殿、湘子殿布局精巧紧凑",
      "周边湘子庙街保留青石巷弄与文艺茶社"
    ],
    story: "相传唐代大文学家韩愈之侄韩湘子曾在此修道成仙，后人遂建祠奉祀。它是西安城墙内现存规模精巧、却极具文化亲和力的道教宫观，与南门里市井生活融为一体。"
  },
  {
    id: "dongyue-temple",
    name: "西安东岳庙",
    searchKeyword: "西安东岳庙",
    affiliation: "taoist",
    zone: "in_wall",
    sect: "道教正一派（现西安市民俗博物馆）",
    era: "北宋政和六年（1116年）",
    inWall: true,
    lnglat: [108.97225, 34.26232],
    address: "新城区长乐门（东门）内昌仁里3号",
    duration: "1 小时",
    ticket: "免费预约（以博物馆开放公告为准）",
    summary: "城内祭祀东岳泰山大帝的总祠，大殿内藏陕西现存单体面积最大的清代道教壁画。",
    highlights: [
      "紧邻明城墙东门内侧，保留完整明清木构古殿群",
      "大殿内清康熙年间巨幅《东岳七十六司》道教壁画堪称孤品",
      "清代曾圈入满城，现辟为西安市民俗博物馆"
    ],
    story: "西安东岳庙始建于北宋政和六年，历史上是关中地区祭祀东岳大帝的中心宫观。明清屡次修葺，民国时道士曾在庙中兴办私塾学堂，是东城墙内极珍贵的道教建筑与壁画宝库。"
  },
  {
    id: "baxian-palace",
    name: "万寿八仙宫（八仙庵）",
    searchKeyword: "西安万寿八仙宫",
    affiliation: "taoist",
    zone: "wall_ring",
    sect: "道教全真派（西北最大十方丛林）",
    era: "宋代始建 · 清代扩建",
    inWall: false,
    lnglat: [108.98358, 34.26602],
    address: "新城区北火巷12号（东门外东关长乐坊）",
    duration: "1 - 1.5 小时",
    ticket: "约 3 元（香花券）",
    summary: "东门外长乐坊的西安最大道教宫观，相传八仙曾于此显化，香火常年鼎盛。",
    highlights: [
      "现存长安规模最宏大的道教建筑群，重重殿宇巍峨",
      "光绪二十六年慈禧、光绪西逃曾驻跸于此，赐名“万寿八仙宫”",
      "周边古玩字画与香烛摊市充满老城风情"
    ],
    story: "八仙宫地处唐长安城兴庆宫遗址北缘、明城墙东关，相传唐代吕洞宾等八仙在此聚饮显圣。每逢初一、十五及庙会期间，市民祈福络绎不绝，是体验关中道教信仰的首选。"
  },

  // ================= 民俗与孔庙（官祀 / 儒家礼制 / 城隍） =================
  {
    id: "chenghuang-temple",
    name: "西安都城隍庙",
    searchKeyword: "西安都城隍庙",
    affiliation: "folk_confucian",
    zone: "in_wall",
    sect: "官祀城隍 · 民俗祠庙（道教住持）",
    era: "明洪武二十年（1387年）",
    inWall: true,
    lnglat: [108.93836, 34.26032],
    address: "莲湖区西大街129号（城内西大街中段）",
    duration: "1 小时",
    ticket: "免费开放",
    summary: "始建于明初的天下三大都城隍庙之一，曾统辖西北数省城隍，老西安民俗信仰中心。",
    highlights: [
      "精美的清代悬山顶木牌楼与古戏楼",
      "“你来了么”巨型算盘等传统劝善民俗文化",
      "庙宇虽隐于西大街商铺之中，进门别有洞天"
    ],
    story: "明洪武二十年创建，原址在东门内九曜街，明宣德七年迁至西大街现址。历史上它是全国仅有的三座“都城隍庙”之一，是旧时长安城内最热闹的祈福与民俗集市中心。"
  },
  {
    id: "beilin-museum",
    name: "西安文庙（孔庙 · 碑林博物馆）",
    searchKeyword: "西安碑林博物馆",
    affiliation: "folk_confucian",
    zone: "in_wall",
    sect: "儒家礼制孔庙 · 国宝碑林三位一体",
    era: "唐贞观初年肇始 · 北宋崇宁二年迁建现址",
    inWall: true,
    lnglat: [108.95248, 34.25396],
    address: "碑林区三学街15号（城内南门东侧）",
    duration: "2 小时",
    ticket: "约 65 元",
    summary: "明清西安府文庙（孔庙）与府学、碑林三位一体的文化圣殿，藏历代名碑四千余件。",
    highlights: [
      "完整保留明万历“太和元气坊”、泮池、泮桥、棂星门等孔庙中轴礼制古建",
      "珍藏《开成石经》《大秦景教流行中国碑》《昭陵六骏》与颜柳欧怀书法圣碑",
      "紧邻卧龙寺与书院门文房街，儒释古迹一步相连"
    ],
    story: "西安孔庙渊源于唐代国子监孔子庙堂，北宋迁建至府城东南隅后形成“庙学合一”的文庙格局，名臣吕大忠同时移入唐《石台孝经》与《开成石经》，成就享誉世界的“碑林”。"
  },

  // ================= 伊斯兰清真寺 =================
  {
    id: "great-mosque",
    name: "化觉巷清真大寺",
    searchKeyword: "西安化觉巷清真大寺",
    affiliation: "islamic",
    zone: "in_wall",
    sect: "伊斯兰教 · 中国古典宫殿式清真寺",
    era: "唐天宝元年（742年）始建 · 明清重修",
    inWall: true,
    lnglat: [108.94035, 34.26242],
    address: "莲湖区化觉巷30号（鼓楼西北侧城内）",
    duration: "1 - 1.5 小时",
    ticket: "约 25 元",
    summary: "全国重点文物保护单位，把中国传统四合院宫殿美学与伊斯兰礼拜文化完美融合。",
    highlights: [
      "四进（或五进）古典四合院布局，省心楼（三层八角攒尖）与凤凰亭（一真亭）精妙绝伦",
      "孔雀蓝琉璃歇山礼拜大殿、明清砖雕阿文木刻极尽工巧，古碑刻记录丝路交融史",
      "喧嚣回民街旁的世外清凉净地"
    ],
    story: "始建于盛唐时期，现存主要建筑为明洪武、永乐及清代修建。作为丝绸之路东起点的重要见证，它是中国现存最宏大、保存最完好的中国传统建筑风格清真寺之一。"
  },
  {
    id: "daxuexixiang-mosque",
    name: "大学习巷清真寺",
    searchKeyword: "大学习巷清真寺",
    affiliation: "islamic",
    zone: "in_wall",
    sect: "伊斯兰教 · 丝路古清真寺（郑和重修）",
    era: "唐神龙元年（705年）",
    inWall: true,
    lnglat: [108.93625, 34.26205],
    address: "莲湖区西大街大学习巷北侧（城内西大街）",
    duration: "0.5 - 1 小时",
    ticket: "免费开放（请尊重礼拜秩序）",
    summary: "西安最古老的清真寺之一，与化觉巷清真大寺东西遥望，明代航海家郑和曾主持重修。",
    highlights: [
      "寺内存有明代郑和第四次下西洋归来奉旨重修的珍贵碑刻",
      "典型中国传统庭院式木构布局，拥有三间牌坊、省心阁与礼拜大殿",
      "与化觉巷清真大寺并称“东西大寺”，静谧古朴少商业喧嚣"
    ],
    story: "据寺内碑记，该寺创建于唐中宗神龙元年，初名“清教寺”，明洪武年间敕赐“清真寺”。明永乐年间郑和亲自主持重修并立碑记事，是丝路文化交流的重要实物地标。"
  },

  // ================= 历史教堂 =================
  {
    id: "wuxingjie-cathedral",
    name: "五星街天主堂（西安南堂）",
    searchKeyword: "五星街天主教堂",
    affiliation: "christian",
    zone: "in_wall",
    sect: "天主教 · 圣方济各主教座堂",
    era: "清康熙五十五年（1716年）",
    inWall: true,
    lnglat: [108.93608, 34.25465],
    address: "莲湖区五星街17号（城内甜水井附近）",
    duration: "0.5 - 1 小时",
    ticket: "免费参观（弥撒时间请保持肃静）",
    summary: "陕西历史最悠久的天主教堂，将巴洛克/罗马式教堂与关中青砖灰瓦中式砖雕融为一体。",
    highlights: [
      "清康熙年间由方济各会士创建，现为天主教西安总教区主教座堂",
      "罕见的中西合璧建筑：西式穹顶拱廊搭配中国传统青砖、红柱与牡丹蝙蝠砖雕",
      "见证清末民初以来西安城内多元宗教并存的历史风貌"
    ],
    story: "五星街天主堂始建于1716年，1884年大规模扩建，1930年起成为西安教区主教府所在。它坐落于明城墙西南隅老街巷中，与城内的佛寺、道观、清真寺共同构成长安多元信仰图景。"
  },

  // ================= 历史地标 =================
  {
    id: "bell-tower",
    name: "西安钟楼",
    searchKeyword: "西安钟楼",
    affiliation: "landmark",
    zone: "in_wall",
    sect: "明代城市中心地标",
    era: "明洪武十七年（1384年）",
    inWall: true,
    lnglat: [108.94704, 34.25943],
    address: "碑林区东、西、南、北四条大街交汇处",
    duration: "1 小时",
    ticket: "30 元（钟鼓楼联票 50 元）",
    summary: "古城西安的地理与精神原点，中国现存体量最大、保存最完整的明代钟楼。",
    highlights: [
      "重檐三滴水木结构攒尖顶，夜晚金碧辉煌",
      "四条主干道在此交汇，定义明清西安城十字轴线",
      "登楼可俯瞰东西南北四大街车水马龙与城墙远景"
    ],
    story: "原建于西大街广济街口，明万历十年整体迁建至如今四街交汇中心。昔日清晨击钟报晓、暮时击鼓报时，“晨钟暮鼓”守护了长安城六百余年。"
  },
  {
    id: "drum-tower",
    name: "西安鼓楼 & 回民街",
    searchKeyword: "西安鼓楼",
    affiliation: "landmark",
    zone: "in_wall",
    sect: "明代报时楼阁 · 美食文化街区",
    era: "明洪武十三年（1380年）",
    inWall: true,
    lnglat: [108.94352, 34.26021],
    address: "莲湖区北院门街道西大街北侧",
    duration: "1.5 - 2 小时",
    ticket: "30 元（广场免费）",
    summary: "与钟楼遥相呼应的明代雄伟楼阁，北侧紧连享誉全国的北院门回民风情美食街。",
    highlights: [
      "中国现存最大的鼓楼，南北双面“文武盛地”“声闻于天”巨匾",
      "楼内陈列二十四节气鼓与编钟乐舞演出",
      "穿门洞即入北院门、西羊市、大皮院与化觉巷"
    ],
    story: "鼓楼建于明太祖洪武十三年，比钟楼还早四年。如今以鼓楼为起点向西北延伸的街巷，汇聚了泡馍、肉夹馍、甑糕、凉皮等地道长安烟火气。"
  },
  {
    id: "yongning-gate",
    name: "西安城墙 · 永宁门（南门）",
    searchKeyword: "西安城墙永宁门",
    affiliation: "landmark",
    zone: "in_wall",
    sect: "明代古城墙正南门",
    era: "隋唐皇城南面安上门改扩 · 明洪武年间定型",
    inWall: true,
    lnglat: [108.94698, 34.25034],
    address: "碑林区南大街南端",
    duration: "1.5 - 2.5 小时",
    ticket: "54 元",
    summary: "西安城墙最经典、气势最恢宏的正南门，保存完整瓮城、箭楼、月城与护城河。",
    highlights: [
      "可在城墙顶部骑行俯瞰城内红墙古刹与城外现代天际线",
      "仿唐入城仪式《梦长安》所在地",
      "往东即是宝庆寺华塔、文庙碑林与卧龙寺，往西紧邻湘子庙"
    ],
    story: "永宁门沿用自隋唐长安皇城南门之基址，明代包砖重修后形成长约13.74公里的完整城防体系，是如今中国现存规模最大、保存最完整的古代城垣。"
  },
  {
    id: "shaanxi-history-museum",
    name: "陕西历史博物馆",
    searchKeyword: "陕西历史博物馆",
    affiliation: "landmark",
    zone: "south_tang",
    sect: "国家级综合历史博物馆",
    era: "1991年建成开馆（仿唐建筑群）",
    inWall: false,
    lnglat: [108.95548, 34.22425],
    address: "雁塔区小寨东路91号",
    duration: "2.5 - 3 小时",
    ticket: "基本陈列免费（需提前实名抢票）",
    summary: "“古都明珠，华夏宝库”，十七万余件文物浓缩周秦汉唐千年辉煌。",
    highlights: [
      "镇馆之宝：镶金兽首玛瑙杯、鎏金舞马衔杯纹银壶、何家村窖藏",
      "唐墓壁画珍品馆（《客使图》《打马球图》）",
      "西邻大兴善寺、东接大慈恩寺"
    ],
    story: "建筑本身由梁思成弟子张锦秋院士设计，采“中央殿堂、四隅崇楼”唐风布局，馆藏从蓝田猿人到盛唐万国的珍稀文物，是读懂西安不可替代的一站。"
  },
  {
    id: "datang-everbright-city",
    name: "大唐不夜城",
    searchKeyword: "大唐不夜城",
    affiliation: "landmark",
    zone: "south_tang",
    sect: "盛唐文化夜景步行街区",
    era: "现代唐风文旅地标",
    inWall: false,
    lnglat: [108.96432, 34.21225],
    address: "雁塔区慈恩路46号（大雁塔南广场向南延伸）",
    duration: "2 小时",
    ticket: "免费开放",
    summary: "北起大雁塔南广场、南至唐城墙遗址，全长两千余米的盛唐夜游华灯长街。",
    highlights: [
      "《盛唐密盒》、不倒翁小姐姐、诗意灯廊与实景演出",
      "沿街唐代诗人雕塑群再现长安诗歌黄金时代",
      "夜游大慈恩寺后漫步于此，尽览“火树银花合”盛景"
    ],
    story: "以盛唐文化为魂、以雁塔中轴为骨，入夜后千盏华灯与唐风飞檐交相辉映，是现代西安最具活力的城市会客厅。"
  },
  {
    id: "daming-palace",
    name: "大明宫国家遗址公园（丹凤门）",
    searchKeyword: "大明宫国家遗址公园丹凤门",
    affiliation: "landmark",
    zone: "wall_ring",
    sect: "盛唐帝国政治中枢遗址",
    era: "唐贞观八年（634年）",
    inWall: false,
    lnglat: [108.96312, 34.28735],
    address: "新城区自强东路585号（北城墙外不远）",
    duration: "2 小时",
    ticket: "免费区域广（核心遗址区约 60 元）",
    summary: "唐长安城“三大内”中最宏伟的皇宫遗址，面积相当于北京故宫的4.5倍。",
    highlights: [
      "丹凤门遗址博物馆：盛唐帝国正门，“九天阊阖开宫殿”原型",
      "含元殿高台遗址：万国来朝的皇帝朝会大殿",
      "微缩盛唐大明宫景观模型，直观震撼盛唐皇宫尺度"
    ],
    story: "自唐高宗起，大唐十七位皇帝中有十余位在此听政二百余年，李白赋诗、王维早朝、白居易入直皆在此间，是大唐丝绸之路的最高决策中枢。"
  }
];

// 精选巡游线路（按归属种类与空间区位重塑）
window.XIAN_ROUTES = [
  {
    id: "inner-multi-faith",
    name: "城内多元信仰古迹线",
    color: "#ef5b6c",
    desc: "严格贯穿明城墙内，一次打卡藏传佛寺、汉传禅寺、清真古寺、天主教堂、城隍庙、孔庙与道观，领略长安城内千年多元文明共存。",
    spotIds: [
      "guangren-temple",
      "xiwutai-temple",
      "daxuexixiang-mosque",
      "chenghuang-temple",
      "great-mosque",
      "wuxingjie-cathedral",
      "xiangzi-temple",
      "baoqingsi-pagoda",
      "beilin-museum",
      "wolong-temple",
      "dongyue-temple"
    ]
  },
  {
    id: "buddhist-pilgrimage",
    name: "长安佛教祖庭朝圣线",
    color: "#e5b963",
    desc: "串联藏传格鲁派广仁寺与城内禅宗卧龙寺、东关罔极寺及城南四大盛唐皇家祖庭（小雁塔、大兴善寺、大雁塔、青龙寺）。",
    spotIds: [
      "guangren-temple",
      "wolong-temple",
      "wangji-temple",
      "jianfu-temple",
      "daxingshan-temple",
      "daci-en-temple",
      "qinglong-temple"
    ]
  },
  {
    id: "taoist-folk-route",
    name: "道教宫观与民俗孔庙线",
    color: "#3fb994",
    desc: "从西大街都城隍庙出发，经南门里湘子庙、西安文庙（孔庙碑林）、东门里东岳庙，出东关抵达西北最大道观万寿八仙宫。",
    spotIds: [
      "chenghuang-temple",
      "xiangzi-temple",
      "beilin-museum",
      "dongyue-temple",
      "baxian-palace"
    ]
  },
  {
    id: "axis-classics",
    name: "长安中轴古今地标线",
    color: "#5ca8f5",
    desc: "从盛唐大明宫丹凤门出发，穿过钟鼓楼与明城墙永宁门，直抵大雁塔与大唐不夜城，一脉贯通十三朝风云。",
    spotIds: [
      "daming-palace",
      "bell-tower",
      "drum-tower",
      "yongning-gate",
      "shaanxi-history-museum",
      "daci-en-temple",
      "datang-everbright-city"
    ]
  }
];
