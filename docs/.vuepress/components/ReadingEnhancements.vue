<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

const progress = ref(0);
const isReadingPage = ref(false);
let frame: number | undefined;
let resizeObserver: ResizeObserver | undefined;
let contentObserver: MutationObserver | undefined;
let article: HTMLElement | null = null;

function updateProgress() {
  frame = undefined;
  if (!article) return;
  const end = article.getBoundingClientRect().bottom + window.scrollY - window.innerHeight;
  progress.value = end > 0 ? Math.min(100, Math.max(0, window.scrollY / end * 100)) : 0;
}

function scheduleProgress() {
  if (article && frame === undefined) frame = requestAnimationFrame(updateProgress);
}

function updateImage(event: Event) {
  const image = event.target;
  if (image instanceof HTMLImageElement && article?.contains(image))
    image.classList.toggle("image-unavailable", event.type === "error");
}

function syncPage() {
  const page = document.querySelector(".vp-page:not(.vp-blog-home):not(:has(.project-portfolio))");
  const content = page?.querySelector<HTMLElement>("#markdown-content") ?? null;
  document.documentElement.classList.toggle("weiser-reading-page", !!content || !!page?.querySelector(".vp-decrypt-layer"));
  if (article === content) return;
  resizeObserver?.disconnect();
  article = content;
  isReadingPage.value = !!article;
  progress.value = 0;
  if (article) {
    article.querySelectorAll("img[src]").forEach((image) => {
      if (image instanceof HTMLImageElement && image.complete && !image.naturalWidth)
        image.classList.add("image-unavailable");
    });
    resizeObserver?.observe(article);
    scheduleProgress();
  }
}

// 主题异步切换页面，解锁文章时路由也不会改变。
onMounted(() => {
  resizeObserver = new ResizeObserver(scheduleProgress);
  contentObserver = new MutationObserver((changes) => {
    if (changes.some(({ target }) => target instanceof Element &&
      target.matches("#app, .theme-container, .vp-page, [vp-content]"))) syncPage();
  });
  const app = document.getElementById("app");
  if (app) contentObserver.observe(app, { childList: true, subtree: true });
  syncPage();
  document.addEventListener("error", updateImage, true);
  document.addEventListener("load", updateImage, true);
  window.addEventListener("scroll", scheduleProgress, { passive: true });
  window.addEventListener("resize", scheduleProgress, { passive: true });
});
onBeforeUnmount(() => {
  document.removeEventListener("error", updateImage, true);
  document.removeEventListener("load", updateImage, true);
  resizeObserver?.disconnect();
  contentObserver?.disconnect();
  window.removeEventListener("scroll", scheduleProgress);
  window.removeEventListener("resize", scheduleProgress);
  if (frame !== undefined) cancelAnimationFrame(frame);
  document.documentElement.classList.remove("weiser-reading-page");
});
</script>

<template>
  <div
    v-if="isReadingPage"
    class="reading-progress"
    role="progressbar"
    aria-label="文章阅读进度"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-valuenow="Math.round(progress)"
  >
    <span :style="{ transform: `scaleX(${progress / 100})` }" />
  </div>
</template>

<style scoped>
.reading-progress {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: 300;
  height: 2px;
  pointer-events: none;
  background: transparent;
}

.reading-progress span {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 0 999px 999px 0;
  background: linear-gradient(90deg, var(--vp-c-accent), #6cb9fe);

  transform-origin: left center;
  will-change: transform;
}

@media (prefers-reduced-motion: reduce) {
  .reading-progress span {
    transition: none;
  }
}
</style>
