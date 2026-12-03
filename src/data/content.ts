/**
 * 整站文案、作品和数据都在这个文件里改。
 * 保存后刷新页面即可。部署见 README。
 *
 * 加一部真实成片：只在下面的 `films` 数组加一项。
 * id 用英文且不要重复；series 填 `series` 里已有的 id；date 用 YYYY-MM-DD。
 * mp4 和封面放进 public/media/，src / poster 写成 "media/文件名"（不要加开头的斜杠）。
 * 首页「最近の作品」每个系列只留最新的一支，再取其中最新的三个系列。
 * 同一系列里更新的成片会换掉首页上较旧的那一支；旧片仍在全部作品页。
 *
 * 加一个系列：在 `series` 数组加一项。id 用英文短名，nameZh / nameJa 是栏目名，blurb 是一行说明。
 * 全部作品页会按这个数组分组，并多出一个筛选。
 *
 * 作品字段：
 * - id            英文短 id，用于分享链接 ?work=id，不要重复
 * - title         标题
 * - category      项目分类，会自动出现在筛选里
 * - type          "image" 或 "video"
 * - src           图片大图 / 本地影片 / YouTube 链接
 * - thumbnail     卡片封面。本地文件写 public/ 里的相对路径，例如 media/cover.jpg
 * - description   简介
 * - date          YYYY-MM-DD
 * - frame         portrait 竖图 / landscape 横图 / square 方图
 * - metrics       可选。不写就不显示
 * - featured      可选。true 的视频会在作品区顶部内嵌播放（只放一个）
 * - example       可选。false 表示真实成片，卡片不再标「示例」
 * - titleJa       可选。日文标题，灯箱里跟在中文标题后面
 * - duration      可选。片长，例如 "0:29"
 * - ratio         可选。CSS 宽高比，例如 "1080 / 1920"，避免裁掉画面里的字
 * - span          可选。作品墙跨列，不写就按默认节奏
 *
 * 首页「最近の作品」用下面的 reel。成片同时写进 works，作品墙里也能筛到。
 *
 * 本地影片：把 mp4 放进 public/media/，src 写成 "media/你的文件.mp4"
 * YouTube：src 贴观看链接即可，例如 https://www.youtube.com/watch?v=xxxxxxxx
 */

export type WorkMetrics = {
  /** 展示文案，例如 "186万" */
  views?: string;
  likes?: string;
  /** 例如 "6.8%" */
  engagementRate?: string;
  /** 例如 "Instagram"、"YouTube"、"小红书" */
  platform?: string;
};

export type WorkItem = {
  id: string;
  title: string;
  category: string;
  type: "image" | "video";
  src: string;
  thumbnail: string;
  description: string;
  date: string;
  frame: "portrait" | "landscape" | "square";
  metrics?: WorkMetrics;
  featured?: boolean;
  example?: boolean;
  titleJa?: string;
  duration?: string;
  ratio?: string;
  span?: number;
};

export type ReelFilm = {
  id: string;
  issue: string;
  titleJa: string;
  titleZh: string;
  category: string;
  duration: string;
  src: string;
  poster: string;
  ratio: string;
};

export type Highlight = {
  label: string;
  value: number;
  decimals: number;
  unit: string;
  hint: string;
};

