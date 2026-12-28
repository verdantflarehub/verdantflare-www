<script setup>
import { nextTick, onBeforeUnmount, ref } from "vue";
import Icon from "../Icon.vue";

const props = defineProps({ locale: String });
const t = (zh, en) => (props.locale === "en" ? en : zh);
const screen = ref(null);
const player = ref(null);
const item = ref(null);
const failed = ref(false);
let opener;

function play() {
  failed.value = false;
  const video = player.value;
  video.src = item.value.url;
  video.play().catch((error) => {
    if (video !== player.value || !screen.value?.open) return;
    // A browser may require a second gesture on its own play control.
    if (error.name !== "NotAllowedError" && error.name !== "AbortError") failed.value = true;
  });
}

function stop() {
  const video = player.value;
  if (video) {
    video.pause();
    video.removeAttribute("src");
    video.load();
  }
  item.value = null;
}

function close() {
  stop();
  screen.value?.close();
  if (opener?.isConnected) opener.focus({ preventScroll: true });
  opener = null;
  window.removeEventListener("pagehide", close);
  window.removeEventListener("popstate", close);
}

async function open(media, button) {
  opener = button;
  failed.value = false;
  item.value = media;
  await nextTick();
  screen.value.showModal();
  play();
  window.addEventListener("pagehide", close);
  window.addEventListener("popstate", close);
}
onBeforeUnmount(close);
defineExpose({ open });
</script>

<template>
  <dialog ref="screen" class="screen" aria-labelledby="screen-title" @cancel.prevent="close" @click.self="close">
    <template v-if="item">
      <div class="row">
        <b id="screen-title">{{ item.title }}</b>
        <a class="hd-link" :href="item.hdContact" title="hello@verdantflarehub.com">
          {{ t("联系 VF 获取高清版本", "Contact VF for HD") }}
        </a>
        <button type="button" autofocus :aria-label="t('关闭', 'Close')" @click="close"><Icon name="close" /></button>
      </div>
      <video
        ref="player"
        :hidden="failed"
        :poster="item.image"
        controls
        playsinline
        preload="none"
        @error="failed = true"
      ></video>
      <div v-if="failed" role="alert">
        <p>{{ t("暂时无法播放这部作品。", "This film is unavailable.") }}</p>
        <div class="actions">
          <button type="button" class="btn" @click="play">
            {{ t("重试", "Retry") }}
          </button>
          <a :href="item.storyHref" class="link" @click="close">{{ t("看创作故事", "Explore the story") }}</a>
        </div>
      </div>
    </template>
  </dialog>
</template>
