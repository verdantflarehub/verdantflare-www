<script setup>
import { still } from "./artwork";

defineProps({ film: Object, image: String, picked: String });
</script>

<template>
  <template v-if="!image">
    <Transition name="shot">
      <div :key="film.id" :class="['cel', 'on', film.id]" :style="film.focus">
        <img :src="still(film.frames[0])" :alt="film.alt" fetchpriority="high" />
      </div>
    </Transition>
    <div class="wings lit" :class="{ eyes: film.id === 'memory' }" aria-hidden="true">
      <div v-for="(pos, i) in film.angles" :key="i" class="slit">
        <picture>
          <source media="(min-width:701px) and (min-aspect-ratio:5/4)" :srcset="still(film.frames[i + 1])" />
          <img :style="{ objectPosition: pos + '% 50%' }" :src="still(film.frames[0])" alt="" />
        </picture>
      </div>
    </div>
  </template>

  <div v-else class="scene" aria-hidden="true">
    <Transition name="still">
      <img
        :key="picked || image"
        :data-still="picked || undefined"
        :src="still(picked || image)"
        fetchpriority="high"
        alt=""
      />
    </Transition>
  </div>
</template>
