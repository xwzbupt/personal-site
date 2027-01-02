<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { RouteLink, useRoute, useRouter } from "vuepress/client";
import { useDarkMode } from "vuepress-theme-hope/client";
import { ArrowUpRight, Moon, Search, Sun, X } from "@lucide/vue";
import { categories, useJournal } from "./journal";

const { isDarkMode, status } = useDarkMode();
// 服务端无法读取本机配色，先使用一致的图标完成水合。
const mounted = ref(false);
const showSun = computed(() => mounted.value && isDarkMode.value);
const router = useRouter();
const route = useRoute();
const dialog = ref<HTMLDialogElement>();
const input = ref<HTMLInputElement>();
const list = ref<HTMLElement>();
const active = ref(false);
const query = ref("");
const filter = ref("");
const selected = ref(0);
const batchSize = 24;
const limit = ref(batchSize);
const articles = useJournal();
const results = computed(() => {
  const words = query.value.trim().toLowerCase().split(/\s+/);
  const matches = articles.value.filter(item =>
    (!filter.value || item.category === filter.value) &&
    words.every(word => item.index.includes(word)),
  );
  if (!words[0]) return matches;
  const titleScore = (title: string) => words.filter(word => title.toLowerCase().includes(word)).length;
  return matches.sort((a, b) => titleScore(b.title) - titleScore(a.title));
});
const visibleResults = computed(() => results.value.slice(0, limit.value));

function loadMore() {
  const el = list.value;
  if (el && limit.value < results.value.length &&
      el.scrollHeight - el.scrollTop - el.clientHeight < 220) {
    limit.value += batchSize;
  }
}

function show(event?: Event) {
  active.value = true;
  query.value = "";
  filter.value = event instanceof CustomEvent ? event.detail : "";
  selected.value = 0;
  limit.value = batchSize;
  dialog.value?.showModal();
  input.value?.focus();
  if (list.value) list.value.scrollTop = 0;
}

function hotkey(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && !e.isComposing) {
    e.preventDefault();
    if (dialog.value?.open) dialog.value.close();
    else if (!document.querySelector("dialog[open], .project-preview")) show();
  }
}

function navigate(e: KeyboardEvent) {
  if (e.isComposing || !results.value.length) return;
  if (e.key === "Enter") {
    e.preventDefault();
    dialog.value?.close();
    void router.push(results.value[selected.value].path);
  } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    const count = results.value.length;
    selected.value = (selected.value + (e.key === "ArrowDown" ? 1 : -1) + count) % count;
    if (selected.value >= limit.value) limit.value = selected.value + batchSize;
    void nextTick(() => list.value?.children[selected.value]?.scrollIntoView({ block: "nearest" }));
  }
}

watch([query, filter], () => {
  selected.value = 0;
  limit.value = batchSize;
  if (list.value) list.value.scrollTop = 0;
});
watch(() => route.path, () => dialog.value?.close());
onMounted(() => {
  mounted.value = true;
  window.addEventListener("keydown", hotkey);
  window.addEventListener("weiser:search", show);
});
onBeforeUnmount(() => {
  window.removeEventListener("keydown", hotkey);
  window.removeEventListener("weiser:search", show);
});
</script>

<template>
  <div class="journal-tools">
    <button type="button" aria-haspopup="dialog" title="搜索文章 (Ctrl / ⌘ + K)" aria-label="搜索文章" @click="show()"><Search :size="19" /></button>
    <button type="button" :aria-label="showSun ? '切换浅色模式' : '切换深色模式'"
      @click="status = isDarkMode ? 'light' : 'dark'">
      <Sun v-if="showSun" :size="20" /><Moon v-else :size="19" />
    </button>
    <dialog ref="dialog" class="finder" aria-label="文章索引" @click.self="dialog?.close()" @close="active = false">
      <div>
        <div class="finder-input">
          <Search :size="21"/>
          <input ref="input" v-model="query" type="text" inputmode="search" placeholder="搜索文章、项目或专栏…" aria-label="搜索文章、项目或专栏"
            aria-controls="journal-results" autocomplete="off" @keydown="navigate" />
          <button type="button" aria-label="关闭搜索" @click="dialog?.close()"><X :size="20"/></button>
        </div>
        <div class="finder-tabs">
          <button v-for="name in ['', ...categories.map(item => item.label)]" :key="name" type="button"
            :aria-pressed="name === filter" @click="filter = name; input?.focus()">{{ name || '全部' }}</button>
        </div>
        <p v-if="active" role="status">{{ results.length ? '共 ' + results.length + ' 篇' : '没有匹配的文章，请换个关键词或专栏。' }}</p>
        <div v-if="active" id="journal-results" ref="list" class="finder-list" @scroll.passive="loadMore">
          <RouteLink v-for="(item, i) in visibleResults" :key="item.path" :to="item.path"
            :class="{ selected: selected === i }" @click="dialog?.close()">
            <small>{{ item.category }}</small><span>{{ item.title }}</span><ArrowUpRight :size="16" />
          </RouteLink>
        </div>
      </div>
    </dialog>
  </div>
</template>

<style scoped>
.journal-tools, .finder-input, .finder-tabs, .finder-list a {
  display: flex;
  align-items: center;
  gap: .55rem;
}
button {
  display: inline-grid;
  place-items: center;
  padding: 0;
  min-width: 2.2rem;
  height: 2.2rem;
  border: none;
  border-radius: .55rem;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
button:hover, button[aria-pressed="true"], .finder-list a:is(:hover, .selected, :focus-visible) {
  background: color-mix(in srgb, var(--vp-c-accent) 9%, transparent);
  color: var(--vp-c-accent);
}
.finder {
  width: min(39rem, 94vw);
  max-width: 94vw;
  margin: 10dvh auto auto;
  max-height: 82dvh;
  padding: 0;
  border-radius: 18px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text);
  box-shadow: 0 24px 100px #06183b38;
  font: 1rem/1.6 var(--ui-font);
  white-space: normal;
}
.finder::backdrop { background: #0d22455c; backdrop-filter: blur(5px); }
.finder[open] { animation: finder-enter .2s var(--weiser-motion-ease); }
@keyframes finder-enter {
  from { opacity: 0; transform: translateY(-6px); }
}
.finder-input { padding: .85rem 1.1rem; border-bottom: 1px solid var(--vp-c-divider); }
.finder-input input {
  flex: 1;
  min-width: 0;
  background: none;
  color: var(--vp-c-text);
  font: inherit;
  border: 0;
  outline: none;
}
.finder-input:focus-within { color: var(--vp-c-accent); }

.finder-tabs { flex-wrap: wrap; gap: .2rem; padding: .8rem .85rem 0; }
.finder-tabs button { padding: 0 .55rem; font-size: .85rem; }
.finder p { margin: .75rem 1.4rem .5rem; font-size: .82rem; color: var(--vp-c-text-mute); }
.finder-list { max-height: 48dvh; overflow-y: auto; overscroll-behavior: contain; padding: 0 .75rem .75rem; scrollbar-width: thin; }
.finder-list a {
  padding: .8rem;
  color: inherit;
  font-size: .93rem;
  line-height: 1.5;
  border-radius: .5rem;
  text-decoration: none;
}
.finder-list small { flex: none; width: 5rem; color: var(--vp-c-text-mute); }
.finder-list span { flex: 1; overflow-wrap: anywhere; }
@media (max-width: 719px) {
  .journal-tools { gap: 0; }
  .finder { margin-top: max(1rem, env(safe-area-inset-top)); max-height: 90dvh; }
  .finder-list small { width: 4.5rem; }
  .finder-list a { padding: .75rem .45rem; }
}
</style>
