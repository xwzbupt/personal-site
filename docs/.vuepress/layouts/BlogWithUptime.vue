<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref } from "vue";
import { usePageFrontmatter } from "vuepress/client";
import { Blog } from "vuepress-theme-hope/blog";
import { Shuffle } from "@lucide/vue";
import SiteUptime from "../components/SiteUptime.vue";
import lake from "../../life/assets/changsha-zhangjiajie/03-dongting-lake-mist-enhanced.webp";
import night from "../../life/assets/changsha-zhangjiajie/10-orange-isle-cbd-night-enhanced.webp";
import city from "../../life/assets/changsha-zhangjiajie/15-yuelu-overlook-city-enhanced.webp";

declare const __LAST_COMMIT_TIME__: string;

const frontmatter = usePageFrontmatter<{
  siteStartTime?: string;
  signature?: {
    english: string;
    author: string;
    authorEnglish: string;
    source: string;
  };
}>();
const lastCommitTime = __LAST_COMMIT_TIME__;

interface PicsumPhoto {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
}

const offlinePhotos = ["/sea.jpg", lake, night, city];
const currentBackground = ref("");
const coverRevision = ref(0);
const currentPhoto = ref<PicsumPhoto>();
const photoPool = ref<PicsumPhoto[]>([]);
const isChangingBackground = ref(false);
const footerReady = ref(false);

let request: AbortController | undefined;
let retryAfter = 0;

const updateHomeNavbar = (): void => {
  document.documentElement.classList.toggle(
    "weiser-home-scrolled",
    window.scrollY > 48,
  );
};

const preloadImage = (src: string, signal: AbortSignal): Promise<void> =>
  new Promise((resolve, reject) => {
    const image = new Image();
    const cancel = () => {
      image.src = "";
      reject(signal.reason);
    };
    signal.throwIfAborted();
    signal.addEventListener("abort", cancel, { once: true });
    image.src = src;
    image.decode().then(resolve, reject).finally(() => signal.removeEventListener("abort", cancel));
  });

const loadPhotoPool = async (signal: AbortSignal): Promise<void> => {
  const page = Math.floor(Math.random() * 8) + 1;
  const response = await fetch(
    `https://picsum.photos/v2/list?page=${page}&limit=100`,
    { signal },
  );

  if (!response.ok) throw new Error(`Picsum returned ${response.status}`);

  const photos = (await response.json()) as PicsumPhoto[];
  photoPool.value = photos.filter(
    ({ width, height }) => width >= 1600 && height >= 900 && width / height >= 1.5,
  );
};

// 直接打开首页时复用 head 发出的随机图片请求，站内返回首页时重新抽取。
const initialCover = () => {
  const preload = document.querySelector<HTMLLinkElement>("#random-cover");
  const src = preload?.href ?? `https://picsum.photos/seed/${Math.random().toString(36).slice(2)}/1920/1080.webp`;
  preload?.remove();
  return src;
};

const randomLandscape = async (signal: AbortSignal) => {
  if (photoPool.value.length < 2) await loadPhotoPool(signal);
  const candidates = photoPool.value.filter(({ id }) => id !== currentPhoto.value?.id);
  const photo = candidates[Math.floor(Math.random() * candidates.length)];
  if (!photo) throw new Error("No landscape photo");
  return photo;
};

const changeBackground = async (initial = false): Promise<void> => {
  if (isChangingBackground.value) return;
  request?.abort();
  const controller = new AbortController();
  request = controller;
  // 首屏慢网时尽早改用随机本地照片，手动换图时旧照片仍可见。
  const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(initial ? 950 : 3000)]);
  if (!initial) isChangingBackground.value = true;

  try {
    let src = "";
    let photo: PicsumPhoto | undefined;
    if (navigator.onLine && Date.now() >= retryAfter) {
      try {
        photo = initial ? undefined : await randomLandscape(signal);
        src = photo ? `https://picsum.photos/id/${photo.id}/1920/1080.webp` : initialCover();
        await preloadImage(src, signal);
      } catch {
        if (controller.signal.aborted) return;
        if (!initial || !signal.aborted) retryAfter = Date.now() + 30000;
        photo = undefined;
        src = "";
      }
    }
    if (!src) {
      const candidates = offlinePhotos.filter(url => url !== currentBackground.value);
      src = candidates[Math.floor(Math.random() * candidates.length)];
      await preloadImage(src, controller.signal);
    }
    if (controller.signal.aborted) return;
    if (currentBackground.value) coverRevision.value++;
    currentPhoto.value = photo;
    currentBackground.value = src;
    document.documentElement.style.removeProperty("--initial-cover");
  } catch (error) {
    if (!controller.signal.aborted) console.warn("首页背景暂时无法加载", error);
  } finally {
    if (!initial) isChangingBackground.value = false;
  }
};

onMounted(() => {
  document.documentElement.classList.add("weiser-blog-home");
  updateHomeNavbar();
  window.addEventListener("scroll", updateHomeNavbar, { passive: true });
  // 每次进入首页随机一次；之后仅由按钮触发更换，不设置定时器。
  void changeBackground(true);
  void nextTick(() => {
    footerReady.value = document.querySelector("#home-site-uptime") !== null;
  });
});

onBeforeUnmount(() => {
  document.documentElement.style.removeProperty("--initial-cover");
  window.removeEventListener("scroll", updateHomeNavbar);
  document.documentElement.classList.remove(
    "weiser-blog-home",
    "weiser-home-scrolled",
  );
  request?.abort();
});
</script>

<template>
  <Blog>
    <template #heroBg="{ style }">
      <Transition name="hero-background" type="transition">
        <div
          :key="coverRevision"
          class="vp-blog-mask weiser-hero-background"
          :style="[style, currentBackground ? { backgroundImage: `url('${currentBackground}')` } : null]"
        />
      </Transition>
    </template>

    <template #heroInfo="{ text, tagline }">
      <div class="vp-blog-hero-info">
        <h1 v-if="text" class="vp-blog-hero-title">{{ text }}</h1>
        <p v-if="tagline" class="vp-blog-hero-description">
          <span v-for="(line, index) in tagline.split(/(?<=[；。])/)" :key="index">{{ line }}</span>
        </p>
        <figure v-if="frontmatter.signature" class="hero-signature">
          <blockquote lang="en" :cite="frontmatter.signature.source">{{ frontmatter.signature.english }}</blockquote>
          <figcaption>
            <a :href="frontmatter.signature.source" target="_blank" rel="noopener noreferrer"
              title="《竞技场上的人》 · The Man in the Arena">
              {{ frontmatter.signature.author }}
              <span lang="en">{{ frontmatter.signature.authorEnglish }}</span>
            </a>
          </figcaption>
        </figure>
      </div>
      <div class="hero-background-controls">
        <button class="hero-background-button" type="button" :disabled="isChangingBackground"
          :aria-busy="isChangingBackground" aria-label="更换首页背景" @click="changeBackground()">
          <Shuffle :size="16" aria-hidden="true" />
          {{ isChangingBackground ? "正在更换" : "换一张背景" }}
        </button>
        <a v-if="currentPhoto" class="hero-background-credit" :href="currentPhoto.url"
          target="_blank" rel="noopener noreferrer">
          摄影：{{ currentPhoto.author }} · Unsplash
        </a>
      </div>
    </template>
  </Blog>

  <Teleport v-if="footerReady" to="#home-site-uptime">
    <SiteUptime
      :start-at="frontmatter.siteStartTime ?? '2022-05-02T09:18:36+08:00'"
      :last-commit-at="lastCommitTime"
    />
  </Teleport>
</template>
