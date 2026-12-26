<script setup>
import { computed } from "vue";
import { theme, toggleTheme } from "../theme";
import Icon from "./Icon.vue";

const props = defineProps({ locale: String });
const name = computed(() =>
  props.locale === "en" ? (theme.value === "dark" ? "Light" : "Dark") : theme.value === "dark" ? "浅色" : "深色",
);
</script>

<template>
  <button
    type="button"
    class="theme"
    :title="name"
    :aria-label="(locale === 'en' ? 'Switch to ' : '切换至') + name"
    @click="toggleTheme"
  >
    <Icon :name="theme === 'dark' ? 'sun' : 'moon'" /><span class="phone">{{ name }}</span>
  </button>
</template>
