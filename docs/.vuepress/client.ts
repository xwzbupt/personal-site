import { defineClientConfig } from "vuepress/client";
import "@chinese-fonts/syst/dist/SourceHanSerifCN/result.css";
import SiteIcon from "./components/SiteIcon.vue";
import JournalTools from "./components/JournalTools.vue";
import ProjectPortfolio from "./components/ProjectPortfolio.vue";
import ReadingEnhancements from "./components/ReadingEnhancements.vue";
import LayoutSlotDemo from "./layouts/LayoutSlotDemo.vue";
import ArticleLayout from "./layouts/ArticleLayout.vue";
import BlogWithUptime from "./layouts/BlogWithUptime.vue";

export default defineClientConfig({
  enhance({ app, router }) {
    // Vue Router 使用绝对坐标滚动到锚点，不会读取 scroll-margin。
    const scroll = router.options.scrollBehavior;
    router.options.scrollBehavior = async (to, from, saved) => {
      const target = await scroll?.(to, from, saved);
      if (!target || !("el" in target) || !to.hash) return target;
      const heading = document.getElementById(to.hash.slice(1));
      if (!heading?.closest("#markdown-content")) return target;
      const navbar = document.getElementById("navbar");
      const toggle = document.querySelector<HTMLElement>(".outline-toggle");
      return { ...target, top: (navbar?.offsetHeight ?? 0) + (toggle?.offsetHeight ?? 0) + 18 };
    };
    // Theme Hope 在关闭远程图标后注册空组件，使用本地 SVG 覆盖。
    app.component("VPIcon", SiteIcon);
    app.component("SearchBox", JournalTools);
    app.component("ProjectPortfolio", ProjectPortfolio);
  },
  layouts: {
    Layout: ArticleLayout,
    BlogWithUptime,
    LayoutSlotDemo,
  },
  rootComponents: [ReadingEnhancements],
});
