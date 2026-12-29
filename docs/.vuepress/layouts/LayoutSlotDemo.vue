<script setup lang="ts">
import Layout from "./ArticleLayout.vue";
import { Heart, MessagesSquare } from "@lucide/vue";
import { nextTick, onBeforeUnmount, onMounted, ref } from "vue";

type RewardKind = "support" | "community";

const activeReward = ref<RewardKind>();
const mounted = ref(false);
const activeTrigger = ref<HTMLElement>();
const isCompactPopup = ref(false);
const popupStyle = ref<Record<string, string>>({});

let closeTimer: ReturnType<typeof setTimeout> | undefined;

const rewardContent: Record<
  RewardKind,
  { title: string; description: string; image: string; alt: string }
> = {
  support: {
    title: "支持我",
    description: "如果本站内容对你有帮助，感谢你的支持。",
    image: "/reward-code.png",
    alt: "支持 Weiser 的赞赏码",
  },
  community: {
    title: "交流圈",
    description: "扫码加入交流圈，一起讨论学习、技术与交易。",
    image: "/wechat-code.png",
    alt: "Weiser 交流圈二维码",
  },
};

const useCompactPopup = (): boolean =>
  window.innerWidth < 1024 ||
  !window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const positionDesktopPopup = (trigger: HTMLElement): void => {
  const rect = trigger.getBoundingClientRect();
  const popupWidth = Math.min(300, window.innerWidth - 32);
  const popupHeight = Math.min(390, window.innerHeight - 32);
  const edge = 16;
  const gap = 14;

  let left = rect.left - popupWidth - gap;
  if (left < edge) left = rect.right + gap;
  left = Math.min(Math.max(edge, left), window.innerWidth - popupWidth - edge);

  const top = Math.min(
    Math.max(edge, rect.top + rect.height / 2 - popupHeight / 2),
    window.innerHeight - popupHeight - edge,
  );

  popupStyle.value = {
    left: `${left}px`,
    top: `${top}px`,
    width: `${popupWidth}px`,
  };
};

const cancelClose = (): void => {
  if (closeTimer) clearTimeout(closeTimer);
  closeTimer = undefined;
};

const closeReward = (): void => {
  cancelClose();
  activeReward.value = undefined;
  activeTrigger.value = undefined;
};

const openReward = async (
  kind: RewardKind,
  trigger: HTMLElement,
): Promise<void> => {
  cancelClose();
  activeReward.value = kind;
  activeTrigger.value = trigger;
  isCompactPopup.value = useCompactPopup();

  if (!isCompactPopup.value) {
    await nextTick();
    positionDesktopPopup(trigger);
  }
};

const scheduleClose = (): void => {
  if (isCompactPopup.value) return;
  cancelClose();
  closeTimer = setTimeout(closeReward, 220);
};

const handleClick = (
  kind: RewardKind,
  event: MouseEvent,
): void => {
  const trigger = event.currentTarget as HTMLElement;
  const compact = useCompactPopup();

  if (!compact) {
    if (kind === "support")
      window.open("https://weiser.fun/others/refund.html", "_blank");
    else void openReward(kind, trigger);
    return;
  }

  event.preventDefault();
  if (activeReward.value === kind) closeReward();
  else void openReward(kind, trigger);
};

const handleResize = (): void => {
  if (!activeReward.value || !activeTrigger.value) return;
  isCompactPopup.value = useCompactPopup();
  if (!isCompactPopup.value) positionDesktopPopup(activeTrigger.value);
};

const handleKeydown = (event: KeyboardEvent): void => {
  if (event.key === "Escape") closeReward();
};

onMounted(() => {
  mounted.value = true;
  window.addEventListener("resize", handleResize, { passive: true });
  window.addEventListener("keydown", handleKeydown);
});

onBeforeUnmount(() => {
  cancelClose();
  window.removeEventListener("resize", handleResize);
  window.removeEventListener("keydown", handleKeydown);
});

</script>

