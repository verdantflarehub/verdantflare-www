<script setup>
import { catalogState, loadPublicCatalog } from "../catalog/public";
const props = defineProps({ locale: String, available: Boolean, empty: String });
const t = (zh, en) => (props.locale === "en" ? en : zh);
</script>
<template>
  <p v-if="catalogState.loading" class="empty" role="status">{{ t("正在读取公开目录…", "Loading the catalog…") }}</p>
  <div v-else-if="catalogState.error" class="empty">
    <p role="alert">{{ t("公开目录暂时无法读取，请重试。", "The public catalog is temporarily unavailable.") }}</p>
    <button type="button" class="btn" @click="loadPublicCatalog">{{ t("重新加载", "Try again") }}</button>
  </div>
  <p v-else-if="!available && empty" role="status" class="empty">{{ empty }}</p>
  <h1 v-else-if="!available">{{ t("暂时找不到这条资料。", "Listing unavailable.") }}</h1>
  <slot v-else />
</template>
