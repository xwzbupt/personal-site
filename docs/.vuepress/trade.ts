// 导航只展示各主题的常用入口。系列课程的完整章节由左栏按原顺序展开。
const indicators = {
  text: "指标介绍",
  icon: "chart",
  children: [
    { text: "MACD", link: "/trade/tech/MACD" },
    { text: "EMA 均线", link: "/trade/tech/EMA" },
    { text: "布林带", link: "/trade/tech/Bolling" },
    { text: "斐波那契回撤", link: "/trade/tech/Fibonacci" },
  ],
};

const structure = {
  text: "SMC 与价格行为",
  icon: "trend",
  children: [
    { text: "SMC 阅读索引", link: "/trade/smc/" },
    { text: "价格行为入门", link: "/trade/price_action/learning-path" },
    { text: "关键位置", link: "/trade/price_action/key-position" },
    { text: "真假突破辨析", link: "/trade/price_action/breakout/real-breakout" },
  ],
};

const fundamentals = {
  text: "基本面与市场",
  icon: "globe",
  children: [
    { text: "金融市场基础", link: "/trade/basics/options" },
    { text: "美国数据与会议", link: "/trade/basics/news" },
    { text: "黄金交易常识", link: "/trade/basics/xauusd", icon: "lock" },
    { text: "三盘定律", link: "/trade/basics/3pan" },
    { text: "交易技巧", link: "/trade/basics/trick" },
  ],
};

const mindset = {
  text: "交易思维",
  icon: "creative",
  children: [
    { text: "交易理念与心态", link: "/trade/basics/trading-mindset" },
    { text: "交易与赌博", link: "/trade/basics/compare" },
    { text: "仓位管理", link: "/trade/basics/trading-management" },
    { text: "常见骗术识别", link: "/trade/basics/cheat" },
  ],
};

export const tradeMenu = [
  { ...indicators, children: [...indicators.children, { text: "均线流", link: "/trade/ema-flow/basics" }] },
  { ...structure, children: [
    ...structure.children,
    { text: "交易基础课程", link: "/trade/trade-basics/elementary/single-K", icon: "lock" },
  ] },
  fundamentals,
  { ...mindset, children: [
    ...mindset.children,
    { text: "随风交易系统", link: "/trade/right/foreword/first-lesson", icon: "lock" },
  ] },
];

export const tradeTopics = [
  { ...indicators, children: [
    ...indicators.children,
    { text: "均线流 · 基本概念", link: "/trade/ema-flow/basics" },
    { text: "均线流 · 进场方式", link: "/trade/ema-flow/entry" },
  ] },
  { ...structure, children: [
    ...structure.children,
    { text: "K 线形态", link: "/trade/price_action/K" },
    { text: "多空力量", link: "/trade/price_action/bull-bear-power" },
    { text: "假突破", link: "/trade/price_action/breakout/fake-breakout" },
    { text: "第二段陷阱", link: "/trade/price_action/breakout/2nd-leg-trap" },
    { text: "突破回测", link: "/trade/price_action/breakout/breakout-test" },
    { text: "缺口", link: "/trade/price_action/gap/gap-basic" },
  ] },
  fundamentals,
  mindset,
].map(group => ({ ...group, collapsible: true }));

// 自动目录和文章面包屑共用中文标题，保留原有 URL。
export const tradeDirectoryTitles: Record<string, string> = {
  "/trade/": "交易笔记",
  "/trade/tech/": indicators.text,
  "/trade/price_action/": "价格行为",
  "/trade/price_action/breakout/": "突破交易",
  "/trade/price_action/gap/": "缺口",
  "/trade/ema-flow/": "均线流",
  "/trade/trade-basics/": "交易基础课程",
  "/trade/trade-basics/elementary/": "初级课程",
  "/trade/trade-basics/intermediate/": "中级课程",
  "/trade/trade-basics/advanced/": "高级课程",
  "/trade/right/": "随风交易系统",
  "/trade/right/foreword/": "前言",
  "/trade/right/instruction/": "结构",
  "/trade/right/advanced/": "进阶",
  "/trade/right/complement/": "补充",
};