<template>
  <Layout>
    <template #tocAfter>
      <div class="reward-links">
          <!-- 按钮：支持我（点击跳转 + 悬停二维码） -->
          <div class="reward-btn">
            <button
              class="support-btn"
              type="button"
              aria-controls="reward-floating-popup"
              :aria-expanded="activeReward === 'support'"
              @mouseenter="!useCompactPopup() && openReward('support', $event.currentTarget as HTMLElement)"
              @mouseleave="scheduleClose"
              @focus="!useCompactPopup() && openReward('support', $event.currentTarget as HTMLElement)"
              @blur="scheduleClose"
              @click="handleClick('support', $event)"
            >
              <Heart :size="15" />支持我
            </button>
          </div>

          <!-- 按钮：交流圈（仅二维码，不跳转） -->
          <div class="reward-btn">
            <button
              class="support-btn"
              type="button"
              aria-controls="reward-floating-popup"
              :aria-expanded="activeReward === 'community'"
              @mouseenter="!useCompactPopup() && openReward('community', $event.currentTarget as HTMLElement)"
              @mouseleave="scheduleClose"
              @focus="!useCompactPopup() && openReward('community', $event.currentTarget as HTMLElement)"
              @blur="scheduleClose"
              @click="handleClick('community', $event)"
            >
              <MessagesSquare :size="15" />交流圈
            </button>
          </div>
      </div>
    </template>
  </Layout>

  <Teleport v-if="mounted" to="body">
    <Transition name="reward-fade">
      <div
        v-if="activeReward"
        class="reward-layer"
        :class="{ 'is-compact': isCompactPopup }"
        @click.self="closeReward"
      >
        <aside
          id="reward-floating-popup"
          class="reward-popup"
          :style="isCompactPopup ? undefined : popupStyle"
          role="dialog"
          :aria-label="rewardContent[activeReward].title"
          @mouseenter="cancelClose"
          @mouseleave="scheduleClose"
        >
          <button
            class="reward-popup__close"
            type="button"
            aria-label="关闭二维码"
            @click="closeReward"
          >
            ×
          </button>
          <strong>{{ rewardContent[activeReward].title }}</strong>
          <p>{{ rewardContent[activeReward].description }}</p>
          <img
            :src="rewardContent[activeReward].image"
            :alt="rewardContent[activeReward].alt"
          />
          <a
            v-if="activeReward === 'support'"
            href="https://weiser.fun/others/refund.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            查看支持说明
          </a>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.reward-links {
  display: flex;
  gap: .6rem;
  margin-top: 1.15rem;
  padding-top: 1rem;
  border-top: 1px solid var(--rule);
}
.support-btn {
  display: flex;
  align-items: center;
  gap: .35rem;
  padding: .48rem .65rem;
  border: 1px solid var(--rule);
  border-radius: .5rem;
  background: var(--vp-c-bg);
  color: var(--secondary);
  font: .82rem/1.4 var(--ui-font);
  cursor: pointer;
  transition: border-color .2s, color .2s;
}
.support-btn:is(:hover, :focus-visible, [aria-expanded="true"]) {
  color: var(--vp-c-accent);
  border-color: currentColor;
}
@media (max-width: 1179px) {
  .reward-links { margin: 0; padding: .6rem .9rem; }
  :global(#toc:has(.outline-toggle[aria-expanded="false"]) .reward-links) { display: none; }
}

.reward-layer {
  position: fixed;
  inset: 0;
  z-index: 400;
  pointer-events: none;
}

.reward-popup {
  position: fixed;
  box-sizing: border-box;
  padding: 1rem;
  border: 1px solid var(--vp-c-border);
  border-radius: 0.75rem;
  background: var(--vp-c-bg-elv);
  color: var(--vp-c-text);
  box-shadow: 0 16px 42px rgb(0 0 0 / 20%);
  text-align: center;
  pointer-events: auto;
}

.reward-popup strong {
  display: block;
  font-size: 1rem;
}

.reward-popup p {
  margin: 0.35rem 1.5rem 0.75rem;
  color: var(--vp-c-text-mute);
  font-size: 0.8rem;
  line-height: 1.55;
}

.reward-popup img {
  display: block;
  width: min(100%, 17rem);
  max-height: min(56vh, 17rem);
  margin: 0 auto;
  border: 0;
  border-radius: 6px;
  box-shadow: none;
  object-fit: contain;
}

.reward-popup a {
  display: inline-block;
  margin-top: 0.75rem;
  color: var(--vp-c-accent);
  font-size: 0.82rem;
  text-decoration: none;
}

.reward-popup__close {
  position: absolute;
  top: 0.35rem;
  right: 0.5rem;
  border: 0;
  background: transparent;
  color: var(--vp-c-text-mute);
  font-size: 1.35rem;
  line-height: 1;
  cursor: pointer;
}

.reward-layer.is-compact {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 1rem max(1rem, env(safe-area-inset-right))
    max(1rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));
  background: rgb(0 0 0 / 35%);
  pointer-events: auto;
}

.reward-layer.is-compact .reward-popup {
  position: relative;
  inset: auto;
  width: min(100%, 23rem);
  max-height: calc(100vh - 2rem);
  overflow-y: auto;
}

.reward-fade-enter-active,
.reward-fade-leave-active {
  transition: opacity 0.18s ease;
}

.reward-fade-enter-from,
.reward-fade-leave-to {
  opacity: 0;
}
</style>
