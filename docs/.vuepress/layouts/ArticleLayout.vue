<script setup lang="ts">
import { Layout } from "vuepress-theme-hope/client";
import ArticleOutline from "../components/ArticleOutline.vue";
</script>

<template>
  <Layout>
    <template #toc="headings">
      <ArticleOutline v-if="headings.length" :headings="headings" />
    </template>
    <template v-if="$slots.tocAfter" #tocAfter><slot name="tocAfter" /></template>
  </Layout>
</template>
