<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { catalogState, getCategoryLabel, marketApps, tAppMarket } from "../../../catalog/public";
import CatalogData from "../../CatalogData.vue";
import Icon from "../../Icon.vue";
import AppArtwork from "../AppArtwork.vue";
import ProviderLogo from "../../model/ProviderLogo.vue";
import { hubHref } from "../../../config/external";
import { isOriginalChinese, localizeCatalog } from "../../../catalog/localize";
import {
  appCardId,
  appCardIdFromHash,
  appDetailHref,
  appListContextForCatalog,
  appListHref,
  isAppListLocation,
  readAppListContext,
} from "../../../catalog/appNavigation";

const props = defineProps({
  locale: {
    type: String,
    default: "zh",
  },
});

const initialContext = readAppListContext(window.location.search);
const search = ref(initialContext.search);
const searchInput = ref(null);
const category = ref(initialContext.category);
const viewMode = ref(initialContext.view);
const visibleCount = ref(initialContext.count);
let applyingContext = false;
let restoreSequence = 0;
let disposed = false;
let cancelAnchorRestore = false;

const text = computed(() => (key) => tAppMarket(props.locale, key));
const t = (zh, en) => (props.locale === "en" ? en : zh);
const duplicateNames = computed(() => {
  const seen = new Set();
  const repeated = new Set();
  for (const { name } of marketApps) {
    if (seen.has(name)) repeated.add(name);
    seen.add(name);
  }
  return repeated;
});
const summary = (app) => localizeCatalog("appSummary", app.summary, props.locale);
const filterCategories = computed(() => [...new Set(marketApps.map((app) => app.category).filter(Boolean))]);

const filteredApps = computed(() => {
  const keyword = search.value.trim().toLowerCase();

  return marketApps.filter((app) => {
    const matchesKeyword =
      !keyword ||
      [
        app.id,
        app.name,
        app.developer,
        app.summary,
        app.description,
        localizeCatalog("appSummary", app.summary, "en"),
        getCategoryLabel(app.category, "zh"),
        getCategoryLabel(app.category, "en"),
      ].some((value) => value?.toLowerCase().includes(keyword));
    const matchesCategory = category.value === "all" || app.category === category.value;

    return matchesKeyword && matchesCategory;
  });
});

const visibleApps = computed(() => filteredApps.value.slice(0, visibleCount.value));
const hasMore = computed(() => visibleCount.value < filteredApps.value.length);
const listContext = computed(() => ({
  search: search.value,
  category: category.value,
  view: viewMode.value,
  count: visibleCount.value,
}));

const saveContext = (appId = "") => {
  if (!isAppListLocation(window.location.pathname, window.location.hash)) return;
  const href = appListHref(listContext.value, appId);
  if (`${window.location.pathname}${window.location.search}${window.location.hash}` === href) return;
  try {
    window.history.replaceState(window.history.state, "", href);
  } catch {
    // Filtering and explicit detail return links remain usable if history writes are restricted.
  }
};

const restoreAnchor = async () => {
  const sequence = ++restoreSequence;
  const targetId = appCardIdFromHash(window.location.hash);
  if (!targetId || catalogState.loading || catalogState.error || cancelAnchorRestore) return;
  await nextTick();
  if (disposed || sequence !== restoreSequence || cancelAnchorRestore) return;
  const target = document.getElementById(targetId);
  if (!target) return;
  const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height || 72;
  window.scrollTo({
    top: Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight - 16),
    behavior: "instant",
  });
};

const restoreContext = () => {
  if (!isAppListLocation(window.location.pathname, window.location.hash)) return;
  const requested = readAppListContext(window.location.search);
  const context =
    catalogState.loading || catalogState.error
      ? requested
      : appListContextForCatalog(requested, filterCategories.value);
  applyingContext = true;
  search.value = context.search;
  category.value = context.category;
  viewMode.value = context.view;
  visibleCount.value = context.count;
  applyingContext = false;
  cancelAnchorRestore = false;
  if (context.category !== requested.category) saveContext();
  restoreAnchor();
};

