<script setup>
import { computed, ref } from "vue";
import { hubHref } from "../../config/external";
import { screenings } from "../../config/screenings";
import { filmHref } from "./filmNavigation";
import { useFilmPaging } from "./useFilmPaging";
import Icon from "../Icon.vue";
import ThemeButton from "../ThemeButton.vue";
import FilmFrames from "./FilmFrames.vue";
import FilmViewer from "./FilmViewer.vue";
import { films, markets, systemCopy, marketCopy } from "./films";
import { still } from "./artwork";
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
  const zh = props.locale === "zh";
  switch (props.section) {
    case "showcase":
      return { title: f.title, lead: f.intro };
    case "how": {
      const [title, lead] = f.prose;
      return {
        title: zh ? title.replaceAll("，", "，|").replace(/。(?!$)/, "。|") : title,
        lead: zh && f.id === "memory" ? lead.replace("。先", "。|先").replace("，她抬", "，|她抬") : lead,
        image: f.storyFrames[0],
      };
    }
    case "read":
      return { title: f.story, image: f.storyFrames[1] };
    case "assets":
      return { title: zh ? f.world.replace("，", "，|") : f.world, lead: f.note, image: f.refs[2][0] };
    case "system": {
      const { shot, title } = systemCopy(t)[f.id];
      return {
        image: shot[0],
        shot,
        title,
        lead: t(
          "在 Studio 里和团队看片、选版本，在关联的 Station 上运行工具。使用外部模型前，先确认要发送哪些素材和费用。",
          "Review takes and choose versions in Studio. Run tools on a connected Station. Before using an external model, check what you send and how much it costs.",
        ),
      };
    }
    case "markets": {
      const [title, lead] = marketCopy(t)[f.id];
      return { title, lead };
    }
  }
});

function navigateFilms(event, i) {
  const count = list.value.length;
  const index = { ArrowLeft: (i + count - 1) % count, ArrowRight: (i + 1) % count, Home: 0, End: count - 1 }[event.key];
  if (index === undefined) return;
  event.preventDefault();
  event.currentTarget.parentElement.querySelectorAll(".film-tab")[index].focus({ preventScroll: true });
  emit("select", list.value[index].id);
}

function watchFilm(opener) {
  const f = film.value;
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

function enlarge(opener) {
  const f = film.value;
  if (props.section === "system") {
    const [frame, time, caption] = content.value.shot;
    viewer.value.open({ title: [f.name, caption, time].join(" · "), image: still(frame) }, opener);
    return;
  }
  const shots = reading.value ? f.shots : f.refs;
  const gallery = shots.map(([id, time, caption]) => ({ title: caption + " · " + time, image: still(id) }));
  viewer.value.open({ gallery, index: reading.value ? 0 : shots.length - 1 }, opener);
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
        <FilmFrames v-else :film="film" :image="content.image" />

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
            <component
              :is="next ? 'a' : 'button'"
              :href="next ? filmHref(next, selected) : undefined"
              @click="turn(1, $event)"
            >
              <span class="cue-link"
                ><i><Icon name="down" /></i>{{ t("继续阅读", "Read on") }}</span
              >
            </component>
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
          <ThemeButton :locale="locale" />
          <div class="film-tabs" role="group" :aria-label="t('切换主题', 'Choose a theme')">
            <button
              v-for="(f, i) in list"
              :key="f.id"
              type="button"
              class="film-tab"
              :aria-pressed="selected === f.id"
              @click="emit('select', f.id)"
              @keydown="navigateFilms($event, i)"
            >
              <b>0{{ i + 1 }}</b
              ><span class="film-name">{{ f.name }}</span>
            </button>
          </div>
          <div class="stage-tools">
            <a v-if="section === 'showcase'" class="hd-link" :href="hdContact" title="hello@verdantflarehub.com">
              {{ t("联系 VF 获取高清版本", "Contact VF for HD") }}
            </a>
            <a v-if="reading" :href="filmHref('how', selected)" @click="emit('navigate', 'how', $event)"
              ><Icon name="back" />{{ t("返回创作方式", "Back to process") }}</a
            >
            <button
              v-if="reading || section === 'assets' || section === 'system'"
              type="button"
              aria-haspopup="dialog"
              @click="enlarge($event.currentTarget)"
            >
              {{ reading ? t("查看剧照", "Film stills") : t("查看原图", "View original") }}<Icon name="expand" />
            </button>
            <a v-if="section === 'system'" href="/solutions/enterprise"
              >{{ t("了解团队部署", "Team deployment") }}<Icon name="arrow"
            /></a>
            <a v-if="section === 'markets'" href="/contact"
              >{{ t("联系青焰团队", "Contact our team") }}<Icon name="arrow"
            /></a>
          </div>
        </div>
      </section>
    </Transition>
    <FilmViewer ref="viewer" :locale="locale" />
  </main>
</template>
