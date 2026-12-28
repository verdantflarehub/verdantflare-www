<script setup>
import { computed, ref, watch } from "vue";
import { hubHref } from "../../config/external";
import { screenings } from "../../config/screenings";
import { filmHref } from "./filmNavigation";
import { useFilmPaging } from "./useFilmPaging";
import Icon from "../Icon.vue";
import FilmFrames from "./FilmFrames.vue";
import FilmViewer from "./FilmViewer.vue";
import { films, markets, systemCopy, marketCopy } from "./films";
import { still, thumbnail } from "./artwork";
import marketArt from "../../assets/films/marketArt.png";

const props = defineProps({ locale: { type: String, default: "zh" }, section: String, selected: String });
const emit = defineEmits(["select", "navigate"]);
const { stage, story, step, next, turn, touchStart, touchEnd, keydown, readingEdges } = useFilmPaging(props, emit);
const t = (zh, en) => (props.locale === "en" ? en : zh);
const list = computed(() => films(t));
const film = computed(() => list.value.find((f) => f.id === props.selected));
const hdContact = computed(() => {
  const name = film.value.name;
  const subject = t(`青焰《${name}》高清版本咨询`, `HD request: ${name}`);
  return `mailto:hello@verdantflarehub.com?subject=${encodeURIComponent(subject)}`;
});
const viewer = ref(null);
const reading = computed(() => props.section === "read");
const pageId = computed(() => ({ showcase: "home", read: "how" })[props.section] || props.section);
const content = computed(() => {
  const f = film.value;
  switch (props.section) {
    case "showcase":
      return { title: f.title, lead: f.intro };
    case "how": {
      const [title, lead] = f.prose;
      return { title, lead, image: f.storyFrames[0] };
    }
    case "read":
      return { title: f.story, image: f.storyFrames[1] };
    case "assets":
      return { title: f.world, lead: f.note, image: f.refs[2][0] };
    case "system": {
      const { shot, title, lead } = systemCopy(t)[f.id];
      return { image: shot[0], title, lead };
    }
    case "markets": {
      const [title, lead] = marketCopy(t)[f.id];
      return { title, lead };
    }
  }
});

