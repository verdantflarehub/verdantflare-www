<script setup>
import { computed } from "vue";
import { still } from "../content/artwork";
import ProviderLogo from "../model/ProviderLogo.vue";

const props = defineProps({ app: { type: Object, required: true } });
// Editorial stills illustrate VF's tools, never the output of a catalog API.
const artwork = {
  "image-mcp": "paper",
  "music-mcp": "idolCover",
  "video-mcp": "helmet",
  "speech-mcp": "boy",
  "world-mcp": "island",
  "world-mirror": "river",
  project: "desk",
  world: "ark",
  resources: "wall",
};
const frame = computed(() => (Object.hasOwn(artwork, props.app.id) ? artwork[props.app.id] : ""));
</script>

<template>
  <div class="photo app-art" :class="{ illustrated: frame }">
    <img v-if="frame" loading="lazy" :src="still(frame)" alt="" />
    <ProviderLogo :url="app.icon" :name="app.name" />
  </div>
</template>