const photo = (id: string, width: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

/** 2 用「两」，其余用中文数字，方便「最近の作品」的支数跟着数组长度走。 */
function filmCountWord(count: number): string {
  const words = ["零", "一", "两", "三", "四", "五", "六", "七", "八", "九", "十"];
  return words[count] ?? String(count);
}

export const site = {
  name: "田中",
  nameEn: "Tanaka",
  nameJa: "田中",
  role: ["InnAIO Japan · 日本市场营销", "UnifyDrive Japan · 日本社媒运营"],
  tagline: "把品牌故事，交给对的人讲。",
  taglineJa: "ふさわしい声に、物語を。",
  issue: "2026 秋冬",
  locationNote: "京都",
  description:
    "田中的作品集。InnAIO Japan 海外达人合作。声音克隆翻译器短片。",
  updated: "2026-11-26",
};

export const hero = {
  image: photo("1493976040374-85c8e12f0c0e", 1800),
  alt: "京都清晨的街巷",
};

/**
 * 跨所有任职公司的累计。销售额中的 6,722.4 美元按
 * ExchangeRate-API（https://open.er-api.com/v6/latest/USD）
 * 2026-11-27 00:02 UTC 的 1 USD = 159.277231 JPY 折算，
 * 四舍五入为 1,070,725 日元。
 * 100,680,040 + 17,513,842 + 1,070,725 = 119,264,607
 */
export const lifetime = [
  {
    label: "历史出单",
    labelJa: "累計受注数",
    value: 2111,
    text: "2,111",
    unit: "单",
  },
  {
    label: "历史销售额",
    labelJa: "累計売上",
    value: 119264607,
    text: "119,264,607",
    prefix: "¥",
  },
];

/** 首页数据看板。数字都是示例，直接改 value。 */
export const highlights: Highlight[] = [
  { label: "合作达人", value: 91, decimals: 0, unit: "位", hint: "本年度合作" },
  { label: "累计播放", value: 90, decimals: 0, unit: "万", hint: "跨平台合计" },
  { label: "平均互动率", value: 4.8, decimals: 1, unit: "%", hint: "互动 ÷ 播放" },
  { label: "覆盖市场", value: 12, decimals: 0, unit: "个", hint: "国家与地区" },
  { label: "交付视频 / 納品動画", value: 111, decimals: 0, unit: "条", hint: "已交付" },
];

/** 柱状图。value 的单位写在 unit 里，页面会按最大值自动缩放。 */
export const impressionSeries = {
  title: "近六月播放",
  note: "单位：万次 · 六个月合计 90万",
  unit: "万",
  points: [
    { label: "6月", value: 10 },
    { label: "7月", value: 12 },
    { label: "8月", value: 11 },
    { label: "9月", value: 16 },
    { label: "10月", value: 19 },
    { label: "11月", value: 22 },
  ],
};

/** 横向条。value 按相对大小画长度，不必加总为 100。suffix 会跟在数字后面。 */
export const markets = {
  title: "市场分布",
  note: "按播放占比",
  suffix: "%",
  items: [
    { label: "日本", value: 36 },
    { label: "东南亚", value: 22 },
    { label: "台湾", value: 18 },
    { label: "韩国", value: 14 },
    { label: "其他", value: 10 },
  ],
};

export type SeriesItem = {
  id: string;
  nameZh: string;
  nameJa: string;
  blurb: string;
};

/** 全部作品页的系列。顺序就是页面上的栏目顺序。 */
export const series: SeriesItem[] = [
  {
    id: "pastel",
    nameZh: "粉彩小剧场",
    nameJa: "パステルシアター",
    blurb: "粉彩底上的贴纸短剧：日常拌嘴，或一句一句的节日祝福。",
  },
  {
    id: "business",
    nameZh: "商务写实",
    nameJa: "ビジネス",
    blurb: "俯拍会议与日英字幕，把翻译放进正经场合。",
  },
  {
    id: "holiday",
    nameZh: "节日温情",
    nameJa: "ホリデー",
    blurb: "节日静物与礼物，画面自己慢慢动。",
  },
];

export type Film = {
  id: string;
  titleZh: string;
  titleJa: string;
  /** series 数组里的 id */
  series: string;
  date: string;
  /** 平台或市场，例如 "Instagram"、"B2B" */
  platform: string;
  src: string;
  poster: string;
  duration: string;
  /** CSS 宽高比，例如 "1080 / 1920" */
  ratio: string;
  description?: string;
};

/** 真实成片。新作品只加在这里。同一系列里日期最新的一支会出现在首页。 */
export const films: Film[] = [
  {
    id: "merry-christmas",
    titleZh: "多语种的圣诞祝福",
    titleJa: "多言語でメリークリスマス",
    series: "pastel",
    date: "2026-12-03",
    platform: "节日 / 社媒短视频",
    src: "media/merry-christmas.mp4",
    poster: "media/merry-christmas.jpg",
    duration: "0:30",
    ratio: "1080 / 1920",
    description:
      "贴纸定格。吉祥物戴上圣诞帽装点圣诞树，每颗彩球用一种语言说圣诞快乐。片尾是「あなたの声を、あらゆる言語で。」",
  },
  {
    id: "pizza-chicken",
    titleZh: "披萨还是炸鸡？跨语言日常",
    titleJa: "ピザ？チキン？",
    series: "pastel",
    date: "2026-11-26",
    platform: "Instagram",
    src: "media/pizza-chicken.mp4",
    poster: "media/pizza-chicken.jpg",
    duration: "0:29",
    ratio: "1080 / 1920",
    description: "日语和韩语的一对拌嘴：今晚披萨，还是炸鸡。翻译器把话接上。片尾是「言葉の壁を、なくそう。」",
  },
  {
    id: "global-meeting",
    titleZh: "无界商务会议",
    titleJa: "スムーズなグローバル会議",
    series: "business",
    date: "2026-11-18",
    platform: "B2B",
    src: "media/global-meeting.mp4",
    poster: "media/global-meeting.jpg",
    duration: "0:15",
    ratio: "832 / 1056",
    description: "俯拍一场跨国会议，设备放在桌面中央，日英字幕一起走。片尾是「言葉の壁を越えて、ビジネスをもっとスムーズに。」",
  },
  {
    id: "holiday-gift",
    titleZh: "完美的节日礼物",
    titleJa: "最高のホリデーギフト",
    series: "holiday",
    date: "2026-11-08",
    platform: "节日",
    src: "media/holiday-gift.mp4",
    poster: "media/holiday-gift.jpg",
    duration: "0:10",
    ratio: "720 / 1280",
    description: "深绿、朱红和金。翻译器被放在礼物的位置，画面自己慢慢动，没有字幕。",
  },
];

function featuredFilms(count: number): Film[] {
  const newestInSeries = series
    .map((group) =>
      films
        .filter((film) => film.series === group.id)
        .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))[0],
    )
    .filter((film): film is Film => Boolean(film));
  return newestInSeries
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .slice(0, count);
}

