import { tradeMenu } from "./trade";
import { navbar } from "vuepress-theme-hope";

export const navbarConfig = navbar([
  { text: "首页", link: "/" },
  { text: "项目实践", icon: "project", link: "/home" },
  {
    text: "技术笔记",
    icon: "book",
    children: [
      {
        text: "计算机基础",
        icon: "rank",
        prefix: "/basics/",
        children: [
          {
            text: "算法",
            icon: "rank",
            link: "algorithm/"
          },
          {
            text: "Java",
            icon: "java",
            link: "/language/Java/",
          },
          {
            text: "系统设计",
            icon: "rank",
            link: "system-design/01-理论基础",
          },
          {
            text: "MySQL 数据库",
            icon: "mysql",
            link: "MySQL/",
          },
          {
            text: "设计模式",
            icon: "repair",
            link: "design-patterns/",
          },
          {
            text: "面向对象",
            icon: "people",
            link: "OOP/OOP",
          },
          {
            text: "设计思想和原则",
            icon: "people",
            link: "design-principles/S",
          },
          {
            text: "分布式",
            icon: "snow",
            link: "distribute/CAP&BASE",
          },
        ],
      },
      {
        text: "大数据技术",
        icon: "mysql",
        prefix: "/bigdata/",
        children: [
          {
            text: "技术概览",
            icon: "book",
            link: "/bigdata/",
          },
          {
            text: "Doris",
            icon: "mysql",
            link: "doris/",
          },
          {
            text: "Doris 存储引擎",
            icon: "mysql",
            link: "doris/storage-engine",
          },
          {
            text: "Doris 计算引擎",
            icon: "rank",
            link: "doris/compute-engine",
          },
          {
            text: "Trino",
            icon: "mysql",
            link: "trino/",
          },
          {
            text: "Alluxio",
            icon: "rank",
            link: "alluxio/",
          },
          {
            text: "Hive",
            icon: "group",
            link: "hive/",
          },
          {
            text: "Apache Ranger",
            icon: "people",
            link: "security/apache-ranger",
          },
        ],
      },
      {
        text: "AI 大模型",
        icon: "creative",
        prefix: "/ai/",
        children: [
          {
            text: "技术概览",
            icon: "book",
            link: "/ai/",
          },
          {
            text: "大模型基础",
            icon: "creative",
            link: "llm/",
          },
          {
            text: "提示词工程",
            icon: "note",
            link: "prompt-engineering/",
          },
          {
            text: "RAG",
            icon: "rank",
            link: "rag/",
          },
          {
            text: "智能体 Agent",
            icon: "tool",
            link: "agents/",
          },
        ],
      },
      {
        text: "工具",
        icon: "tool",
        prefix: "/tools/",
        children: [
          {
            text: "Git",
            icon: "git",
            link: "git"
          },
          {
            text: "Linux 命令",
            icon: "linux",
            link: "linux命令"
          },
        ],
      },
    ],
  },
  {
    text: "交易笔记",
    icon: "money",
    children: tradeMenu,
  },
  { text: "生活随笔", link: "/life/", icon: "blog" },
  {
    text: "关于",
    icon: "info",
    prefix: "/about/",
    children: [
      {
        text: "个人简历",
        icon: "blog",
        link: "cv",
      },
      {
        text: "关于本站",
        icon: "info",
        link: "guide",
      }
    ],
  },
]);
