<script setup lang="ts">
import { nextTick, ref, watch } from "vue";
import { usePage } from "vuepress/client";
import { ArrowRight, Eye, EyeOff, LockKeyhole } from "@lucide/vue";

defineProps<{ hint?: string; showTitle?: boolean; full?: boolean }>();
const emit = defineEmits<{ verify: [password: string, remember: boolean] }>();
const page = usePage();
const input = ref<HTMLInputElement>();
const password = ref("");
const visible = ref(false);
const remember = ref(false);
const error = ref("");

watch(() => page.value.path, () => {
  password.value = error.value = "";
  remember.value = visible.value = false;
});

async function verify() {
  const field = input.value;
  if (!field) return;
  if (!password.value) {
    error.value = "请先输入密码";
  } else {
    // Theme Hope 校验成功后会卸载表单，失败时保留输入供修改。
    emit("verify", password.value, remember.value);
    await nextTick();
    if (!field.isConnected) return;
    error.value = "密码不正确，请重新输入";
  }
  field.focus();
  field.select();
}
</script>

<template>
  <section class="vp-decrypt-layer">
    <form class="access" @submit.prevent="verify" aria-labelledby="access-title">
      <div class="access-note"><LockKeyhole :size="17" />{{ showTitle ? '受保护的文章' : '访问本站' }}</div>
      <h1 id="access-title">{{ showTitle ? page.title : '请输入访问密码' }}</h1>
      <p v-if="hint">{{ hint }}</p>
      <label for="access-password">访问密码</label>
      <div class="field" :class="{ invalid: error }">
        <input id="access-password" ref="input" v-model="password" :type="visible ? 'text' : 'password'"
          autocomplete="current-password" autocapitalize="off" :spellcheck="false" enterkeyhint="go"
          placeholder="请输入密码" :aria-invalid="!!error" aria-describedby="access-error"
          @input="error = ''" />
        <button type="button" :aria-label="visible ? '隐藏密码' : '显示密码'"
          @mousedown.prevent @click="visible = !visible">
          <EyeOff v-if="visible" :size="19" /><Eye v-else :size="19" />
        </button>
      </div>
      <div id="access-error" role="alert">{{ error }}</div>
      <label class="remember"><input v-model="remember" type="checkbox" /> 在此设备上记住密码</label>
      <button class="submit" type="submit">解锁{{ showTitle ? '文章' : '网站' }}<ArrowRight :size="17" /></button>
    </form>
  </section>
</template>

<style scoped>
.vp-decrypt-layer {
  display: grid;
  place-items: center;
  min-height: calc(88svh - var(--navbar-height));
  box-sizing: border-box;
  padding: 2rem 1rem;
  background: radial-gradient(ellipse at center, color-mix(in srgb, var(--blue) 5%, transparent), transparent 70%);
}
.access {
  width: min(100%, 26rem);
  box-sizing: border-box;
  padding: clamp(1.4rem, 4vw, 2.25rem);
  border: 1px solid var(--rule);
  border-radius: 1.15rem;
  background: var(--vp-c-bg);
  box-shadow: 0 16px 54px #0b234311, 0 3px 8px #0b234306;
  color: var(--ink);
  font: .9rem/1.6 var(--ui-font);
  animation: appear .32s var(--weiser-motion-ease);
}
.access-note, .field, .remember, button { display: flex; align-items: center; gap: .5rem; }
.access-note { font-size: .83rem; color: var(--vp-c-accent); font-weight: 600; }
h1 { font: 700 1.55rem/1.42 var(--ui-font); margin: .65rem 0 1.6rem; overflow-wrap: anywhere; }
p, .remember { color: var(--secondary); }
.field {
  margin-top: .45rem;
  border: 1px solid color-mix(in srgb, var(--secondary) 33%, transparent);
  border-radius: .6rem;
  overflow: hidden;
  transition: box-shadow .18s, border-color .18s;
}
.field:focus-within { border-color: var(--vp-c-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--vp-c-accent) 13%, transparent); }
.access { --access-error: #ba3434; }
:global([data-theme="dark"] .access) { --access-error: #ff9595; }
.field.invalid { border-color: var(--access-error); }
.field input {
  background: transparent;
  padding: .7rem 0 .7rem .85rem;
  font: 1rem/1.5 var(--ui-font);
  border: 0;
  outline: none;
  color: inherit;
  min-width: 0;
  flex: 1;
}
input::-ms-reveal { display: none; }
button, .remember, .remember input { cursor: pointer; }
button { justify-content: center; background: transparent; font: inherit; border: 0; color: var(--secondary); }
.field button { width: 2.9rem; height: 2.9rem; outline-offset: -4px; }
.field button:hover { color: var(--vp-c-accent); }
#access-error { min-height: 1.7rem; color: var(--access-error); font-size: .82rem; padding-top: .15rem; }
.remember { width: fit-content; font-size: .85rem; }
.remember input { margin: 0; width: 1rem; height: 1rem; accent-color: var(--vp-c-accent); }
.submit {
  width: 100%;
  margin-top: 1.35rem;
  height: 2.95rem;
  border-radius: .6rem;
  color: white;
  background: #205fc2;
  font-weight: 600;
  transition: filter .2s;
}
.submit:hover { filter: brightness(1.1); }
.submit svg { transition: transform .2s; }
.submit:hover svg { transform: translateX(3px); }
@keyframes appear { from { opacity: 0; transform: translateY(6px); } }
</style>
