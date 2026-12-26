<script setup>
import { computed } from "vue";
import { getModelById } from "../../../catalog/public";
import { hubHref } from "../../../config/external";
import { tCategory, tMarket, tModelName, tModelSummary } from "../i18n";
import { isOriginalChinese, localizeCatalog } from "../../../catalog/localize";
import CatalogData from "../../CatalogData.vue";
import Icon from "../../Icon.vue";
import { illustration } from "../../content/artwork";

const props = defineProps({ modelId: String, locale: { type: String, default: "zh" } });
const model = computed(() => getModelById(props.modelId));
const text = computed(() => (key) => tMarket(props.locale, key));
const summary = computed(() => (model.value ? tModelSummary(model.value, props.locale) : ""));
const translated = (field, value) => localizeCatalog(field, value, props.locale);
const hasOriginalChinese = computed(
  () =>
    model.value &&
    [
      summary.value,
      translated("modelSpec", model.value.context),
      translated("modelSpec", model.value.maxInput),
      translated("modelSpec", model.value.maxOutput),
      translated("modelPrice", model.value.inputPrice),
      translated("modelPrice", model.value.outputPrice),
      translated("modelPrice", model.value.cachePrice),
      translated("modelPriceUnit", model.value.priceUnit),
    ].some((value) => isOriginalChinese(value, props.locale)),
);
const t = (zh, en) => (props.locale === "en" ? en : zh);
const specs = computed(() =>
  [
    ["context", model.value.context],
    ["maxInputDetail", model.value.maxInput],
    ["maxOutputDetail", model.value.maxOutput],
  ].filter(([, value]) => value),
);
const quotes = computed(() =>
  [
    ["input", model.value.inputPrice],
    ["output", model.value.outputPrice],
    ["cache", model.value.cachePrice],
  ].filter(([, value]) => value),
);
</script>

<template>
  <main class="wrap inner">
    <a class="link back" href="/models"><Icon name="back" />{{ t("返回目录", "Back to catalog") }}</a>
    <CatalogData :available="!!model" :locale="locale">
      <div class="split detail">
        <div>
          <h1>{{ tModelName(model, locale) }}</h1>
          <p class="lead" :lang="isOriginalChinese(summary, locale) ? 'zh-CN' : undefined">{{ summary }}</p>
          <p class="hint">
            {{ [model.provider, ...model.categories.map((c) => tCategory(c, locale))].filter(Boolean).join(" · ") }}
          </p>
          <p class="hint">{{ model.id }}</p>
          <p class="hint" v-if="hasOriginalChinese">{{ text("originalChinese") }}</p>
        </div>
        <div class="photo"><img :src="illustration('models')" alt="" /></div>
      </div>
      <div class="lines">
        <section class="line">
          <h2>{{ t("可用条件", "Availability") }}</h2>
          <p>
            {{
              t(
                "在 Hub 核对模型范围、API Key 和余额。公开展示不代表已获调用权限。",
                "Check scope, key and balance in Hub. A listing does not grant API access.",
              )
            }}
          </p>
        </section>
        <section class="line" v-if="specs.length">
          <h2>{{ text("modelData") }}</h2>
          <dl class="facts">
            <div v-for="[key, value] in specs" :key="key">
              <dt>{{ text(key) }}</dt>
              <dd>{{ translated("modelSpec", value) }}</dd>
            </div>
          </dl>
        </section>

        <section class="line">
          <h2>{{ text("publicQuote") }}</h2>
          <div class="line-body" v-if="quotes.length">
            <dl class="facts">
              <div v-for="[key, value] in quotes" :key="key">
                <dt>{{ text(key) }}</dt>
                <dd>{{ translated("modelPrice", value) }} {{ translated("modelPriceUnit", model.priceUnit) }}</dd>
              </div>
            </dl>
            <p class="hint">{{ text("quoteDisclaimer") }}</p>
          </div>
          <p v-else>{{ t("未公布，请在调用前核对。", "Not published. Check before use.") }}</p>
        </section>
      </div>
      <div class="actions">
        <a
          class="btn"
          :href="hubHref('/api/models', { model: model.id, entry: 'model-detail' })"
          target="_blank"
          rel="noopener noreferrer"
          >{{ text("detailAccess") }}<Icon name="next"
        /></a>
        <a class="link" href="/developers#steps">{{ t("查看接入步骤", "See API steps") }}<Icon name="arrow" /></a>
      </div>
    </CatalogData>
  </main>
</template>