const cancelRestoreOnInteraction = (event) => {
  if (
    event.type === "keydown" &&
    !["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)
  )
    return;
  cancelAnchorRestore = true;
  restoreSequence += 1;
};

const loadMore = () => {
  if (hasMore.value) visibleCount.value += 8;
};

const clearFilters = async () => {
  search.value = "";
  category.value = "all";
  await nextTick();
  searchInput.value?.focus();
};

watch(
  [search, category],
  () => {
    if (applyingContext) return;
    visibleCount.value = 12;
    cancelAnchorRestore = true;
    restoreSequence += 1;
    saveContext();
  },
  { flush: "sync" },
);

watch(
  [viewMode, visibleCount],
  () => {
    if (!applyingContext) saveContext();
  },
  { flush: "sync" },
);

watch(
  () => catalogState.loading,
  (loading) => {
    if (loading || catalogState.error || !isAppListLocation(window.location.pathname, window.location.hash)) return;
    const valid = appListContextForCatalog(listContext.value, filterCategories.value);
    if (valid.category !== category.value) category.value = valid.category;
    restoreAnchor();
  },
);

onMounted(() => {
  restoreContext();
  window.addEventListener("popstate", restoreContext);
  window.addEventListener("hashchange", restoreContext);
  for (const event of ["wheel", "touchstart", "pointerdown", "keydown"])
    window.addEventListener(event, cancelRestoreOnInteraction, { passive: true });
});

onUnmounted(() => {
  disposed = true;
  restoreSequence += 1;
  window.removeEventListener("popstate", restoreContext);
  window.removeEventListener("hashchange", restoreContext);
  for (const event of ["wheel", "touchstart", "pointerdown", "keydown"])
    window.removeEventListener(event, cancelRestoreOnInteraction);
});
</script>

<template>
  <main class="wrap inner">
    <div class="row titlebar">
      <div>
        <h1>{{ t("公开应用目录", "App catalog") }}</h1>
        <p class="lead">
          {{
            t(
              "先看用途和环境，再用 Studio 连接 Station。",
              "Check requirements, then connect to your Station in Studio.",
            )
          }}
        </p>
      </div>
      <a :href="hubHref('/market', { entry: 'apps-hero' })" class="btn" target="_blank" rel="noopener noreferrer"
        >{{ t("前往 Hub 查看应用", "View apps in Hub") }}<Icon name="next"
      /></a>
    </div>
    <div class="filters">
      <input
        ref="searchInput"
        v-model="search"
        id="search"
        type="search"
        :aria-label="text('search')"
        :placeholder="t('搜索应用或用途', 'Search apps or functions')"
      />
      <select id="category" v-model="category" :aria-label="text('category')">
        <option value="all">{{ text("allCategories") }}</option>
        <option v-for="cat in filterCategories" :key="cat" :value="cat">{{ getCategoryLabel(cat, locale) }}</option>
      </select>
      <div class="switch" role="group" :aria-label="text('viewAria')">
        <button
          v-for="mode in ['grid', 'list']"
          :key="mode"
          type="button"
          :aria-pressed="viewMode === mode"
          @click="viewMode = mode"
        >
          {{ mode === "grid" ? t("网格", "Grid") : text("list") }}
        </button>
      </div>
    </div>
    <CatalogData :locale="locale" :available="!!marketApps.length" :empty="text('catalogEmpty')">
      <div class="empty" v-if="!visibleApps.length" role="status">
        <p>{{ text("noMatches") }}</p>
        <button class="btn" type="button" @click="clearFilters">{{ text("clearFilters") }}</button>
      </div>
      <div v-else :class="viewMode === 'grid' ? 'appgrid' : 'lines'" aria-live="polite">
        <a
          v-for="app in visibleApps"
          :key="app.id"
          :id="appCardId(app.id)"
          :class="{ entry: viewMode === 'list' }"
          :href="appDetailHref(app.id, listContext)"
          @click="saveContext(app.id)"
        >
          <template v-if="viewMode === 'grid'">
            <AppArtwork :app="app" />
            <h3>{{ app.name }}</h3>
            <span class="hint">{{
              [getCategoryLabel(app.category, locale), duplicateNames.has(app.name) ? app.id : app.developer]
                .filter(Boolean)
                .join(" · ")
            }}</span>
          </template>
          <template v-else>
            <span class="name flex">
              <ProviderLogo :url="app.icon" :name="app.name" />
              <span
                ><strong>{{ app.name }}</strong
                ><small>{{ duplicateNames.has(app.name) ? app.id : app.developer }}</small></span
              >
            </span>
            <span>{{ getCategoryLabel(app.category, locale) }}</span>
          </template>
          <p :lang="isOriginalChinese(summary(app), locale) ? 'zh-CN' : undefined">
            {{ summary(app)
            }}<small class="original" v-if="isOriginalChinese(summary(app), locale)" lang="en"
              >Original in Chinese</small
            >
          </p>
          <span class="link">{{ t("查看详情", "View details") }}<Icon name="arrow" /></span>
        </a>
      </div>
      <div class="actions" v-if="hasMore">
        <button class="btn" type="button" @click="loadMore">{{ text("loadMore") }}</button>
      </div>
    </CatalogData>
  </main>
</template>
