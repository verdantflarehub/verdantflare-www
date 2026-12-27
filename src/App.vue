<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import AppDetail from "./view/app/detail/index.vue";
import AppList from "./view/app/list/index.vue";
import ModelDetail from "./view/model/detail/index.vue";
import ModelList from "./view/model/list/index.vue";
import PublicContentView from "./view/content/PublicContentView.vue";
import FilmHomeView from "./view/content/FilmHomeView.vue";
import LegalDocumentView from "./view/legal/LegalDocumentView.vue";
import { resolveLegalRoute } from "./view/legal/legalRoute";
import { hubHref, loginHref } from "./config/external";
import { catalogState, marketApps, loadPublicCatalog } from "./catalog/public";
import ThemeButton from "./view/ThemeButton.vue";
import SiteHeader from "./view/SiteHeader.vue";
import SiteFooter from "./view/SiteFooter.vue";
import {
  appCardIdFromHash,
  canonicalPublicAppLocation,
  isAppListLocation,
  resolvedPublicAppId,
} from "./catalog/appNavigation";
import { filmHref, filmLocation } from "./view/content/filmNavigation";

const currentPath = ref(window.location.pathname);
const currentHash = ref(window.location.hash);
const currentSearch = ref(window.location.search);
const locale = ref("zh");
try {
  if (localStorage.getItem("verdantflare_locale") === "en") locale.value = "en";
} catch {
  /* use Chinese */
}
watch(
  locale,
  (value) => {
    document.documentElement.lang = value === "en" ? "en" : "zh-CN";
  },
  { immediate: true },
);
const sessionState = ref("unknown");
let sessionRequest = 0;
const refreshSession = async () => {
  const request = ++sessionRequest;
  try {
    const response = await fetch("/api/auth/session", { credentials: "include", cache: "no-store" });
    if (request === sessionRequest) {
      sessionState.value = response.ok ? "authenticated" : response.status === 401 ? "anonymous" : "unknown";
    }
  } catch {
    if (request === sessionRequest) sessionState.value = "unknown";
  }
};
const refreshSessionWhenVisible = () => {
  if (document.visibilityState === "visible") refreshSession();
};
function decodedId(id) {
  try {
    return decodeURIComponent(id);
  } catch {
    return id;
  }
}
const modelRoute = (id) => ({ name: "model-detail", modelId: decodedId(id) });
const appRoute = (id) => ({ name: "app-detail", appId: resolvedPublicAppId(decodedId(id), marketApps) });

watch(marketApps, () => {
  const { pathname, hash } = canonicalPublicAppLocation(window.location.pathname, window.location.hash, marketApps);
  if (pathname === window.location.pathname && hash === window.location.hash) return;
  window.history.replaceState(window.history.state, "", `${pathname}${window.location.search}${hash}`);
  currentPath.value = pathname;
  currentHash.value = hash;
});

