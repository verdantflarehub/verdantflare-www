<script setup>
import { computed, ref } from "vue";
import { still } from "./artwork";
const props = defineProps({ locale: String });
const t = (zh, en) => (props.locale === "en" ? en : zh);
const showB = ref(true);
const aText = computed(() => t("A · 江边的孩子", "A · By the river"));
const bText = computed(() => t("B · 舷窗前的孩子", "B · At the window"));
</script>

<template>
  <section class="cut" id="compare">
    <div class="row tale">
      <div>
        <h2>{{ t("同一双眼睛，两个世界。", "Two worlds, one gaze.") }}</h2>
        <p>{{ t("从烟花亮起，到看见第一座浮岛。", "From the first firework to the first floating island.") }}</p>
      </div>
      <div class="switch" role="group" :aria-label="t('对照近景', 'Compare shots')">
        <button type="button" :aria-pressed="!showB" @click="showB = false">{{ t("镜头 A", "Shot A") }}</button>
        <button type="button" :aria-pressed="showB" @click="showB = true">{{ t("镜头 B", "Shot B") }}</button>
      </div>
    </div>
    <div class="comparison">
      <div class="photo">
        <img loading="lazy" :src="still(showB ? 'window' : 'boy')" :alt="showB ? bText : aText" />
      </div>
      <div class="compare-side">
        <figure
          v-for="[id, label] in [
            ['spark', t('转场 · 青色烟花', 'Cut · Firework')],
            [showB ? 'boy' : 'window', showB ? aText : bText],
          ]"
          :key="id"
        >
          <figcaption>{{ label }}</figcaption>
          <div class="photo"><img loading="lazy" :src="still(id)" :alt="label" /></div>
        </figure>
      </div>
    </div>
    <div class="choice" aria-live="polite">
      <strong>{{ showB ? bText : aText }}</strong>
      <span>{{
        showB
          ? t("头盔里，他正望着窗外的浮岛。", "Now in a helmet, he watches the islands drift by.")
          : t("江边，他说想去宇宙看看。", "On the riverbank, he says he wants to see the universe.")
      }}</span>
    </div>
    <div class="meta">
      <span>{{ t("青焰宣传片 · 科幻篇", "VerdantFlare · Sci-Fi") }}</span>
      <span>A　00:19.2</span>
      <span>B　00:49.7</span>
    </div>
  </section>
</template>
