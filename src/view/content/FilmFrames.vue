<script setup>
import { still } from "./artwork";
defineProps({ shots: Array, locale: String });
defineEmits(["enlarge"]);
</script>

<template>
  <div class="frames">
    <figure v-for="[id, at, label] in shots" :key="id">
      <button
        type="button"
        :aria-label="(locale === 'en' ? 'Enlarge ' : '放大 · ') + label"
        @click="$emit('enlarge', { title: label, image: still(id) }, $event.currentTarget)"
      >
        <img loading="lazy" :src="still(id)" :alt="label" />
      </button>
      <figcaption>
        {{ label }}<time>{{ at }}</time>
      </figcaption>
    </figure>
  </div>
</template>
