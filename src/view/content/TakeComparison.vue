<script setup>
import { computed, ref } from "vue";
import { illustration } from "./artwork";
const props = defineProps({ locale: String });
const t = (zh, en) => (props.locale === "en" ? en : zh);
const chosen = ref(true);
const aText = computed(() => t("近景 A · 伞变黑了", "A · The umbrella turned black"));
const bText = computed(() => t("近景 B · 保留红伞", "B · Still red"));
</script>

<template>
  <section class="cut" id="compare">
    <div class="row tale">
      <div>
        <h2>{{ t("下一镜，从这一帧开始。", "This frame starts the next shot.") }}</h2>
        <p>{{ t("镜头再近一点，红伞别变。", "Move in closer. Keep the red umbrella.") }}</p>
      </div>
      <div class="switch" role="group" :aria-label="t('对照近景', 'Compare takes')">
        <button type="button" :aria-pressed="!chosen" @click="chosen = false">{{ t("近景 A", "Take A") }}</button>
        <button type="button" :aria-pressed="chosen" @click="chosen = true">{{ t("近景 B", "Take B") }}</button>
      </div>
    </div>
    <div class="comparison">
      <div class="photo">
        <img loading="lazy" :src="illustration(chosen ? 'cut' : 'black')" :alt="chosen ? bText : aText" />
      </div>
      <div class="compare-side">
        <figure
          v-for="[id, label] in [
            ['wide', t('参考 · 站台远景', 'Reference · The platform')],
            [chosen ? 'black' : 'cut', chosen ? aText : bText],
          ]"
          :key="id"
        >
          <figcaption>{{ label }}</figcaption>
          <div class="photo"><img loading="lazy" :src="illustration(id)" :alt="label" /></div>
        </figure>
      </div>
    </div>
    <div class="choice" aria-live="polite">
      <strong>{{ chosen ? t("采用 B", "Selected B") : t("对照 A", "Viewing A") }}</strong>
      <span>{{
        chosen
          ? t("景别更近，仍是原来的红伞。", "A closer shot, with the same red umbrella.")
          : t("伞变黑了。团队采用的仍是 B。", "The umbrella turned black. The team kept B.")
      }}</span>
    </div>
    <div class="meta">
      <span>{{ t("镜头 07", "Shot 07") }}</span
      ><span>{{ t("参考：站台远景", "Source: platform wide shot") }}</span
      ><span>{{ t("下一镜：沿用红伞造型", "Next shot: keep the red umbrella") }}</span>
    </div>
  </section>
</template>
