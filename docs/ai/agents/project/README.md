---
title: "大模型应用开发实战（项目）"
author: CodeCrush
category:
  - AI 大模型
tag:
  - Agent
article: false
---

# 大模型应用开发实战（项目）

[课程来源](https://www.codecrush.cn/course/355711073371815936)

## 课程目录

- [第 0 章 · 走进 mini Claude Code](./introduction.md)
  - [0.1 亲手造一个编程 Agent（非Toy可入简历的项目）](./introduction.md#lesson-375830133413511168)
  - [0.2 编程 Agent 的核心技术在哪里？harness 是什么](./introduction.md#lesson-375830441418031104)
  - [0.3 一次会话长什么样（一）：任务执行、权限确认、待办清单](./introduction.md#lesson-375830651867234304)
  - [0.4 一次会话长什么样（二）：主动提问、Plan Mode、中途取消](./introduction.md#lesson-375830800635002880)
  - [0.5 一次会话长什么样（三）：上下文压缩、中断恢复](./introduction.md#lesson-375830940955443200)
  - [0.6 一次会话长什么样（四）：长期记忆、Skills可复用技能](./introduction.md#lesson-375831092906688512)
  - [0.7 能力全景：工具集、交互模式与权限安全概览](./introduction.md#lesson-375831259768684544)
  - [0.8 里程碑地图：学习路径、扩展点原则与开发规范](./introduction.md#lesson-375831430741098496)
  - [0.9 Mini Claude Code 项目构建和运行 README](./introduction.md#lesson-375831573473263616)
- [第 1 章 · M1 能问答的编程 Agent](./conversational-agent.md)
  - [1.1 M1 功能说明：用自然语言问代码](./conversational-agent.md#lesson-375831921243979776)
  - [1.2 M1 总体架构：分层、包结构与组件协作](./conversational-agent.md#lesson-375832142464155648)
  - [1.3 核心抽象（一）：会话状态 Session](./conversational-agent.md#lesson-375832343824302080)
  - [1.4 核心抽象（二）：工具接口 Tool 与注册表 ToolRegistry](./conversational-agent.md#lesson-375832485658886144)
  - [1.5 核心抽象（三）：控制循环 AgentLoop 与 PreExecuteHook](./conversational-agent.md#lesson-375832620677726208)
  - [1.6 核心抽象（四）：上下文组装 ContextAssembler 与 AssemblyStage](./conversational-agent.md#lesson-375832770506653696)
  - [1.7 实现只读工具：Read、Grep、Glob](./conversational-agent.md#lesson-375833110610182144)
  - [1.8 系统提示词与上下文组装顺序](./conversational-agent.md#lesson-375833245759045632)
  - [1.9 CLI 交互、配置与程序入口 MccApplication](./conversational-agent.md#lesson-375833422251163648)
- [第 2 章 · M2 能改代码的编程 Agent](./code-editing-agent.md)
  - [2.1 M2 功能说明：改文件、跑命令、记待办](./code-editing-agent.md#lesson-375833585946460160)
  - [2.2 M2 总体架构：包结构与组件协作](./code-editing-agent.md#lesson-375833708722126848)
  - [2.3 写操作的公共约定：改前必须先读](./code-editing-agent.md#lesson-375833827378987008)
  - [2.4 实现 Edit 与 Write 工具](./code-editing-agent.md#lesson-375833940067352576)
  - [2.5 实现 Bash（命令执行）工具](./code-editing-agent.md#lesson-375834057130377216)
  - [2.6 实现 TodoWrite 与工作状态](./code-editing-agent.md#lesson-375834202345570304)
  - [2.7 只读并行、写操作串行的调度](./code-editing-agent.md#lesson-375834355357974528)
  - [2.8 沙箱设计：危险命令护栏 + OS 沙箱（可降级）](./code-editing-agent.md#lesson-375834493098917888)
- [第 3 章 · M3 人工介入（HITHL）](./human-in-the-loop.md)
  - [3.1 M3 功能说明：审批、提问与中途取消](./human-in-the-loop.md#lesson-375834746250330112)
  - [3.2 M3 总体架构：包结构与组件协作](./human-in-the-loop.md#lesson-375834873601982464)
  - [3.3 权限模型：把审批做成 PreExecuteHook](./human-in-the-loop.md#lesson-375835002987872256)
  - [3.4 会话级放行状态 PermissionState](./human-in-the-loop.md#lesson-375835127860690944)
  - [3.5 权限审批卡片：三个选项与渲染](./human-in-the-loop.md#lesson-375835249663279104)
  - [3.6 AskUserQuestion 工具的实现](./human-in-the-loop.md#lesson-375835395897688064)
  - [3.7 Ctrl-C 中途取消：协作式取消与 CancelToken](./human-in-the-loop.md#lesson-375835530765533184)
  - [3.8 取消信号从哪来、各处怎么响应、取消后的停止](./human-in-the-loop.md#lesson-375835656041005056)
- [第 4 章 · M4 会话持久化与中断恢复](./session-persistence.md)
  - [4.1 M4 功能说明：中断后接着上次继续](./session-persistence.md#lesson-375835838421925888)
  - [4.2 M4 总体架构：包结构与组件协作](./session-persistence.md#lesson-375835952314056704)
  - [4.3 会话日志：为什么是 append-only JSONL + 存在哪里](./session-persistence.md#lesson-375836090965164032)
  - [4.4 消息格式、写入时机（持久化 sink）与崩溃安全](./session-persistence.md#lesson-375836312399249408)
  - [4.5 待办快照：为什么TodoWrite整份覆盖写](./session-persistence.md#lesson-375836616788279296)
  - [4.6 resume：回放重建 Session + 中断检测](./session-persistence.md#lesson-375836784916955136)
- [第 5 章 · M5 长期记忆](./long-term-memory.md)
  - [5.1 M5 功能说明：换会话也记得约定和纠正](./long-term-memory.md#lesson-375837125871927296)
  - [5.2 M5 总体架构：包结构与组件协作](./long-term-memory.md#lesson-375837259552784384)
  - [5.3 AGENT.md：人写的项目约定（位置与加载）](./long-term-memory.md#lesson-375837387781046272)
  - [5.4 auto memory：索引 + 主题文件（渐进式披露）](./long-term-memory.md#lesson-375837519511552000)
  - [5.5 自动记忆存储目录 + 加载 MEMORY](./long-term-memory.md#lesson-375837685736013824)
  - [5.6 记忆写入：四种类型 + 什么不该写进记忆](./long-term-memory.md#lesson-375837831433551872)
  - [5.7 两步保存、写入自动放行、主动保存 vs 兜底提取](./long-term-memory.md#lesson-375837951373869056)
  - [5.8 轮末补充提取（触发时机、互斥、受限回合、提示词）](./long-term-memory.md#lesson-375838099055312896)
  - [5.9 memory 命令 + 配置](./long-term-memory.md#lesson-375838252000608256)
- [第 6 章 · M6 上下文管理与压缩](./context-compression.md)
  - [6.1 M6 功能说明：上下文快满时自动压缩](./context-compression.md#lesson-375838454677766144)
  - [6.2 M6 总体架构：包结构与组件协作](./context-compression.md#lesson-375838579856769024)
  - [6.3 核心模型：产生时落盘、窗口投影、改写内存历史](./context-compression.md#lesson-375838702091370496)
  - [6.4 context Token 估算与 context 命令](./context-compression.md#lesson-375838855598702592)
  - [6.5 五层递进压缩链总览：从便宜到贵、链式短路](./context-compression.md#lesson-375839324417032192)
  - [6.6 第一层：大工具结果落盘（Read永不落盘）](./context-compression.md#lesson-375839650482225152)
  - [6.7 第二层：Snip 压缩（清理低价值工具调用）](./context-compression.md#lesson-375839785819832320)
  - [6.8 第三层：微压缩（删除可再获得的旧工具调用结果）](./context-compression.md#lesson-375839916346572800)
  - [6.9 第四层：上下文折叠（代码抽取式摘要，不调模型）](./context-compression.md#lesson-375840040472805376)
  - [6.10 第五层：自动压缩（调模型摘要，替换内存历史）](./context-compression.md#lesson-375840275878117376)
  - [6.11 紧急压缩兜底](./context-compression.md#lesson-375840519206469632)
  - [6.12 compact 命令 + 配置](./context-compression.md#lesson-375840636491792384)
- [第 7 章 · M7 Skills 渐进式披露的可复用技能](./skills.md)
  - [7.1 M7 功能说明：按需调用可复用技能](./skills.md#lesson-375840793501368320)
  - [7.2 M7 总体架构：包结构与组件协作](./skills.md#lesson-375840902742016000)
  - [7.3 技能的磁盘布局与 SKILL.md 格式](./skills.md#lesson-375841044387856384)
  - [7.4 SkillLoader：扫描、解析、去重](./skills.md#lesson-375841163447369728)
  - [7.5 SkillStage：把技能清单注入上下文](./skills.md#lesson-375841284763418624)
  - [7.6 技能正文按需加载 + skills命令 + 配置](./skills.md#lesson-375841396218658816)
- [第 8 章 · M8 Plan Mode 先计划后执行](./plan-mode.md)
  - [8.1 M8 功能说明：先出计划，确认后再改](./plan-mode.md#lesson-375841898243293184)
  - [8.2 M8 总体架构：包结构与组件协作](./plan-mode.md#lesson-375842016820461568)
  - [8.3 PlanModeState + PlanModeHook + PlanModeStage](./plan-mode.md#lesson-375842133468250112)
  - [8.4 进入 Plan Mode：plan 命令与 EnterPlanMode 工具](./plan-mode.md#lesson-375842284006014976)
  - [8.5 退出 Plan Mode：ExitPlanMode 工具](./plan-mode.md#lesson-375842426394247168)

## 课程介绍

欢迎来到《大模型应用开发》的项目实战篇。

这门实战课只有一个目标：带你从零开始，亲手写出一个能在命令行里运行的编程 Agent。它参照 Claude Code 来做，名字叫 **mini Claude Code**，命令行工具名是 `mcc`。

写完之后，你会得到一个真的能用的编程 Agent。

你在一个项目目录下输入 `mcc` 把它启动起来，再用自然语言告诉它"给下单接口加上参数校验"，或者"这个测试为什么失败了"。它会自己去读代码、改文件、跑测试，一步步把任务做完。

通过这个项目，你会把编程 Agent （特别是Claude Code）的底层实现原理弄得清清楚楚、明明白白！毕竟代码之下，没有秘密！

### 为什么我们选这个项目

做实战项目可以选的方向有很多。我们为什么选一个编程 Agent？

因为 Agent 在编程领域，是目前落地最成功的场景。

Claude Code 里面有不少 harness 上的工程做法，学习价值很高。你以后做别的 Agent 项目时，完全可以把这些做法借鉴过去。

其实，市面上有很多Agent开发框架或者说harness 框架，比如 Pi、AgentScope等，大多是同一套 harness 理论的不同实现，彼此差别不大。你学透我们这个项目，基本上也就学透了所有这类框架的底层原理。

除此之外，mini Claude Code 里用到的理论知识，和《大模型应用开发进阶》课里讲的 Agent 开发技术，绝大部分是一一对应的。

如果你在学《大模型应用开发进阶》的时候，有哪个知识点没有弄得特别清楚，你就可以在 mini Claude Code 里去找对应的代码，前面也讲到，代码之下，没有秘密，通过阅读代码，消灭任何知识盲点！这比你查资料强百倍，毕竟代码才是一手知识来源。

反过来，你把 mini Claude Code 做一遍，也会把《大模型应用开发进阶》里的那些理论理解得更透彻、更细节。

如果要用一句话来说这个项目的价值，那就是：

学完它，Agent 开发的核心技术你就掌握了、Harness工程你也搞得清清楚楚了。Claude Code 这一类工具底层是怎么实现的，你也能够比任何人都清楚。

### 非Toy项目，可写入简历

我也多方对比研究了市面上的一些大模型项目课、Agent项目课，做得非常Toy（玩具），究其原因还是因为场景的局限性。

前面提到编程才是Agent落地的最成功的场景，实现一个编程Agent也就意味着会涉及到非常多的技术。

而且，我们实现了Claude Code大多数功能，分析代码、实现复杂功能、修改bug、测试等等，都不在话下。

**甚至mini Claude Code的本身的一些代码，都是mini Claude Code自己开发的！！！**

可见它并不是一个只会修改一两行代码的Toy项目！

当年，我上大学的时候，自己手搓了一个搜索引擎，靠对搜索引擎的无盲点了解，收获了N多大厂Offer。

我相信，这个项目也可以让你对编程Agent、甚至通用Agent开发对技术有一个无盲点的了解，也可以写入到简历里，成为你的项目亮点！

### 关于项目的一些补充说明

这里我们说明一下：RAG、MCP、多 Agent 协作，mini Claude Code 里没有做。这部分内容，我们会放到另一个项目里讲。

除此之外，我们的项目是使用Java + Spring AI开发的。Spring AI 只负责最底层的模型调用。Agent 的控制循环、工具分发、权限审批、上下文组装与压缩，这些核心逻辑全部由我们自己来写。

为什么我们不把这些都交给框架？因为一旦交出去，你就看不见框架到底替你做了什么，也就学不到东西。你自己写一遍，才能真正弄懂 Agent 开发里那些容易被框架盖住的细节。

虽然这是一个Java项目，但是，编程语言完全不是障碍，你不需要对Java有深入的了解，只需要能读懂就可以了。对于大多数程序员，这都不是一个问题！

而且，我们配有70+篇项目讲解文章，你光看文章都会有很多收获。

当然，你也可以参照文章和代码，把Java实现的min Claude Code 翻译成其他语言，在这个过程中，也会有很多收获。

### 这门课适合谁

这门课适合已经读过我们另外两门前置课的同学，也就是《大模型应用开发基础》和《大模型应用开发进阶》。
