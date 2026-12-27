<script setup>
import { filmHref } from "./content/filmNavigation";
import { computed, onMounted, onUnmounted, ref } from "vue";
import { hubHref, loginHref } from "../config/external";
import Icon from "./Icon.vue";

const props = defineProps({ film: String, home: Boolean, locale: String, signedIn: Boolean, active: String });
defineEmits(["toggleLocale", "navigate"]);
const t = (zh, en) => (props.locale === "en" ? en : zh);
const chapters = computed(() => [
  ["showcase", t("作品展映", "Works")],
  ["how", t("创作方式", "Creative Process")],
  ["assets", t("数字世界", "Digital World")],
  ["system", "Film AI OS"],
  ["markets", t("三类市场", "Markets")],
]);

const menu = ref(false);
const trigger = ref(null);
const drawer = ref(null);
function dismiss(event) {
  if (!menu.value) return;
  if (event.key === "Escape") {
    menu.value = false;
    trigger.value.focus({ preventScroll: true });
  } else if (!event.key && !drawer.value.contains(event.target) && !trigger.value.contains(event.target)) {
    menu.value = false;
  }
}
const breakpoint = window.matchMedia("(min-width: 1141px)");
const close = () => {
  menu.value = false;
};
onMounted(() => {
  document.addEventListener("keydown", dismiss);
  document.addEventListener("pointerdown", dismiss);
  document.addEventListener("focusin", dismiss);
  breakpoint.addEventListener("change", close);
});
onUnmounted(() => {
  document.removeEventListener("keydown", dismiss);
  document.removeEventListener("pointerdown", dismiss);
  document.removeEventListener("focusin", dismiss);
  breakpoint.removeEventListener("change", close);
});
</script>

<template>
  <header :class="{ overlay: home }">
    <div class="bar row wrap">
      <a
        :href="filmHref('home', film)"
        class="brand"
        @click="$emit('navigate', 'showcase', $event)"
        :aria-label="t('青焰首页', 'VerdantFlare home')"
      >
        <img src="/brand/verdantflare-logo.png" alt="" />
        <span v-if="home" class="wordmark">Verdant<span>Flare</span></span>
        <template v-else
          ><span class="desktop">VerdantFlare</span><span class="phone">{{ t("青焰", "VF") }}</span></template
        >
      </a>
      <nav class="nav" :aria-label="t('主导航', 'Navigation')">
        <a
          v-for="[id, title] in chapters"
          :key="id"
          :href="filmHref(id, film)"
          @click="$emit('navigate', id, $event)"
          :aria-current="id === active ? 'page' : undefined"
          >{{ title }}</a
        >
      </nav>
      <div class="tools">
        <button class="control" type="button" :aria-label="t('English', '中文')" @click="$emit('toggleLocale')">
          {{ t("EN", "中文") }}
        </button>
        <a class="login" :href="signedIn ? hubHref('/', { entry: 'header-login' }) : loginHref('header-login')">{{
          signedIn ? t("进入 Hub", "Open Hub") : t("登录", "Sign in")
        }}</a>
        <button
          ref="trigger"
          type="button"
          class="menu burger"
          aria-controls="drawer"
          :aria-label="t('导航菜单', 'Navigation')"
          :aria-expanded="menu"
          @click="menu = !menu"
        >
          <Icon :name="menu ? 'close' : 'menu'" />
        </button>
      </div>
    </div>
    <nav id="drawer" ref="drawer" class="drawer" :aria-label="t('主导航', 'Navigation')" :hidden="!menu" @click="close">
      <a
        v-for="[id, title] in chapters"
        :key="id"
        :href="filmHref(id, film)"
        @click="$emit('navigate', id, $event)"
        :aria-current="id === active ? 'page' : undefined"
        >{{ title }}</a
      >
    </nav>
  </header>
</template>
