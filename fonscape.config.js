// GitHub Pages 构建时由工作流注入 SITE_URL；本地开发时留空，不生成 RSS 与站点地图。
const siteUrl =
  typeof process !== "undefined" && process.env && process.env.SITE_URL
    ? process.env.SITE_URL.trim()
    : "";

const hero = (image) => ({
  image,
  position: "center",
  mobilePosition: "center",
  size: "cover",
});

const siteConfig = {
  language: "zh-CN",
  title: "z3のblog",
  description: "z3のblog：记录应用安全、AI/Agent 安全、CTF 与生活随笔。",
  siteUrl,
  postCategories: ["随笔", "笔记"],
  showPoems: false,
  showMusic: false,
  // GitHub Pages 为纯静态托管，关闭依赖数据库的账户、评论与友链板块。
  showCommunity: false,
  home: {
    eyebrow: "Z3 · PERSONAL BLOG",
    title: "z3のblog",
    description: "安全研究、CTF 笔记与生活随笔。",
  },
  author: {
    name: "z3ghxxx",
    avatar: "/assets/avatar.webp",
    avatarAlt: "z3ghxxx 的头像",
    tagline: "应用安全工程师",
    introduction: "应用安全工程师，关注 Web 渗透、SDL 与 AI/Agent 安全。",
    interests: ["应用安全", "AI Agent", "CTF"],
    channels: {
      github: {
        url: "https://github.com/z3ghxxx",
      },
      bilibili: {
        url: "",
      },
      x: {
        url: "",
      },
      email: {
        address: "",
      },
    },
  },
  about: {
    heroDescription: "z3ghxxx · 应用安全工程师",
    eyebrow: "HELLO, THIS IS ME",
    greeting: "关于我",
    summary: "z3ghxxx，应用安全工程师，专注 Web 安全与 AI/Agent 安全。",
    paragraphs: [
      "我是 z3ghxxx，一名应用安全工程师。",
      "曾从事漏洞研究与攻防项目，也担任过 CTF 竞赛讲师；平时关注 Web 渗透、SDL 安全流程与 AI/Agent 安全。",
      "这个博客用来记录安全研究、CTF 笔记和生活随笔。",
      "联系我：ID z3 ｜ 微信 z3ghxxxo_O ｜ GitHub z3ghxxx",
    ],
  },
  pages: {
    postsDescription: "记录安全研究、CTF 笔记与生活随笔的全部文章。",
    poemsDescription: "小诗页简介",
    musicDescription: "音乐页简介",
    friendsDescription: "友链页简介",
  },
  footer: {
    owner: "z3",
  },
  heroes: {
    home: hero("/assets/template/hero-home-ginkgo-2026.webp"),
    posts: hero("/assets/template/hero-posts.webp"),
    poems: hero("/assets/template/hero-poems.webp"),
    music: hero("/assets/template/hero-music.webp"),
    friends: hero("/assets/template/hero-friends-fons-2026.webp"),
    about: hero("/assets/template/hero-about-fons-2026.webp"),
  },
};

export default siteConfig;
