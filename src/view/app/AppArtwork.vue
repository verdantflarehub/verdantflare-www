<script setup>
import { computed } from "vue";
import { still } from "../content/artwork";
import ProviderLogo from "../model/ProviderLogo.vue";

const props = defineProps({ app: { type: Object, required: true } });
// Editorial covers, not screenshots or samples produced by the listed apps.
// Key by stable catalog ID so search, localization and detail views agree.
const artwork = {
  "image-mcp": "paper",
  "music-mcp": "idolCover",
  "video-mcp": "helmet",
  "speech-mcp": "boy",
  higgsfield: "cosmosCover",
  fal: "spark",
  google: "tower",
  chatgpt: "desk",
  grok: "rim",
  "image-face-fusion": "smile",
  "image-face-fusion-api": "mirror",
  "image-moss": "finder",
  "image-moss-api": "darkroom",
  "video-minimax-h3-fasth3": "cosmosCover",
  "video-minimax-h3-regenerate-2k": "river",
  "video-frame-interpolation": "dance",
  "video-depth-anything-api": "island",
  "video-minimax-h3-character-swap": "pop",
  "video-minimax-h3-singularity": "ark",
  "video-depth-anything": "tower",
  "world-mcp": "island",
  "world-mirror": "river",
  blender: "bubble",
  comfyui: "glow",
  project: "desk",
  world: "ark",
  resources: "wall",
  network: "rim",
  apimart: "tower",
  "google-flow": "cosmosCover",
  "image-sr": "finder",
  jimeng: "snow",
  midjourney: "island",
  "music-ace-step": "stage",
  "music-minimax-music3": "pop",
  "music-rvc": "spot",
  "music-uvr5": "dance",
  "music-yue2": "idolCover",
  photocraft: "print",
  "speech-cosyvoice3": "memoryCover",
  "speech-indextts2": "boy",
  tela: "river",
  tryon: "bubble",
  "video-engine-cluster": "ark",
  "video-lipsync": "mirror",
  "video-minimax-h3-motion-transfer": "dance",
  viewer: "wall",
  "world-3dgs": "island",
  "world-capture": "finder",
  "world-dlss5": "window",
  "world-stage-ue5": "stage",
};
const frame = computed(() => (Object.hasOwn(artwork, props.app.id) ? artwork[props.app.id] : "finder"));
</script>

<template>
  <div class="photo app-art">
    <img loading="lazy" :src="still(frame)" alt="" />
    <ProviderLogo :url="app.icon" :name="app.name" />
  </div>
</template>
