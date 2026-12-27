<script setup>
import { computed } from "vue";
import Icon from "../Icon.vue";
import { hubHref } from "../../config/external";
import { still } from "./artwork";
import { pages } from "./pages";
import TakeComparison from "./TakeComparison.vue";

const props = defineProps({ page: String, locale: String });
const t = (zh, en) => (props.locale === "en" ? en : zh);
const content = computed(() => pages(t)[props.page]);
const headings = computed(() => content.value.title.split("|"));
</script>

<template>
  <main class="wrap inner">
    <section :class="{ split: content.feature }">
      <div>
        <h1>
          {{ headings[0] }}<template v-if="headings[1]"><br />{{ headings[1] }}</template>
        </h1>
        <p class="lead">{{ content.lead }}</p>
        <div v-if="content.feature" class="actions">
          <a :href="content.feature.href" class="btn">{{ content.feature.label }}</a>
          <a v-if="page === 'solution-enterprise'" href="/pricing" class="link">{{
            t("查看费用说明", "See pricing")
          }}</a>
        </div>
        <div v-else-if="page === 'developers'" class="actions">
          <a
            :href="hubHref('/api/models', { entry: 'developers-models' })"
            target="_blank"
            rel="noopener noreferrer"
            class="btn"
            >{{ t("前往 Hub 查看模型", "View models in Hub") }}<Icon name="next"
          /></a>
          <a href="/docs" class="link">{{ t("查看使用文档", "Documentation") }}<Icon name="arrow" /></a>
        </div>
        <template v-else-if="page === 'contact'">
          <div><span class="address">hello@verdantflarehub.com</span></div>
          <div class="actions">
            <a href="mailto:hello@verdantflarehub.com" class="btn"
              >{{ t("撰写邮件", "Write an email") }}<Icon name="next"
            /></a>
            <a href="/pricing" class="link">{{ t("查看费用说明", "See pricing") }}<Icon name="arrow" /></a>
          </div>
          <p class="hint">
            {{
              t(
                "如未打开邮件应用，可选取上方地址发送。请勿附上密钥或未授权素材。",
                "If your email app does not open, select the address above. Do not send keys or unlicensed assets.",
              )
            }}
          </p>
        </template>
      </div>
      <div v-if="content.feature" class="photo">
        <img :src="still(content.feature.image)" :alt="content.feature.alt" />
      </div>
    </section>

    <div v-if="content.shots" :class="page === 'solution-video' ? 'pair shots' : 'trio track'">
      <figure v-for="[id, caption] in content.shots" :key="id">
        <div class="photo"><img loading="lazy" :src="still(id)" :alt="caption" /></div>
        <figcaption>{{ caption }}</figcaption>
      </figure>
    </div>
    <div v-if="content.rows.length" class="lines" :id="page === 'developers' ? 'steps' : undefined">
      <div class="line" v-for="[title, desc, href, cta] in content.rows" :key="title">
        <h2>{{ title }}</h2>
        <p>{{ desc }}</p>
        <a v-if="href" :href="href" class="link">{{ cta }}<Icon name="arrow" /></a>
      </div>
    </div>

    <TakeComparison v-if="page === 'solution-video'" :locale="locale" />
    <div v-if="page === 'docs'" class="row banner">
      <h3>{{ t("还有其他问题？", "More questions?") }}</h3>
      <a href="/contact" class="btn">{{ t("联系团队", "Contact us") }}</a>
    </div>
  </main>
</template>
