<script setup lang="ts">
import {
  BookOpen, Bot, ChartCandlestick, CodeXml, Database, FileText, FolderOpen,
  GitBranch, Globe, House, Info, Lightbulb, LockKeyhole, MessagesSquare, Network, NotebookPen,
  Presentation, Terminal, TrendingUp, User, Users, Wind, Wrench,
} from "@lucide/vue";

defineProps<{ icon?: string }>();
const icons: Record<string, typeof BookOpen> = {
  article: FileText, blog: NotebookPen, book: BookOpen, chart: ChartCandlestick,
  creative: Lightbulb, database: Database, git: GitBranch, group: Users,
  home: House, info: Info, java: CodeXml, linux: Terminal, money: ChartCandlestick,
  globe: Globe, lock: LockKeyhole,
  mysql: Database, note: NotebookPen, people: Users, project: FolderOpen,
  rank: CodeXml, repair: Wrench, robot: Bot, slides: Presentation, snow: Network,
  tool: Wrench, trend: TrendingUp, user: User, wechat: MessagesSquare, wind: Wind,
};
</script>

<template>
  <component v-if="icon && icons[icon]" :is="icons[icon]" class="vp-icon" size="1em"
    :aria-hidden="icon !== 'lock'" :aria-label="icon === 'lock' ? '需密码' : undefined" />
</template>

<style scoped>
.vp-icon {
  display: inline-block;
  flex: none;
  margin-inline-end: .38em;
  vertical-align: -.13em;
}
</style>