export const reel = {
  title: "最近の作品",
  lede: "",
  films: featuredFilms(3).map((film, index) => {
    const group = series.find((item) => item.id === film.series);
    return {
      id: film.id,
      issue: String(index + 1).padStart(2, "0"),
      titleJa: film.titleJa,
      titleZh: film.titleZh,
      category: group?.nameZh ?? film.platform,
      duration: film.duration,
      src: film.src,
      poster: film.poster,
      ratio: film.ratio,
    };
  }) satisfies ReelFilm[],
};

reel.lede = `生活、会议，与节日。${filmCountWord(reel.films.length)}支 InnAIO 声音克隆翻译器短片。`;
site.description = `田中的作品集。InnAIO Japan 海外达人合作。${filmCountWord(reel.films.length)}支声音克隆翻译器短片。`;

export const works: WorkItem[] = [
  {
    id: "morning-path",
    title: "清晨的参道",
    category: "春季新品",
    type: "image",
    src: photo("1493976040374-85c8e12f0c0e", 2000),
    thumbnail: photo("1493976040374-85c8e12f0c0e", 1200),
    description:
      "春季 campaign 的封面先把场景定住：达人出镜之前，让清晨的路自己把气质说完。",
    date: "2026-03-18",
    frame: "landscape",
    metrics: {
      platform: "Instagram",
      views: "186万",
      likes: "4.2万",
      engagementRate: "6.8%",
    },
  },
  {
    id: "before-swatch",
    title: "试色之前",
    category: "直播回顾",
    type: "image",
    src: photo("1596462502278-27bfdc403348", 1800),
    thumbnail: photo("1596462502278-27bfdc403348", 1100),
    description: "直播前发给达人的参考静帧，用来对齐色调和道具。",
    date: "2026-07-12",
    frame: "portrait",
    metrics: {
      platform: "Instagram",
      views: "51万",
      likes: "2.4万",
      engagementRate: "5.9%",
    },
  },
  {
    id: "night-window",
    title: "橱窗亮起来",
    category: "城市纪实",
    type: "image",
    src: photo("1503899036084-c55cdd92da26", 2000),
    thumbnail: photo("1503899036084-c55cdd92da26", 1200),
    description: "同一座城市的第二张脸，放进战役结案，用来对比白天的街拍。",
    date: "2026-08-30",
    frame: "landscape",
    metrics: {
      platform: "Instagram",
      views: "77万",
      likes: "1.9万",
      engagementRate: "3.6%",
    },
  },
  {
    id: "sea-cloth",
    title: "布料与海风",
    category: "品牌形象",
    type: "image",
    src: photo("1469334031218-e382a71b716b", 1800),
    thumbnail: photo("1469334031218-e382a71b716b", 1100),
    description: "给还在选达人的品牌看「我们要的空气感」是哪一种。",
    date: "2026-10-07",
    frame: "portrait",
    metrics: {
      platform: "小红书",
      views: "120万",
      likes: "6.8万",
      engagementRate: "8.2%",
    },
  },
];

