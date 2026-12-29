<script setup lang="ts">
import { ref } from "vue";
import { ArrowUpRight, Check, Copy, X } from "@lucide/vue";

const dialog = ref<HTMLDialogElement>();
const wechat = "_weiser";
const message = ref("");
const copied = ref(false);

function show() {
  copied.value = false;
  message.value = "";
  dialog.value?.showModal();
}

async function copyWechat() {
  try {
    await navigator.clipboard.writeText(wechat);
    copied.value = true;
    message.value = "微信号已复制，添加时请注明来意。";
  } catch {
    message.value = "无法自动复制，请选中上方微信号手动复制。";
  }
}

defineExpose({ show });
</script>

<template>
  <dialog ref="dialog" aria-labelledby="contact-title" @click.self="dialog?.close()">
    <section>
      <header>
        <h2 id="contact-title">联系我</h2>
        <button type="button" aria-label="关闭联系方式" @click="dialog?.close()"><X :size="20" /></button>
      </header>
      <div class="contact-row">
        <span>微信</span><strong>{{ wechat }}</strong>
        <button type="button" aria-label="复制微信号" @click="copyWechat">
          <Check v-if="copied" :size="16" /><Copy v-else :size="16" />{{ copied ? "已复制" : "复制" }}
        </button>
      </div>
      <a class="contact-row" href="https://github.com/xwzbupt" target="_blank" rel="noopener noreferrer">
        <span>GitHub</span><strong>@xwzbupt</strong><ArrowUpRight :size="19" />
      </a>
      <p role="status">{{ message || "添加微信时请注明来意。" }}</p>
    </section>
  </dialog>
</template>

<style scoped>
dialog {
  width: min(26rem, 90vw);
  border: 1px solid var(--rule);
  border-radius: 1.1rem;
  padding: 0;
  color: var(--ink);
  background: var(--vp-c-bg);
  box-shadow: 0 24px 100px #06183b38;
  font: 1rem/1.55 var(--ui-font);
}
dialog::backdrop { background: #0d22455c; backdrop-filter: blur(5px); }
section { padding: 1.5rem; }
header, .contact-row, button { display: flex; align-items: center; }
header { justify-content: space-between; margin-bottom: 1rem; }
h2 { font: 700 1.4rem var(--ui-font); margin: 0; padding: 0; border: 0; }
button {
  background: transparent;
  padding: 0 .55rem;
  gap: .38rem;
  height: 2.5rem;
  border: 0;
  border-radius: .5rem;
  font: inherit;
  font-size: .88rem;
  cursor: pointer;
  color: inherit;
}
button:hover { background: color-mix(in srgb, var(--blue) 8%, transparent); }
.contact-row {
  min-height: 3.9rem;
  border-top: 1px solid var(--rule);
  color: inherit;
  text-decoration: none;
}
.contact-row span { width: 4.3rem; color: var(--secondary); font-size: .92rem; }
strong { user-select: all; margin-right: auto; font-weight: 600; }
a:hover, .contact-row button, .contact-row > svg { color: var(--blue); }
.contact-row > svg { margin-right: .55rem; }
p { margin: .6rem 0 0; font-size: .84rem; color: var(--secondary); }
</style>
