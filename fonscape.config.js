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
  title: "YG 的博客",
  description: "记录、思考与构建。一个写技术、也写生活的个人博客。",
  siteUrl,
  postCategories: ["随笔", "笔记", "指南"],
  showPoems: false,
  showMusic: false,
  // GitHub Pages 为纯静态托管，关闭依赖数据库的账户、评论与友链板块。
  showCommunity: false,
  home: {
    eyebrow: "YG · PERSONAL BLOG",
    title: "YG 的博客",
    description: "在文字里，安放思考与热爱。",
  },
  author: {
    name: "YG",
    avatar: "/assets/avatar.png",
    avatarAlt: "YG 的头像",
    tagline: "记录、思考与构建",
    introduction:
      "一个喜欢折腾技术与记录生活的写作者。这里收藏学习笔记、项目经历，以及一些还没有定论的想法。",
    interests: ["技术", "阅读", "写作"],
    channels: {
      github: {
        url: "",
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
    heroDescription: "记录、思考与构建。",
    eyebrow: "HELLO, THIS IS ME",
    greeting: "关于我",
    summary: "一个喜欢折腾技术与记录生活的写作者。",
    paragraphs: [
      "你好，这里是 YG 的博客。",
      "这是一个用 Markdown 写作、由 Git 管理、通过 GitHub Pages 公开发布的个人博客。这里会记录学习笔记、项目经历和一些不成熟的想法。",
      "把学到的东西讲清楚，才算真正掌握；把做过的事情记下来，才不会白白经历。",
      "如果某篇文章恰好对你有帮助，那便是这个博客存在的意义。",
    ],
  },
  pages: {
    postsDescription: "记录学习、思考与生活的全部文章。",
    poemsDescription: "小诗页简介",
    musicDescription: "音乐页简介",
    friendsDescription: "友链页简介",
  },
  footer: {
    owner: "YG",
  },
  heroes: {
    home: hero("/assets/cover-home.jpg"),
    posts: hero("/assets/cover-why-static.jpg"),
    poems: hero("/assets/cover-home.jpg"),
    music: hero("/assets/cover-home.jpg"),
    friends: hero("/assets/cover-home.jpg"),
    about: hero("/assets/cover-hello.jpg"),
  },
};

export default siteConfig;
