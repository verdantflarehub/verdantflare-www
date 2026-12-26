<script setup>
import Icon from "../Icon.vue";
import { computed } from "vue";
import { legalDocuments } from "./legalDocuments";

const props = defineProps({
  document: { type: String, required: true },
  locale: { type: String, default: "zh" },
});

const content = computed(() => legalDocuments[props.document] || legalDocuments.terms);
const otherDocument = computed(() =>
  props.document === "privacy" ? { href: "/terms", label: "服务条款" } : { href: "/privacy", label: "隐私政策" },
);

const t = (zh, en) => (props.locale === "en" ? en : zh);
</script>

<template>
  <main class="wrap inner">
    <h1 lang="zh-CN">{{ content.title }}</h1>
    <p class="hint">
      {{ t("版本", "Version") }} {{ content.version }}　{{ t("生效日期", "Effective") }} {{ content.effectiveDate
      }}{{ t("", " · Original in Chinese") }}
    </p>
    <div class="actions">
      <a :href="otherDocument.href" class="link" lang="zh-CN">{{ otherDocument.label }}<Icon name="arrow" /></a>
      <a href="mailto:hello@verdantflarehub.com" class="link">hello@verdantflarehub.com<Icon name="next" /></a>
    </div>
    <div class="legal" lang="zh-CN">
      <aside aria-label="章节导航">
        <a v-for="(section, index) in content.sections" :key="section.title" :href="'#legal-section-' + (index + 1)">{{
          section.title
        }}</a>
      </aside>
      <article>
        <p>{{ content.introduction }}</p>
        <section v-for="(section, index) in content.sections" :key="section.title" :id="'legal-section-' + (index + 1)">
          <h2>{{ section.title }}</h2>
          <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
        </section>
      </article>
    </div>
  </main>
</template>