function navigateStrip(event) {
  if (event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return;
  const buttons = [...event.currentTarget.querySelectorAll("button:enabled")];
  const i = buttons.indexOf(event.target);
  const count = buttons.length;
  if (i < 0) return;
  const index = { ArrowLeft: (i + count - 1) % count, ArrowRight: (i + 1) % count, Home: 0, End: count - 1 }[event.key];
  if (index === undefined) return;
  event.preventDefault();
  const target = buttons[index];
  target.focus({ preventScroll: true });
  if (target !== event.target) target.click();
}

const picked = ref("");
const failedShots = ref(new Set());
const currentFrame = computed(() => picked.value || content.value.image);
let pending;
watch([() => props.selected, () => props.section], () => {
  pending = null;
  picked.value = "";
  failedShots.value.clear();
});

async function chooseStill(id) {
  const original = content.value.image;
  const next = currentFrame.value === id ? original : id;
  // A slow decode must not replace a newer choice or the next chapter.
  pending = null;
  if (currentFrame.value === next) return;
  const image = new Image();
  pending = image;
  image.src = still(next);
  try {
    await image.decode();
    if (pending === image) picked.value = next === original ? "" : next;
  } catch {
    if (pending === image) failedShots.value.add(next);
  }
}

function watchFilm(opener) {
  const f = film.value;
  viewer.value.open(
    {
      title: f.name + " · " + f.time,
      image: still(f.id + "Cover"),
      url: screenings[f.id],
      hdContact: hdContact.value,
      storyHref: filmHref("how", f.id),
    },
    opener,
  );
}
</script>

<template>
  <main ref="stage" class="film-stage" :style="{ '--page-step': step }" tabindex="-1" @keydown="keydown">
    <Transition name="page" @before-leave="(el) => (el.inert = true)">
      <section
        :key="section"
        :id="pageId"
        :data-film="selected"
        :class="['opening', 'chapter-cover', reading ? 'film-reading' : pageId]"
        @touchstart.passive="touchStart"
        @touchend.passive="touchEnd"
      >
        <div v-if="section === 'markets'" class="market-grid">
          <a
            v-for="[id, label, path] in markets(t)"
            :key="id"
            :class="['market-pane', id]"
            :href="hubHref(path, { entry: 'home-' + id })"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span class="motif" aria-hidden="true"
              ><img :src="marketArt" alt="" @error="$event.target.hidden = true"
            /></span>
            <span>{{ label }}<Icon name="next" /></span>
          </a>
        </div>
        <FilmFrames v-else :film="film" :image="content.image" :picked="picked" />

        <div :id="reading ? 'story-body' : undefined" class="chapter-copy">
          <h1 aria-live="polite">
            <template v-for="(line, i) in content.title.split('|')" :key="i"><br v-if="i" />{{ line }}</template>
          </h1>
          <div v-if="reading" :key="film.id" ref="story" class="story-copy" @scroll.passive="readingEdges">
            <p v-for="paragraph in film.prose.slice(2)" :key="paragraph">{{ paragraph }}</p>
          </div>
          <p v-else>
            <template v-for="(line, i) in content.lead.split('|')" :key="i"><br v-if="i" />{{ line }}</template>
          </p>
          <div class="chapter-actions">
            <a v-if="next" :href="filmHref(next, selected)" @click="turn(1, $event)">
              <span class="cue-link"
                ><i><Icon name="down" /></i>{{ t("继续阅读", "Read on") }}</span
              >
            </a>
            <a v-else href="/contact">
              <span class="cue-link"
                ><i><Icon name="arrow" /></i>{{ t("联系青焰团队", "Contact our team") }}</span
              >
            </a>
            <button
              v-if="section === 'showcase' && screenings[selected]"
              class="play"
              type="button"
              aria-haspopup="dialog"
              :aria-label="t('播放视频', 'Play film') + ' · ' + film.name + ' ' + film.time"
              @click="watchFilm($event.currentTarget)"
            >
              <span class="cue-link"><i aria-hidden="true"></i>{{ t("播放视频", "Play film") }}</span>
              <time>{{ film.time }}</time>
            </button>
          </div>
        </div>
        <div class="takes">
          <div class="film-tabs" role="group" @keydown="navigateStrip" :aria-label="t('选择展映作品', 'Choose a film')">
            <button
              v-for="(f, i) in list"
              :key="f.id"
              type="button"
              class="film-tab"
              :aria-pressed="selected === f.id"
              @click="emit('select', f.id)"
            >
              <b>0{{ i + 1 }}</b
              ><span class="film-name">{{ f.name }}</span>
            </button>
          </div>
          <div v-if="pageId === 'how'" class="stage-tools">
            <div
              class="filmstrip"
              role="group"
              :aria-label="t('查看剧照，点选切换背景', 'Film stills, select to change the background')"
              @keydown="navigateStrip"
            >
              <button
                v-for="[id, at, caption] in film.shots"
                :key="id"
                type="button"
                :disabled="failedShots.has(id)"
                :aria-pressed="currentFrame === id"
                :title="caption + ' · ' + at"
                :aria-label="caption + ' · ' + at"
                @click="chooseStill(id)"
              >
                <img :src="thumbnail(id)" alt="" @error="failedShots.add(id)" />
              </button>
            </div>
          </div>
          <div v-else-if="section === 'system'" class="stage-tools">
            <a href="/solutions/enterprise">{{ t("了解团队部署", "Team deployment") }}<Icon name="arrow" /></a>
          </div>
        </div>
      </section>
    </Transition>
    <FilmViewer ref="viewer" :locale="locale" />
  </main>
</template>
