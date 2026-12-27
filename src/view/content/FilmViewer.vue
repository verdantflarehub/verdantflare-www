<script setup>
import { computed, nextTick, onBeforeUnmount, ref } from "vue";
import Icon from "../Icon.vue";

const props = defineProps({ locale: String });
const t = (zh, en) => (props.locale === "en" ? en : zh);
const screen = ref(null);
const player = ref(null);
const item = ref(null);
const failed = ref(false);
const frame = computed(() => item.value?.gallery?.[item.value.index]);

function step(offset) {
  const media = item.value;
  if (!media?.gallery) return;
  const count = media.gallery.length;
  media.index = (media.index + offset + count) % count;
  failed.value = false;
}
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
  if (media.url) play();
  window.addEventListener("pagehide", close);
  window.addEventListener("popstate", close);
}
onBeforeUnmount(close);
defineExpose({ open });
</script>

<template>
  <dialog
    ref="screen"
    class="screen"
    :class="{ 'story-viewer': frame }"
    :aria-labelledby="frame ? undefined : 'screen-title'"
    :aria-label="frame?.title"
    @keydown.left="step(-1)"
    @keydown.right="step(1)"
    @cancel.prevent="close"
    @click.self="close"
  >
    <template v-if="frame">
      <img v-if="!failed" :src="frame.image" :alt="frame.title" @click="close" @error="failed = true" />
      <p v-else role="alert">{{ t("图片不可用", "Image unavailable") }} · {{ frame.title }}</p>
      <small aria-live="polite">{{ frame.title }}</small>
      <div class="story-controls">
        <button type="button" @click="step(-1)">{{ t("上一张", "Previous") }}</button>
        <button type="button" autofocus @click="close">{{ t("关闭", "Close") }}</button>
        <button type="button" @click="step(1)">{{ t("下一张", "Next") }}</button>
      </div>
    </template>
    <template v-else-if="item">
      <div class="row">
        <b id="screen-title">{{ item.title }}</b>
        <button type="button" autofocus :aria-label="t('关闭', 'Close')" @click="close"><Icon name="close" /></button>
      </div>
      <video
        v-if="item.url"
        ref="player"
        :hidden="failed"
        :poster="item.image"
        controls
        playsinline
        preload="none"
        @error="failed = true"
      ></video>
      <img v-else-if="!failed" :src="item.image" :alt="item.title" @error="failed = true" />
      <div v-if="failed" role="alert">
        <p>
          {{
            item.url ? t("暂时无法播放这部作品。", "This film is unavailable.") : t("图片不可用", "Image unavailable")
          }}
        </p>
        <div class="actions">
          <button type="button" class="btn" @click="item.url ? play() : (failed = false)">
            {{ t("重试", "Retry") }}
          </button>
          <a v-if="item.url" :href="item.storyHref" class="link" @click="close">{{
            t("看创作故事", "Explore the story")
          }}</a>
        </div>
      </div>
    </template>
  </dialog>
</template>
