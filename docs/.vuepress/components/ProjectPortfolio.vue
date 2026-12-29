<script setup lang="ts">
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  ZoomIn,
  ZoomOut,
  X,
} from "@lucide/vue";
import {
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  shallowRef,
} from "vue";

import { RouteLink } from "vuepress/client";
import { personalProjects, workProjects, type ProjectItem } from "./projects";

const portfolioRoot = ref<HTMLElement>();
const activePreview = shallowRef<ProjectItem>();
const preview = ref<HTMLDialogElement>();
const zoomed = ref(false);
const groups = [
  { id: "work", title: "工作项目", items: workProjects, note: "项目已脱敏，仅展示技术方案和个人工作。" },
  { id: "personal", title: "个人探索", items: personalProjects, note: "围绕工程设计、知识整理与自动化发布进行的长期实践。" },
];
let revealObserver: IntersectionObserver | undefined;

async function openPreview(project: ProjectItem) {
  zoomed.value = false;
  activePreview.value = project;
  await nextTick();
  preview.value?.showModal();
}

onMounted(() => {
  const root = portfolioRoot.value;
  if (!root) return;

  const targets = root.querySelectorAll<HTMLElement>("[data-reveal]");
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("is-visible"));
    return;
  }

  root.classList.add("has-reveal-motion");
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver?.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -9%", threshold: 0.12 },
  );

  targets.forEach((target) => revealObserver?.observe(target));
});

onBeforeUnmount(() => {
  revealObserver?.disconnect();
  preview.value?.close();
});
</script>

<template>
  <div ref="portfolioRoot" class="project-portfolio">
    <header class="project-portfolio__intro" data-reveal>
      <div class="project-portfolio__copy">
        <span class="project-portfolio__eyebrow">PROJECTS &amp; PRACTICE</span>
        <h1>项目与实践</h1>
        <p>从分布式系统到 AI 运维，记录我的工程实践。</p>
      </div>
      <nav class="project-portfolio__summary" aria-label="项目分组">
        <a v-for="group in groups" :key="group.id" class="project-portfolio__metric"
          :href="'#' + group.id + '-projects-title'">
          <strong>{{ String(group.items.length).padStart(2, "0") }}</strong>
          <span>{{ group.title }}</span>
        </a>
        <RouteLink class="project-portfolio__back" to="/">
          <ArrowLeft :size="16" :stroke-width="1.75" aria-hidden="true" />
          <span>返回首页</span>
        </RouteLink>
      </nav>
    </header>

    <section v-for="(group, groupIndex) in groups" :key="group.id" class="project-group"
      :aria-labelledby="group.id + '-projects-title'">
      <header class="project-group__header" data-reveal>
        <div class="project-group__title">
          <span aria-hidden="true">0{{ groupIndex + 1 }}</span>
          <h2 :id="group.id + '-projects-title'">{{ group.title }}</h2>
        </div>
        <p>{{ group.note }}</p>
      </header>

      <div class="project-card-grid">
        <article
          v-for="(project, index) in group.items"
          :key="project.id"
          class="portfolio-card"
          :class="'portfolio-card--' + group.id"
          :data-index="project.id"
          data-reveal
          :style="{ '--reveal-order': index }"
        >
          <RouteLink
            class="portfolio-card__main-link"
            :to="project.href"
            :aria-label="`查看项目：${project.title}`"
          ><span class="project-link-label">{{ project.title }}</span></RouteLink>
          <div class="portfolio-card__content">
            <div class="portfolio-card__body">
              <span class="portfolio-card__type">
                <component
                  :is="project.icon"
                  class="portfolio-card__type-icon"
                  :size="16"
                  :stroke-width="1.75"
                  aria-hidden="true"
                />
                {{ project.type }}
              </span>
              <h3>{{ project.title }} <ArrowRight class="project-link-icon" :size="19" aria-hidden="true" /></h3>
              <p>{{ project.description }}</p>
            </div>
            <div class="portfolio-card__tags" aria-label="相关技术">
              <span v-for="tag in project.tags" :key="tag">{{ tag }}</span>
            </div>
          </div>
          <div class="portfolio-card__media portfolio-card__media--image">
            <img
              :src="project.image"
              :srcset="`${project.image640} 640w, ${project.image} 960w`"
              sizes="(max-width: 719px) calc(100vw - 5rem), 22rem"
              :alt="project.imageAlt"
              :width="project.imageWidth"
              :height="project.imageHeight"
              :loading="project.eager ? 'eager' : 'lazy'"
              :fetchpriority="project.eager ? 'high' : undefined"
              decoding="async"
            />
            <button
              class="portfolio-card__preview-button"
              type="button"
              :aria-label="`放大查看${project.imageAlt}`"
              aria-haspopup="dialog"
              @click="openPreview(project)"
            >
              <span><Maximize2 :size="17" :stroke-width="1.75" aria-hidden="true" /></span>
            </button>
          </div>
        </article>
      </div>
    </section>
  </div>

  <Teleport v-if="activePreview" to="body">
    <dialog
      ref="preview"
      class="project-preview"
      aria-labelledby="preview-title"
      @click.self="preview?.close()"
      @close="activePreview = undefined"
    >
      <section class="project-preview__dialog">
        <header class="project-preview__header">
          <h2 id="preview-title">{{ activePreview.title }}</h2>
          <button type="button" class="project-preview__zoom"
            :aria-label="zoomed ? '适应窗口' : '放大图片'" @click="zoomed = !zoomed">
            <ZoomOut v-if="zoomed" :size="19" /><ZoomIn v-else :size="19" />
          </button>
          <button type="button" class="project-preview__close" aria-label="关闭大图预览"
            autofocus @click="preview?.close()"><X :size="20" /></button>
        </header>
        <div class="project-preview__canvas" :class="{ zoomed }" tabindex="0">
          <img :src="activePreview.fullImage" :alt="activePreview.imageAlt" decoding="async"
            @click="zoomed = !zoomed" />
        </div>
        <p class="project-preview__abstract">{{ activePreview.abstract }}</p>
      </section>
    </dialog>
  </Teleport>
</template>
