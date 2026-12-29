import { computed } from "vue";
import { useRoutes } from "vuepress/client";
import { Bot, ChartCandlestick, CodeXml, Compass, Database, Wrench } from "@lucide/vue";

export const categories = [
  { label: "计算机基础", icon: CodeXml, roots: ["basics", "language"] },
  { label: "大数据技术", icon: Database, roots: ["bigdata"] },
  { label: "AI 大模型", icon: Bot, roots: ["ai"] },
  { label: "工具", icon: Wrench, roots: ["tools"] },
  { label: "交易", icon: ChartCandlestick, roots: ["trade"] },
  { label: "生活", icon: Compass, roots: ["life"] },
];
const sections: Record<string, string> = {
  project: "项目", about: "关于", funny: "其他", others: "其他", general: "其他",
  ...Object.fromEntries(categories.flatMap(({ label, roots }) => roots.map(root => [root, label]))),
};

export const useJournal = () => {
  const routes = useRoutes();
  return computed(() => Object.entries(routes.value).flatMap(([path, { meta }]) => {
    const category = sections[path.split("/")[1]];
    if (!category || !meta.journal || !meta.title || meta.isEncrypted) return [];
    return [{
      path, title: String(meta.title), category,
      index: [meta.title, category, decodeURI(path)].join(" ").toLowerCase(),
    }];
  }));
};

export function openJournal(category = "") {
  window.dispatchEvent(new CustomEvent("weiser:search", { detail: category }));
}