const route = computed(() => {
  const path = currentPath.value.replace(/\/+$/, "") || "/";
  const hash = currentHash.value.replace(/^#\/?/, "").replace(/\/+$/, "");

  if (hash === "login") {
    return { name: "external-login" };
  }

  if (hash === "market") {
    return { name: "model-list" };
  }

  if (path === "/models") {
    return { name: "model-list" };
  }

  if (path.startsWith("/models/")) {
    const segments = path.split("/").filter(Boolean);
    return modelRoute(segments.at(-1));
  }

  if (hash === "market/order") {
    return { name: "public-content", page: "pricing" };
  }

  if (hash.startsWith("market/detail/")) {
    const segments = hash.split("/").filter(Boolean);
    return modelRoute(segments.at(-1));
  }

  if (hash === "app-market") {
    return { name: "app-list" };
  }

  if (path === "/apps") {
    return { name: "app-list" };
  }

  if (path.startsWith("/apps/")) {
    const segments = path.split("/").filter(Boolean);
    if (segments.at(-1) === "history" && segments.length >= 3) {
      return appRoute(segments.at(-2));
    }
    return appRoute(segments.at(-1));
  }

  if (hash.startsWith("app-market/detail/")) {
    const segments = hash.split("/").filter(Boolean);
    return appRoute(segments.at(-1));
  }

  if (hash.startsWith("app-market/history/")) {
    const segments = hash.split("/").filter(Boolean);
    return appRoute(segments.at(-1));
  }

  if (path === "/view/model/list") {
    return { name: "model-list" };
  }

  if (path === "/view/model/order") {
    return { name: "public-content", page: "pricing" };
  }

  if (path === "/app" || path === "/view/app/list") {
    return { name: "app-list" };
  }

  if (path.startsWith("/app/detail") || path.startsWith("/view/app/detail")) {
    const segments = path.split("/").filter(Boolean);
    return appRoute(segments.at(-1));
  }

  if (path.startsWith("/app/history") || path.startsWith("/view/app/history")) {
    const segments = path.split("/").filter(Boolean);
    return appRoute(segments.at(-1));
  }

  if (path === "/login") {
    return { name: "external-login" };
  }

  const legalRoute = resolveLegalRoute(path);
  if (legalRoute) return legalRoute;

  const contentRoutes = {
    "/solutions/video": "solution-video",
    "/solutions/creator": "solution-creator",
    "/solutions/enterprise": "solution-enterprise",
    "/developers": "developers",
    "/docs": "docs",
    "/pricing": "pricing",
    "/contact": "contact",
  };

  if (contentRoutes[path]) {
    return { name: "public-content", page: contentRoutes[path] };
  }

  if (path.startsWith("/view/model/detail")) {
    const segments = path.split("/").filter(Boolean);
    return modelRoute(segments.at(-1));
  }

  return { name: "home" };
});

const feature = computed(() =>
  route.value.name === "home" ? filmLocation(currentHash.value, currentSearch.value) : null,
);
const activeChapter = computed(() => (feature.value?.section === "read" ? "how" : feature.value?.section));

function goToSection(section, event) {
  if (!feature.value || event?.ctrlKey || event?.altKey || event?.metaKey || event?.shiftKey || event?.button > 0)
    return;
  event?.preventDefault();
  const from = feature.value.section;
  if (from === section) return scrollToHash();
  if (from === "read" && section === "how" && history.state?.fromHow) {
    history.back();
    return;
  }
  const href = filmHref(section, feature.value.film);
  history.pushState({ fromHow: from === "how" && section === "read" }, "", href);
  handleNavigation();
}

function selectFilm(id) {
  // Changing the work is not a page visit. Store it in this entry so Back and shared URLs agree.
  const href = filmHref(feature.value.section, id);
  window.history.replaceState(window.history.state, "", href);
  currentHash.value = window.location.hash;
  currentSearch.value = window.location.search;
  window.scrollTo(0, 0);
}

// Discovery and screening do not depend on a catalog or a logged-in account.
const isCatalogRoute = computed(() =>
  ["model-list", "model-detail", "app-list", "app-detail"].includes(route.value.name),
);
watch(
  isCatalogRoute,
  (active) => {
    if (active) loadPublicCatalog();
  },
  { immediate: true },
);

function updatePageTitle() {
  const english = locale.value === "en";
  const page =
    document.querySelector("header .nav a[aria-current]")?.textContent ??
    document.querySelector("main h1")?.innerText.replace(/\n/g, english ? " " : "");
  const work = feature.value ? document.querySelector(".film-tab[aria-pressed=true] .film-name")?.textContent : "";
  const brand = english ? "VerdantFlare Film AI OS" : "青焰 Film AI OS";
  document.title = [work, page, brand].filter(Boolean).join(" | ");
}
watch([route, currentSearch, locale, () => catalogState.loading], updatePageTitle, { flush: "post" });

const toggleLocale = () => {
  locale.value = locale.value === "en" ? "zh" : "en";
  try {
    localStorage.setItem("verdantflare_locale", locale.value);
  } catch {
    /* keep this tab usable */
  }
};

const scrollToHash = () => {
  const hash = window.location.hash.replace(/^#/, "");
  if (feature.value) {
    nextTick(() => {
      window.scrollTo(0, 0);
      document.querySelector("main")?.focus({ preventScroll: true });
    });
    return;
  }
  const targetId = hash;
  if (!/^(steps|compare|legal-section-\d+)$/.test(targetId)) return;
  nextTick(() => {
    const target = document.getElementById(targetId);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    target?.scrollIntoView({ behavior, block: "start" });
  });
};

const scrollRouteToTop = () => {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (isAppListLocation(path, window.location.hash) && appCardIdFromHash(window.location.hash)) return;
  const hash = window.location.hash.replace(/^#\/?/, "").replace(/\/+$/, "");
  const shouldReset =
    hash === "login" ||
    hash === "market" ||
    hash.startsWith("market/detail/") ||
    hash === "app-market" ||
    hash.startsWith("app-market/detail/") ||
    hash.startsWith("app-market/history/") ||
    path === "/login" ||
    path === "/view/model/list" ||
    path.startsWith("/view/model/detail") ||
    path === "/app" ||
    path === "/view/app/list" ||
    path.startsWith("/app/detail") ||
    path.startsWith("/app/history") ||
    path.startsWith("/view/app/detail") ||
    path.startsWith("/view/app/history");

  const isPublicCatalogRoute =
    path === "/models" || path.startsWith("/models/") || path === "/apps" || path.startsWith("/apps/");

  if (!shouldReset && !isPublicCatalogRoute) return;

  nextTick(() => {
    window.scrollTo({ top: 0, left: 0 });
  });
};

const handleNavigation = () => {
  const previous = feature.value;
  currentPath.value = window.location.pathname;
  currentHash.value = window.location.hash;
  currentSearch.value = window.location.search;
  // Changing the film inside a story should also change the cover we return to.
  if (previous?.section === "read" && feature.value?.section === "how" && previous.film !== feature.value.film) {
    selectFilm(previous.film);
  }
  scrollToHash();
  scrollRouteToTop();
  if (route.value.name === "external-login") {
    window.location.replace(loginHref("legacy-login"));
  }
};

onMounted(() => {
  updatePageTitle();
  refreshSession();
  window.addEventListener("popstate", handleNavigation);
  window.addEventListener("hashchange", handleNavigation);
  window.addEventListener("focus", refreshSession);
  document.addEventListener("visibilitychange", refreshSessionWhenVisible);
  scrollToHash();
  scrollRouteToTop();
  if (route.value.name === "external-login") {
    window.location.replace(loginHref("legacy-login"));
  }
});

onUnmounted(() => {
  sessionRequest += 1;
  window.removeEventListener("popstate", handleNavigation);
  window.removeEventListener("hashchange", handleNavigation);
  window.removeEventListener("focus", refreshSession);
  document.removeEventListener("visibilitychange", refreshSessionWhenVisible);
});
</script>

<template>
  <SiteHeader
    :locale="locale"
    :active="activeChapter"
    :film="feature?.film"
    :home="!!feature"
    @navigate="goToSection"
    :signed-in="sessionState === 'authenticated'"
    @toggle-locale="toggleLocale"
  />

  <ModelList v-if="route.name === 'model-list'" :locale="locale" />
  <ModelDetail v-else-if="route.name === 'model-detail'" :model-id="route.modelId" :locale="locale" />
  <AppList v-else-if="route.name === 'app-list'" :locale="locale" />
  <AppDetail
    v-else-if="route.name === 'app-detail'"
    :app-id="route.appId"
    :route-search="currentSearch"
    :locale="locale"
  />
  <PublicContentView v-else-if="route.name === 'public-content'" :page="route.page" :locale="locale" />
  <LegalDocumentView v-else-if="route.name === 'legal-document'" :document="route.document" :locale="locale" />
  <FilmHomeView
    v-else-if="feature"
    :locale="locale"
    :section="feature.section"
    :selected="feature.film"
    @select="selectFilm"
    @navigate="goToSection"
  />
  <div v-if="!feature && route.name !== 'external-login'" class="wrap theme-slot">
    <ThemeButton :locale="locale" />
  </div>
  <SiteFooter v-if="feature?.section !== 'showcase'" :locale="locale" :film="feature?.film" />
</template>
