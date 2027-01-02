import { defineUserConfig } from "vuepress";
import theme from "./theme";
import { tradeDirectoryTitles } from "./trade";
import { viteBundler } from "@vuepress/bundler-vite";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { reserveImageSpace } from "./imageLayout";

const getLastCommitTime = (): string => {
  try {
    return execFileSync("git", ["log", "-1", "--format=%cI"], {
      cwd: process.cwd(),
      encoding: "utf8",
    }).trim();
  } catch {
    return "";
  }
};

export default defineUserConfig({
  lang: "zh-CN",
  // 保留当前页面的 modulepreload，其他文章等进入时再加载。
  shouldPrefetch: false,
  title: "Weiser",
  alias: {
    "@theme-hope/components/encrypt/PasswordModal": fileURLToPath(
      new URL("./components/ArticlePassword.vue", import.meta.url),
    ),
  },
  description: "Weiser 的个人网站，记录编程实践、交易思考与旅途见闻。",
  bundler: viteBundler({
    viteOptions: {
      // 目录组件直接使用插件的客户端组合函数，SSR 时也需要解析 VuePress 的内部别名。
      ssr: { noExternal: ["@vuepress/plugin-active-header-links"] },
      define: {
        __LAST_COMMIT_TIME__: JSON.stringify(getLastCommitTime()),
      },
    },
    vuePluginOptions: {},
  }),

  //如果是使用gh-pages布署，base应该用仓库名
  //base: "/personal-site/",
  // 如果你使用了自定义域名，必须是 /
  base: "/",
  head: [
    [
      "link",
      {
        rel: "icon",
        href: "/sail.svg",
      },
    ],
  ],

  theme,

  extendsMarkdown(md) {
    reserveImageSpace(md);
    // 让宽表在自己的容器内滚动，保留 table 的原生列宽计算和表头语义。
    const rules = md.renderer.rules;
    for (const name of ["table_open", "table_close"] as const) {
      const original = rules[name];
      rules[name] = (tokens, i, options, env, renderer) => {
        const html = original?.(tokens, i, options, env, renderer) ?? renderer.renderToken(tokens, i, options);
        return name === "table_open" ? '<div class="article-table">' + html : html + "</div>\n";
      };
    }
  },

  extendsPage: (page) => {
    const directoryTitle = tradeDirectoryTitles[page.path];
    if (directoryTitle && !page.filePathRelative) {
      page.title = page.frontmatter.title = directoryTitle;
      page.routeMeta.title = directoryTitle;
      page.frontmatter.pageInfo = false;
    }
    // 只索引实际的 Markdown 页面，跳过自动生成的目录。
    if (page.filePathRelative?.endsWith(".md")) page.routeMeta.journal = true;
    if (page.filePathRelative?.startsWith("trade/")) {
      page.frontmatter.layout = "LayoutSlotDemo";
    }
  },
});
