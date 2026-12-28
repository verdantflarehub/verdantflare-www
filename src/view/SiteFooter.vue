<script setup>
import { filmHref } from "./content/filmNavigation";
import { computed } from "vue";
const props = defineProps({ film: String, locale: String });
const t = (zh, en) => (props.locale === "en" ? en : zh);

const groups = computed(() => [
  [
    t("解决方案", "Solutions"),
    [
      ["/solutions/video", t("视频制作", "Video production")],
      ["/solutions/creator", t("个人创作", "Creators")],
      ["/solutions/enterprise", t("团队部署", "Team deployment")],
    ],
  ],
  [
    t("公开目录", "Catalogs"),
    [
      ["/models", t("模型目录", "Model catalog")],
      ["/apps", t("应用目录", "App catalog")],
      [filmHref("markets", props.film), t("三类市场", "Markets")],
    ],
  ],
  [
    t("使用青焰", "Resources"),
    [
      ["/developers", t("开发者", "Developers")],
      ["/docs", t("使用文档", "Documentation")],
      ["/pricing", t("费用说明", "Pricing")],
    ],
  ],
  [
    t("关于", "About"),
    [
      ["/contact", t("联系团队", "Contact")],
      ["/terms", t("服务条款", "Terms")],
      ["/privacy", t("隐私政策", "Privacy")],
    ],
  ],
]);
</script>

<template>
  <footer>
    <div class="wrap">
      <div class="footgrid">
        <div>
          <a :href="filmHref('home', film)" class="brand" :aria-label="t('青焰首页', 'VerdantFlare home')">
            <img src="/brand/verdantflare-logo.png" alt="" />
            <span class="desktop">VerdantFlare</span><span class="phone">{{ t("青焰", "VF") }}</span>
          </a>
          <p>Film AI OS</p>
          <p>{{ t("一部电影的完成，是一个数字世界的开始。", "Every finished film is the beginning of a digital world.") }}</p>
        </div>
        <div v-for="[title, links] in groups" :key="title">
          <h3>{{ title }}</h3>
          <a v-for="[path, label] in links" :key="path" :href="path">{{ label }}</a>
        </div>
      </div>
      <div class="row endline">
        <span>© VerdantFlare</span><a :href="filmHref('home', film)">{{ t("返回首页", "Home") }}</a>
      </div>
    </div>
  </footer>
</template>
