<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from "vue";
import { RouteLink, useRoute } from "vuepress/client";
import { useActiveHeaderLinks } from "@vuepress/plugin-active-header-links/client";
import { ChevronDown, ListTree, Printer } from "@lucide/vue";

interface Heading {
  title: string;
  slug: string;
  level: number;
  children: Heading[];
}
const props = defineProps<{ headings: Heading[] }>();
const flatten = (items: Heading[]): Heading[] =>
  items.flatMap(item => [item, ...flatten(item.children ?? [])]);
const links = computed(() => flatten(props.headings));
const route = useRoute();
const current = computed(() => links.value.find(link => "#" + link.slug === route.hash));
const open = ref(false);
const list = ref<HTMLElement>();
const toggle = ref<HTMLButtonElement>();
const printPage = () => window.print();

// 主题默认只偏移 5px。窄屏导航和折叠目录共约 118px，标题另留 18px。
useActiveHeaderLinks({
  headerLinkSelector: ".vp-sidebar-link, .vp-toc-link",
  headerAnchorSelector: "#markdown-content .header-anchor",
  offset: 138,
  delay: 100,
});

function showCurrent() {
  const container = list.value;
  const active = container?.querySelector<HTMLElement>(".active");
  if (!container || !active || !container.clientHeight) return;
  const box = container.getBoundingClientRect();
  const item = active.getBoundingClientRect();
  if (item.top < box.top || item.bottom > box.bottom) {
    container.scrollTop += item.top - box.top - box.height / 3;
  }
}

watch([() => route.hash, open, links], showCurrent, { flush: "post" });
watch(open, (expanded, _, onCleanup) => {
  if (!expanded) return;
  const dismiss = (event: Event) => {
    // 点击当前章节会移除标题文本，使用事件原始路径判断是否在目录内。
    if (!event.composedPath().some(node => node instanceof Element && node.matches("#toc, .reward-layer"))) {
      open.value = false;
    }
  };
  document.addEventListener("click", dismiss);
  document.addEventListener("focusin", dismiss);
  onCleanup(() => {
    document.removeEventListener("click", dismiss);
    document.removeEventListener("focusin", dismiss);
  });
});
watch(() => route.path, () => { open.value = false; });
onMounted(() => nextTick(showCurrent));
function collapse() {
  if (!open.value) return;
  open.value = false;
  toggle.value?.focus({ preventScroll: true });
}
</script>

<template>
  <nav aria-label="文章目录" @keydown.esc="collapse">
    <div class="vp-toc-header">
      <ListTree :size="17" />本文目录
      <button class="print-button" type="button" title="打印文章" aria-label="打印文章" @click="printPage">
        <Printer :size="16" />
      </button>
    </div>
    <button ref="toggle" class="vp-toc-header outline-toggle" type="button"
      :aria-expanded="open" aria-controls="article-outline" @click="open = !open">
      <ListTree :size="17" />本文目录
      <span v-if="current && !open" class="current-heading">{{ current.title }}</span>
      <ChevronDown class="chevron" :size="16" />
    </button>
    <div id="article-outline" ref="list" class="vp-toc-wrapper" :class="{ open }">
      <ul class="vp-toc-list">
        <li v-for="link in links" :key="link.slug" class="vp-toc-item"
          :class="{ active: route.hash === '#' + link.slug }">
          <RouteLink :to="'#' + link.slug" class="vp-toc-link" :class="'level' + link.level"
            :aria-current="route.hash === '#' + link.slug ? 'location' : undefined"
            @click="collapse">{{ link.title }}</RouteLink>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.outline-toggle {
  width: 100%;
  border: none;
  font: inherit;
  text-align: left;
  white-space: nowrap;
}
.outline-toggle svg { flex-shrink: 0; }
.current-heading {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  padding-inline-start: .6rem;
  border-inline-start: 1px solid var(--rule);
  color: var(--secondary);
  font-size: .82rem;
  font-weight: 400;
}
.chevron { margin-left: auto; transition: transform .2s; }
[aria-expanded="true"] .chevron { transform: rotate(180deg); }
@media (min-width: 1180px) { #toc .outline-toggle { display: none; } }
@media (max-width: 1179px) { #toc div.vp-toc-header { display: none; } }
</style>
