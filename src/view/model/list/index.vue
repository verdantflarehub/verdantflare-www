<script setup>
import CatalogData from "../../CatalogData.vue";
import Icon from "../../Icon.vue";
import { models } from "../../../catalog/public";
import { tCategory, tModelName, tModelSummary, tProvider } from "../i18n";
import { hubHref } from "../../../config/external";
import { isOriginalChinese } from "../../../catalog/localize";
import ProviderLogo from "../ProviderLogo.vue";

const props = defineProps({ locale: { type: String, default: "zh" } });
const t = (zh, en) => (props.locale === "en" ? en : zh);
</script>

<template>
  <main class="wrap inner">
    <div class="row titlebar">
      <div>
        <h1>{{ t("公开模型目录", "Model catalog") }}</h1>
        <p class="lead">
          {{ t("先了解用途，调用权限和费用请在 Hub 确认。", "Explore use cases. Confirm access and pricing in Hub.") }}
        </p>
      </div>
      <a
        class="btn"
        :href="hubHref('/api/models', { entry: 'public-models' })"
        target="_blank"
        rel="noopener noreferrer"
        >{{ t("前往 Hub 查看模型", "View models in Hub") }}<Icon name="next"
      /></a>
    </div>
    <CatalogData
      :available="!!models.length"
      :empty="t('暂无已公开模型。', 'No models have been published yet.')"
      :locale="locale"
    >
      <div class="lines">
        <a v-for="model in models" :key="model.id" :href="'/models/' + encodeURIComponent(model.id)" class="entry">
          <span class="name flex">
            <ProviderLogo :url="model.providerIconUrl" :name="model.provider" />
            <span
              ><strong>{{ tModelName(model, locale) }}</strong
              ><small>{{ tProvider(model.provider, locale) }}</small></span
            >
          </span>
          <span>{{ model.categories.map((c) => tCategory(c, locale)).join(t("、", ", ")) }}</span>
          <p :lang="isOriginalChinese(tModelSummary(model, locale), locale) ? 'zh-CN' : undefined">
            {{ tModelSummary(model, locale)
            }}<small class="original" v-if="isOriginalChinese(tModelSummary(model, locale), locale)" lang="en"
              >Original in Chinese</small
            >
          </p>
          <span class="link">{{ t("查看详情", "View details") }}<Icon name="arrow" /></span>
        </a>
      </div>
    </CatalogData>
  </main>
</template>
