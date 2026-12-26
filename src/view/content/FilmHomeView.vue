<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";
import { hubHref } from "../../config/external";
import { screenings } from "../../config/screenings";
import { explicitTheme } from "../../theme";
import Icon from "../Icon.vue";
import ThemeButton from "../ThemeButton.vue";
import FilmFrames from "./FilmFrames.vue";
import FilmViewer from "./FilmViewer.vue";
import { films, markets } from "./films";
import { illustration, still } from "./artwork";

const props = defineProps({ locale: { type: String, default: "zh" } });
const t = (zh, en) => (props.locale === "en" ? en : zh);
const list = computed(() => films(t));
const paths = { models: "/api/models", apps: "/market", skills: "/skills" };
const selected = ref("memory");
const film = computed(() => list.value.find((f) => f.id === selected.value));
const title = computed(() => film.value.title.split("|"));
const viewer = ref(null);

function readFilmLink() {
  const id = location.hash.slice(1);
  if (list.value.some((f) => f.id === id)) {
    selected.value = id;
    window.scrollTo(0, 0);
  } else if (list.value.some((f) => f.id === history.state?.film)) {
    selected.value = history.state.film;
  } else {
    select(selected.value);
  }
}
onMounted(() => {
  readFilmLink();
  window.addEventListener("hashchange", readFilmLink);
});
onUnmounted(() => window.removeEventListener("hashchange", readFilmLink));

function select(id) {
  selected.value = id;
  // Keep the current chapter in history while visiting a solution and returning.
  try {
    const filmHash = list.value.some((f) => location.hash === "#" + f.id);
    history.replaceState({ ...history.state, film: id }, "", filmHash ? "#" + id : location.href);
  } catch { /* Browsing must still work without history storage. */ }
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
  select(f.id);
  viewer.value.open({ title: f.name + " · " + f.time, image: still(f.id + "Cover"), url: screenings[f.id] }, opener);
}
const watchLabel = (f) => t("看正片 · ", "Watch ") + f.name + " " + f.time;
const enlarge = (item, button) => viewer.value.open(item, button);
</script>

<template>
  <main>
    <section class="opening" id="home">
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
        <a v-else href="#how" class="play story-link"><Icon name="down" />{{ t("看创作故事", "Explore the story") }}</a>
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
        <a href="#showcase" :aria-label="t('作品展映', 'Works')"><Icon name="down" /></a>
      </div>
    </section>
    <div :class="{ film: !explicitTheme }">
      <section class="wrap chapter" id="showcase">
        <h2>{{ t("作品展映", "Works") }}</h2>
        <div class="covers">
          <template v-for="f in list" :key="f.id">
            <button
              v-if="screenings[f.id]"
              type="button"
              class="cover"
              :aria-label="watchLabel(f)"
              @click="watchFilm(f, $event.currentTarget)"
            >
              <img loading="lazy" :src="still(f.id + 'Cover')" alt="" />
              <span
                ><i aria-hidden="true"></i><b>{{ f.name }}</b
                ><time>{{ f.time }}</time></span
              >
            </button>
            <a
              v-else
              class="cover"
              href="#how"
              @click="select(f.id)"
              :aria-label="t('看创作故事 · ', 'Explore the story · ') + f.name"
            >
              <img loading="lazy" :src="still(f.id + 'Cover')" alt="" />
              <span
                ><Icon name="arrow" /><b>{{ f.name }}</b
                ><time>{{ f.time }}</time></span
              >
            </a>
          </template>
        </div>
      </section>

      <section class="wrap chapter" id="how">
        <div class="row tale">
          <h2>{{ t("创作方式", "Creative Process") }}</h2>
          <div class="switch" role="group" :aria-label="t('切换创作故事', 'Choose a story')">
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
        <div class="editorial" id="cut">
          <div>
            <h3 aria-live="polite">{{ film.story }}</h3>
            <p>{{ film.text }}</p>
            <p>{{ film.end }}</p>
            <button
              v-if="screenings[film.id]"
              type="button"
              class="play"
              :aria-label="watchLabel(film)"
              @click="watchFilm(film, $event.currentTarget)"
            >
              <i aria-hidden="true"></i>{{ t("看正片", "Watch film") }} <time>{{ film.time }}</time>
            </button>
          </div>
          <FilmFrames :locale="locale" :shots="film.shots" @enlarge="enlarge" />
        </div>
      </section>
    </div>
    <section class="wrap chapter" id="assets">
      <h2>{{ t("数字世界", "Digital World") }}</h2>
      <div class="editorial reverse">
        <div>
          <h3>{{ film.world }}</h3>
          <p>{{ film.note }}</p>
        </div>
        <FilmFrames :locale="locale" :shots="film.refs" @enlarge="enlarge" />
      </div>
    </section>
    <section class="wrap chapter" id="system">
      <h2>Film AI OS</h2>
      <div class="editorial">
        <div>
          <h3>{{ t("回到创作者的桌前。", "Back at the creator’s desk.") }}</h3>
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

    <section class="markets wrap" id="markets">
      <h2>{{ t("三类市场", "Markets") }}</h2>
      <div class="trio">
        <a
          v-for="[id, label, desc, cta, alt] in markets(t)"
          :key="id"
          class="market"
          :href="hubHref(paths[id], { entry: 'home-' + id })"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div class="photo"><img :src="illustration(id)" :alt="alt" loading="lazy" /></div>
          <h3>{{ label }}</h3>
          <p>{{ desc }}</p>
          <span class="link">{{ cta }}<Icon name="next" /></span>
        </a>
      </div>
      <div class="row banner">
        <h3>{{ t("想在自己的环境里制作？", "Want to work in your own environment?") }}</h3>
        <a href="/contact" class="btn">{{ t("联系青焰团队", "Contact our team") }}</a>
      </div>
    </section>
    <FilmViewer ref="viewer" :locale="locale" />
  </main>
</template>
