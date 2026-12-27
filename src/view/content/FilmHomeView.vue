<script setup>
import { computed, nextTick, ref, watch } from "vue";
import { hubHref } from "../../config/external";
import { screenings } from "../../config/screenings";
import { filmHref } from "./filmNavigation";
import Icon from "../Icon.vue";
import ThemeButton from "../ThemeButton.vue";
import FilmFrames from "./FilmFrames.vue";
import FilmViewer from "./FilmViewer.vue";
import { films, markets } from "./films";
import { still } from "./artwork";

const props = defineProps({ locale: { type: String, default: "zh" }, section: String, selected: String });
const emit = defineEmits(["select"]);
const t = (zh, en) => (props.locale === "en" ? en : zh);
const list = computed(() => films(t));
const paths = { models: "/api/models", apps: "/market", skills: "/skills" };
const film = computed(() => list.value.find((f) => f.id === props.selected));
const nextFilm = computed(() => list.value[(list.value.indexOf(film.value) + 1) % list.value.length]);
const title = computed(() => film.value.title.split("|"));
const viewer = ref(null);
const storyTabs = ref(null);
const unavailable = ref([]);

// The labels change width with the language, viewport and loaded fonts.
watch(
  [storyTabs, () => props.selected],
  ([tabs], _, onCleanup) => {
    if (!tabs) return;
    const active = tabs.querySelector('[aria-pressed="true"]');
    const align = () => {
      tabs.style.setProperty("--start", active.offsetLeft + "px");
      tabs.style.setProperty("--length", active.offsetWidth + "px");
    };
    align();
    const sizes = new ResizeObserver(align);
    sizes.observe(tabs);
    for (const tab of tabs.children) sizes.observe(tab);
    onCleanup(() => sizes.disconnect());
  },
  { flush: "post" },
);

function select(id) {
  if (id !== props.selected) emit("select", id);
}

async function advance() {
  select(nextFilm.value.id);
  await nextTick();
  storyTabs.value.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
}

function inspectShot(index, opener) {
  const gallery = film.value.shots.map(([id, , title]) => ({ title, image: still(id) }));
  viewer.value.open({ gallery, index }, opener);
}

function navigateFilms(event, i) {
  const count = list.value.length;
  const next = { ArrowLeft: (i + count - 1) % count, ArrowRight: (i + 1) % count, Home: 0, End: count - 1 }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  event.currentTarget.parentElement.querySelectorAll(".film-tab")[next].focus({ preventScroll: true });
  select(list.value[next].id);
}

function watchFilm(f, opener) {
  viewer.value.open(
    {
      title: f.name + " · " + f.time,
      image: still(f.id + "Cover"),
      url: screenings[f.id],
      storyHref: filmHref("how", f.id),
    },
    opener,
  );
}
const watchLabel = (f) => t("看正片 · ", "Watch ") + f.name + " " + f.time;
const enlarge = (item, button) => viewer.value.open(item, button);
</script>