export const about = {
  quote: "选对人，比把话说满更重要。",
  image: photo("1519710164239-da123dc03ef4", 1400),
  imageAlt: "安静的室内，并非本人肖像",
  paragraphs: [
    "田中在 InnAIO Japan 做海外达人合作。工作从日本出发，把产品交到不同市场的创作者手里：选人、对脚本、看播出、复盘下一次该换谁。",
    `这个页面用杂志的方式放作品和成绩。上面${filmCountWord(reel.films.length)}支短片是 InnAIO 声音克隆翻译器的战役成片。`,
  ],
  facts: [
    { label: "机构", value: "InnAIO Japan" },
    { label: "职责", value: "海外达人合作 / 内容战役" },
    { label: "语言", value: "中文 · 日本語 · 粤语" },
    { label: "擅长平台", value: "Instagram · X · 独立站" },
  ],
};

/**
 * 合作短视频。每条换成真实合作即可。
 * - url           公开的 Instagram 帖子或 Reel 链接
 * - collaborator  对方账号名称
 * - role          本人在这条合作里的角色
 * - plays         可选。只写播放次数，例如 "186万"。不写就不显示。不要填曝光或播放率。
 * - sample        可选。不写或 true 会标「示例 / サンプル」。真实条目写 false。
 * noteZh / noteJa 是整区的一行说明。换成真实合作后留空，页面就不再显示。
 */
export type CollabReel = {
  url: string;
  collaborator: string;
  role: string;
  plays?: string;
  sample?: boolean;
};

export const collabs = {
  title: "合作短视频",
  titleJa: "コラボ動画",
  noteZh: "",
  noteJa: "",
  items: [
    {
      url: "https://www.instagram.com/reel/Dcx_theOefQ/",
      collaborator: "あぴお〻アニヲタの便利な暮らし",
      role: "红人合作 / インフルエンサーコラボ",
      sample: false,
    },
    {
      url: "https://www.instagram.com/p/DbQKhKzTlwE/",
      collaborator: "タナカ|QOLが向上するカンタン暮らし術",
      role: "红人合作 / インフルエンサーコラボ",
      sample: false,
    },
    {
      url: "https://www.instagram.com/reel/DfmJqnwJdu_/",
      collaborator: "もこ｜定時退社を叶えるExcel術",
      role: "红人合作 / インフルエンサーコラボ",
      sample: false,
    },
    {
      url: "https://www.instagram.com/reel/Df4fbOAp_jT/",
      collaborator: "Mona | ハーフ直伝タイ旅行ビギナーマップ",
      role: "红人合作 / インフルエンサーコラボ",
      sample: false,
    },
  ] satisfies CollabReel[],
};

export type RunAccount = {
  platform: string;
  handle: string;
  /** 公开页上的显示名。读不到就不写。 */
  name?: string;
  href: string;
  /** public/media 里的头像，避免外链会过期的图片。 */
  avatar: string;
};

export const accounts = {
  title: "运营过的社媒账号",
  titleJa: "運営した SNS アカウント",
  items: [
    {
      platform: "Instagram",
      handle: "@innaiojp",
      name: "INNAIO日本公式",
      href: "https://www.instagram.com/innaiojp/",
      avatar: "media/innaiojp-logo.jpg",
    },
    {
      platform: "Instagram",
      handle: "@unifydrive_jp",
      name: "UnifyDrive",
      href: "https://www.instagram.com/unifydrive_jp/",
      avatar: "media/unifydrive-logo.jpg",
    },
  ] satisfies RunAccount[],
};

export const contact = {
  title: "想合作，或只是打个招呼。",
  links: [{ label: "Email", value: "2597743668@qq.com", href: "mailto:2597743668@qq.com" }],
};
