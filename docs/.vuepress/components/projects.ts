import { BookOpen, Bot, Database, ServerCog } from "@lucide/vue";
import type { Component } from "vue";

export interface ProjectItem {
  id: string;
  href: string;
  kind: "work" | "personal";
  type: string;
  title: string;
  description: string;
  shortTitle?: string;
  summary?: string;
  tags: string[];
  image: string;
  image640: string;
  fullImage: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  eager?: boolean;
  abstract: string;
  icon: Component;
}

const projects: ProjectItem[] = [
  {
    id: "01",
    href: "/project/simulation-control-system/",
    kind: "work",
    type: "分布式控制 · 状态管理",
    title: "仿真控制系统",
    description:
      "将多节点人工操作固化为阶段化流程，以回执、幂等和两级状态收敛保证跨平台任务可靠推进。",
    summary: "让多台设备按同一套流程执行仿真任务。",
    tags: ["Java", "Netty", "状态机", "任务编排"],
    image: "/images/projects/simulation-control-960.webp",
    image640: "/images/projects/simulation-control-640.webp",
    fullImage: "/images/projects/simulation-control.png",
    imageAlt: "仿真控制系统架构预览图",
    imageWidth: 960,
    imageHeight: 540,
    eager: true,
    abstract:
      "基于 Java、Netty、阶段状态机与节点代理，打通参数准备、软件启停、状态确认、数据采集和多轮调度，让异构节点从分散操作走向统一编排。",
    icon: ServerCog,
  },
  {
    id: "02",
    href: "/project/federated-query-platform/",
    kind: "work",
    type: "数据平台 · 联邦查询",
    title: "多源异构数据联邦查询平台",
    description:
      "以 Presto 统一查询多类数据源，通过 Connector 下推、细粒度权限和可回退缓存治理跨源分析链路。",
    shortTitle: "多源联邦查询平台",
    summary: "用一条 SQL 查询不同数据库里的数据。",
    tags: ["Presto", "Connector", "Alluxio", "数据治理"],
    image: "/images/projects/federated-query-960.webp",
    image640: "/images/projects/federated-query-640.webp",
    fullImage: "/images/projects/federated-query.png",
    imageAlt: "多源异构数据联邦查询平台架构预览图",
    imageWidth: 960,
    imageHeight: 540,
    abstract:
      "在不搬迁原始数据的前提下，以 Neo4j Connector 补齐图数据接入，并通过 Alluxio 动态路由、准入控制和安全回源优化热点文件访问。",
    icon: Database,
  },
  {
    id: "03",
    href: "/project/ai-virtualization-ops/",
    kind: "work",
    type: "AI 运维 · 虚拟化管理",
    title: "AI 虚拟化平台智能运维",
    description:
      "以受控 Agent 连接虚拟化资源，覆盖智能放置、任务编排、故障诊断与容量治理。",
    shortTitle: "AI 虚拟化运维",
    summary: "用自然语言排查虚拟机故障、调度资源。",
    tags: ["LLM Agent", "oVirt", "工作流", "AIOps"],
    image: "/images/projects/ai-operations-960.webp",
    image640: "/images/projects/ai-operations-640.webp",
    fullImage: "/images/projects/ai-operations.png",
    imageAlt: "AI 虚拟化平台智能运维架构预览图",
    imageWidth: 960,
    imageHeight: 679,
    abstract:
      "将自然语言运维、受控工具调用、工作流编排和虚拟资源调度串联起来，使运维过程可审计、可恢复并支持容量治理。",
    icon: Bot,
  },
  {
    id: "04",
    href: "/about/guide.html",
    kind: "personal",
    type: "内容系统 · 自动化发布",
    title: "个人网站与知识库",
    description:
      "基于 VuePress 构建持续维护的个人知识库，并通过 GitHub Actions 完成自动构建与部署。",
    tags: ["VuePress", "TypeScript", "GitHub Actions"],
    image: "/images/projects/journal-960.webp",
    image640: "/images/projects/journal-640.webp",
    fullImage: "/images/projects/journal-1536.webp",
    imageAlt: "Weiser 个人网站首页预览图",
    imageWidth: 960,
    imageHeight: 590,
    abstract:
      "以 VuePress 管理长期知识内容，结合自动构建、GitHub Pages 与自定义域名形成持续发布链路，并持续优化阅读与跨端体验。",
    icon: BookOpen,
  },
];

export const workProjects = projects.filter(({ kind }) => kind === "work");
export const personalProjects = projects.filter(({ kind }) => kind === "personal");