<template>
  <main tabindex="-1">
    <section v-if="section === 'showcase'" class="opening" id="home">
      <Transition name="shot">
        <div :key="film.id" :class="['cel', film.id]" :style="film.focus">
          <img :src="still(film.frames[0])" :alt="film.alt" fetchpriority="high" />
        </div>
      </Transition>
      <Transition name="angle">
        <div :key="film.id" class="wings" :class="{ eyes: film.id === 'memory' }" aria-hidden="true">
          <div v-for="(pos, i) in film.angles" :key="i" class="slit">
            <picture>
              <source media="(min-width:701px) and (min-aspect-ratio:5/4)" :srcset="still(film.frames[i + 1])" />
              <img
                src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
                :style="{ objectPosition: pos + '% 50%' }"
                alt=""
              />
            </picture>
          </div>
        </div>
      </Transition>
      <div class="titles">
        <h1 aria-live="polite" aria-atomic="true">
          <span :key="film.id" class="cue">{{ title[0] }}<br />{{ title[1] }}</span>
        </h1>
        <button
          v-if="screenings[film.id]"
          type="button"
          class="play"
          :aria-label="watchLabel(film)"
          @click="watchFilm(film, $event.currentTarget)"
        >
          <i aria-hidden="true"></i>{{ t("看正片", "Watch film") }} <time>{{ film.time }}</time>
        </button>
        <a v-else :href="filmHref('how', selected)" class="play story-link"
          ><Icon name="down" />{{ t("看创作故事", "Explore the story") }}</a
        >
      </div>
      <div class="takes" role="group" :aria-label="t('切换作品', 'Choose a film')">
        <ThemeButton :locale="locale" />
        <button
          v-for="(f, i) in list"
          :key="f.id"
          type="button"
          class="film-tab"
          :aria-pressed="selected === f.id"
          @click="select(f.id)"
          @keydown="navigateFilms($event, i)"
        >
          <b>0{{ i + 1 }}</b
          >{{ f.name }}
        </button>
        <a :href="filmHref('how', selected)" :aria-label="t('创作方式', 'Creative Process')"><Icon name="down" /></a>
      </div>
    </section>
    <section v-else-if="section === 'how'" class="film-reading" id="how">
      <div class="story-page">
        <div class="story-head">
          <h1>{{ t("创作方式", "Creative Process") }}</h1>
          <div ref="storyTabs" class="story-tabs" role="group" :aria-label="t('切换创作故事', 'Choose a story')">
            <button
              v-for="(f, i) in list"
              :key="f.id"
              type="button"
              class="film-tab"
              :aria-pressed="selected === f.id"
              @click="select(f.id)"
              @keydown="navigateFilms($event, i)"
            >
              {{ f.name }}
            </button>
          </div>
        </div>
        <article :key="film.id" class="story-spread">
          <div class="story-aside">
            <div class="story-title">
              <h2 aria-live="polite">{{ film.story }}</h2>
              <p class="story-intro">{{ film.intro }}</p>
            </div>
            <div class="story-stills">
              <button
                v-for="([id, , alt], index) in film.shots"
                :key="id"
                type="button"
                aria-haspopup="dialog"
                :aria-label="t('放大：', 'Enlarge: ') + alt"
                :disabled="unavailable.includes(id)"
                @click="inspectShot(index, $event.currentTarget)"
              >
                <span v-if="unavailable.includes(id)">{{ alt }}</span>
                <img v-else :src="still(id)" :alt="alt" @error="unavailable.push(id)" />
              </button>
            </div>
          </div>
          <div class="story-copy">
            <p v-for="(paragraph, i) in film.prose" :key="i">
              <template v-if="i === 0 && locale === 'zh'">
                <span v-for="phrase in paragraph.match(/[^，。？]+[，。？]?/g)" :key="phrase">{{ phrase }}</span>
              </template>
              <template v-else>{{ paragraph }}</template>
            </p>
          </div>
        </article>
        <div class="story-end">
          <a :href="filmHref('showcase', selected)">{{ t("回到作品展映", "Back to Works") }}</a>
          <button type="button" @click="advance">
            {{ t("下一篇", "Next") }} <strong>{{ nextFilm.name }}</strong>
          </button>
        </div>
      </div>
    </section>
    <section v-else-if="section === 'assets'" class="wrap chapter" id="assets">
      <h1>{{ t("数字世界", "Digital World") }}</h1>
      <div class="editorial reverse">
        <div>
          <h2>{{ film.world }}</h2>
          <p>{{ film.note }}</p>
        </div>
        <FilmFrames :locale="locale" :shots="film.refs" @enlarge="enlarge" />
      </div>
    </section>
    <section v-else-if="section === 'system'" class="wrap chapter" id="system">
      <h1>Film AI OS</h1>
      <div class="editorial">
        <div>
          <h2>{{ t("回到创作者的桌前。", "Back at the creator’s desk.") }}</h2>
          <p>
            {{
              t(
                "在 Studio 里和团队看片、选版本，在关联的 Station 上运行工具。使用外部模型前，先确认要发送哪些素材和费用。",
                "Review takes and choose versions in Studio. Run tools on a connected Station. Before using an external model, check what you send and how much it costs.",
              )
            }}
          </p>
          <a class="link" href="/solutions/enterprise"
            >{{ t("了解团队部署", "Explore team deployment") }}<Icon name="arrow"
          /></a>
        </div>
        <FilmFrames
          :locale="locale"
          :shots="[['desk', '01:52', t('情感篇 · 创作者的工作台', 'Memory · The creator’s desk')]]"
          @enlarge="enlarge"
        />
      </div>
    </section>

    <section v-else class="markets wrap" id="markets">
      <h1>{{ t("三类市场", "Markets") }}</h1>
      <div class="trio">
        <a
          v-for="[id, label, desc, cta, frame, alt] in markets(t)"
          :key="id"
          class="market"
          :href="hubHref(paths[id], { entry: 'home-' + id })"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div class="photo"><img :src="still(frame)" :alt="alt" loading="lazy" /></div>
          <h2>{{ label }}</h2>
          <p>{{ desc }}</p>
          <span class="link">{{ cta }}<Icon name="next" /></span>
        </a>
      </div>
      <div class="row banner">
        <h2>{{ t("想在自己的环境里制作？", "Want to work in your own environment?") }}</h2>
        <a href="/contact" class="btn">{{ t("联系青焰团队", "Contact our team") }}</a>
      </div>
    </section>
    <FilmViewer ref="viewer" :locale="locale" />
  </main>
</template>
