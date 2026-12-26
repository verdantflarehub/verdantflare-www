<script setup>
import { computed } from "vue";
import CatalogData from "../../CatalogData.vue";
import Icon from "../../Icon.vue";
import AppArtwork from "../AppArtwork.vue";
import { getAppById, getCategoryLabel, tAppMarket } from "../../../catalog/public";
import { hubHref } from "../../../config/external";
import { isOriginalChinese, localizeCatalog } from "../../../catalog/localize";
import { appListReturnHref } from "../../../catalog/appNavigation";

const props = defineProps({
  appId: String,
  locale: { type: String, default: "zh" },
  routeSearch: { type: String, default: "" },
});
const app = computed(() => getAppById(props.appId));
const text = computed(() => (key) => tAppMarket(props.locale, key));
const summary = computed(() => localizeCatalog("appSummary", app.value?.summary, props.locale));
const description = computed(() => localizeCatalog("appDescription", app.value?.description, props.locale));
const hasOriginalChinese = computed(
  () => isOriginalChinese(summary.value, props.locale) || isOriginalChinese(description.value, props.locale),
);
const returnHref = computed(() => appListReturnHref(props.appId, props.routeSearch));
const t = (zh, en) => (props.locale === "en" ? en : zh);
const requirements = computed(() =>
  [
    ["referenceMemory", app.value.stats.memory],
    ["referenceDisk", app.value.stats.disk],
    ["referenceCpu", app.value.stats.cpu],
    ["referenceGpu", app.value.stats.gpu],
  ].filter(([, value]) => value),
);
</script>

<template>
  <main class="wrap inner">
    <a class="link back" :href="returnHref"><Icon name="back" />{{ t("返回目录", "Back to catalog") }}</a>
    <CatalogData :locale="locale" :available="!!app">
      <div class="split detail">
        <div>
          <h1>{{ app.name }}</h1>
          <p class="lead" :lang="isOriginalChinese(summary, locale) ? 'zh-CN' : undefined">{{ summary }}</p>
          <p class="hint">
            {{ [getCategoryLabel(app.category, locale), app.developer, app.id].filter(Boolean).join(" · ") }}
          </p>
          <p v-if="hasOriginalChinese" class="hint">{{ text("originalChinese") }}</p>
        </div>
        <AppArtwork :app="app" />
      </div>
      <div class="lines">
        <section v-if="description && description !== summary" class="line">
          <h2>{{ text("about") }}</h2>
          <p :lang="isOriginalChinese(description, locale) ? 'zh-CN' : undefined">{{ description }}</p>
        </section>
        <section class="line">
          <h2>{{ t("运行条件", "Requirements") }}</h2>
          <div class="line-body">
            <p>
              {{
                t(
                  "Hub 展示应用资料，不提供在线试用。安装前请用 Studio 确认所关联 Station 的系统、显卡和存储是否满足要求。",
                  "Hub lists apps without online trials. Use Studio to check OS, GPU and storage requirements on the linked Station.",
                )
              }}
            </p>
            <dl v-if="requirements.length" class="facts">
              <div v-for="[key, value] in requirements" :key="key">
                <dt>{{ text(key) }}</dt>
                <dd>{{ value }}</dd>
              </div>
            </dl>
          </div>
        </section>
        <section class="line">
          <h2>{{ t("版本", "Version") }}</h2>
          <div class="line-body">
            <strong>{{ app.version || t("版本待公布", "Version not published") }}</strong>
            <p class="hint">{{ text("publicListingDisclaimer") }}</p>
          </div>
        </section>
      </div>
      <div class="actions">
        <a
          class="btn"
          :href="hubHref('/market/apps/' + encodeURIComponent(app.id), { entry: 'app-detail' })"
          target="_blank"
          rel="noopener noreferrer"
          >{{ text("accessInHub") }}<Icon name="next"
        /></a>
        <a class="link" href="/solutions/enterprise">{{ t("了解团队部署", "Team deployment") }}<Icon name="arrow" /></a>
      </div>
    </CatalogData>
  </main>
</template>
