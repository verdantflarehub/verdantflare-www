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
import { marketApps, models, loadPublicCatalog } from "./catalog/public";
import { theme, toggleTheme } from "./theme";
import { appCardIdFromHash, canonicalPublicAppLocation, isAppListLocation, resolvedPublicAppId } from "./catalog/appNavigation";

const navItems = [
  { href: "/#home", section: "home", label: { zh: "首页", en: "Home" } },
  { href: "/#why", section: "why", label: { zh: "为什么需要", en: "Why it matters" } },
  { href: "/#how", section: "how", label: { zh: "创作方式", en: "How it works" } },
  { href: "/#assets", section: "assets", label: { zh: "数字世界", en: "Digital world" } },
  { href: "/#system", section: "system", label: { zh: "Film AI OS", en: "Film AI OS" } },
  { href: "/#markets", section: "markets", label: { zh: "三类市场", en: "Markets" } },
];
const activeSection = ref("home");

const currentPath = ref(window.location.pathname);
const currentHash = ref(window.location.hash);
const currentSearch = ref(window.location.search);
const locale = ref(localStorage.getItem("verdantflare_locale") || "zh");
watch(locale, (value) => {
  document.documentElement.lang = value === "en" ? "en" : "zh-CN";
  document.title = value === "en"
    ? "VerdantFlare Film AI OS | Make great work. Keep what matters."
    : "青焰 Film AI OS | 做得出好内容，也留得住资产";
}, { immediate: true });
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
const modelRoute = (modelId) => models.some((model) => model.id === modelId)
  ? { name: "model-detail", modelId } : { name: "model-list" };
const appRoute = (appId) => {
  try { appId = decodeURIComponent(appId); } catch { /* Preserve invalid legacy IDs for the existing list fallback. */ }
  appId = resolvedPublicAppId(appId, marketApps);
  return marketApps.some((app) => app.id === appId)
    ? { name: "app-detail", appId } : { name: "app-list" };
};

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

const isEnglish = computed(() => locale.value === "en");
const langLabel = computed(() => (isEnglish.value ? "EN / 中文" : "中文 / EN"));

const toggleLocale = () => {
  locale.value = isEnglish.value ? "zh" : "en";
  localStorage.setItem("verdantflare_locale", locale.value);
};

const getLabel = (label) => label[locale.value] || label.zh;

const copy = {
  zh: { login: "登录", enterHub: "进入 Hub", brandName: "青焰", footerBrand: "青焰 · VerdantFlare" },
  en: { login: "Login", enterHub: "Open Hub", brandName: "VerdantFlare", footerBrand: "VerdantFlare" },
};
const text = computed(() => copy[locale.value] || copy.zh);
const scrollToHash = () => {
  const hash = window.location.hash.replace(/^#/, "");
  const targetId = { video: "how", scenes: "assets", flow: "how", faq: "markets", model: "markets", apps: "markets", solutions: "system", price: "markets", developers: "markets" }[hash] || hash;
  if (!["home", "why", "how", "assets", "system", "markets"].includes(targetId)) return;

  nextTick(() => {
    const target = document.getElementById(targetId);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    target?.scrollIntoView({ behavior, block: "start" });
    activeSection.value = targetId;
  });
};

const handleNavClick = (event, item) => {
  if (!item.section || (currentPath.value.replace(/\/+$/, "") || "/") !== "/") {
    return;
  }

  event.preventDefault();
  const nextHash = `#${item.section}`;
  if (window.location.hash !== nextHash) {
    window.history.pushState({}, "", `/${nextHash}`);
    currentHash.value = nextHash;
  }
  scrollToHash();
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
    path === "/models" ||
    path.startsWith("/models/") ||
    path === "/apps" ||
    path.startsWith("/apps/");

  if (!shouldReset && !isPublicCatalogRoute) return;

  nextTick(() => {
    window.scrollTo({ top: 0, left: 0 });
  });
};

const handleNavigation = () => {
  currentPath.value = window.location.pathname;
  currentHash.value = window.location.hash;
  currentSearch.value = window.location.search;
  scrollToHash();
  scrollRouteToTop();
  if (route.value.name === "external-login") {
    window.location.replace(loginHref("legacy-login"));
  }
};

let scrollFrame = 0;
const updateActiveSection = () => {
  if (route.value.name !== "home" || scrollFrame) return;
  scrollFrame = window.requestAnimationFrame(() => {
    scrollFrame = 0;
    const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height || 72;
    const threshold = headerHeight + 48;
    for (const id of ["markets", "system", "assets", "how", "why", "home"]) {
      if (document.getElementById(id)?.getBoundingClientRect().top <= threshold) {
        activeSection.value = id;
        break;
      }
    }
  });
};

onMounted(() => {
  loadPublicCatalog();
  refreshSession();
  window.addEventListener("popstate", handleNavigation);
  window.addEventListener("hashchange", handleNavigation);
  window.addEventListener("focus", refreshSession);
  window.addEventListener("scroll", updateActiveSection, { passive: true });
  window.addEventListener("resize", updateActiveSection);
  document.addEventListener("visibilitychange", refreshSessionWhenVisible);
  scrollToHash();
  scrollRouteToTop();
  updateActiveSection();
  if (route.value.name === "external-login") {
    window.location.replace(loginHref("legacy-login"));
  }
});

onUnmounted(() => {
  sessionRequest += 1;
  window.removeEventListener("popstate", handleNavigation);
  window.removeEventListener("hashchange", handleNavigation);
  window.removeEventListener("focus", refreshSession);
  window.removeEventListener("scroll", updateActiveSection);
  window.removeEventListener("resize", updateActiveSection);
  document.removeEventListener("visibilitychange", refreshSessionWhenVisible);
  window.cancelAnimationFrame(scrollFrame);
});


</script>

<template>
  <header class="site-header">
    <nav class="nav" aria-label="主导航">
      <a class="brand" href="/#home" aria-label="VerdantFlare 官网首页">
        <img class="brand-mark" src="/brand/verdantflare-logo.png" alt="" />
        <span>{{ text.brandName }}</span>
      </a>
      <div class="nav-links" aria-label="页面导航">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          :class="{ active: route.name === 'home' && activeSection === item.section }"
          :aria-current="route.name === 'home' && activeSection === item.section ? 'location' : undefined"
          :target="item.external ? '_blank' : undefined"
          :rel="item.external ? 'noopener noreferrer' : undefined"
          @click="handleNavClick($event, item)"
        >
          {{ getLabel(item.label) }}
        </a>
      </div>
      <div class="nav-actions">
        <a class="nav-login" :href="sessionState === 'anonymous' ? loginHref('header-login') : hubHref('/', { entry: 'header-login' })">{{ sessionState === 'anonymous' ? text.login : text.enterHub }}</a>
        <button class="nav-lang" type="button" @click="toggleLocale">
          {{ langLabel }}
        </button>
      </div>
    </nav>
  </header>

  <button
    class="nav-theme"
    type="button"
    :aria-label="theme === 'dark' ? (isEnglish ? 'Switch to light mode' : '切换到浅色模式') : (isEnglish ? 'Switch to dark mode' : '切换到深色模式')"
    :title="theme === 'dark' ? (isEnglish ? 'Light mode' : '浅色模式') : (isEnglish ? 'Dark mode' : '深色模式')"
    :aria-pressed="theme === 'light'"
    @click="toggleTheme"
  >
    <svg v-if="theme === 'dark'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
    <svg v-else aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.98 13.1A9 9 0 0 1 10.9 3.02 9 9 0 1 0 20.98 13.1Z" /></svg>
    <span>{{ theme === 'dark' ? (isEnglish ? 'Light' : '浅色') : (isEnglish ? 'Dark' : '深色') }}</span>
  </button>

  <ModelList v-if="route.name === 'model-list'" :locale="locale" />
  <ModelDetail
    v-else-if="route.name === 'model-detail'"
    :model-id="route.modelId"
    :locale="locale"
  />
  <AppList v-else-if="route.name === 'app-list'" :locale="locale" />
  <AppDetail
    v-else-if="route.name === 'app-detail'"
    :app-id="route.appId"
    :route-search="currentSearch"
    :locale="locale"
  />
  <PublicContentView
    v-else-if="route.name === 'public-content'"
    :page="route.page"
    :locale="locale"
  />
  <LegalDocumentView
    v-else-if="route.name === 'legal-document'"
    :document="route.document"
    :locale="locale"
  />
  <FilmHomeView v-else-if="route.name !== 'external-login'" :locale="locale" />
  <footer class="site-footer">
    <div class="footer-inner">
      <span>{{ text.footerBrand }}</span>
      <span><a href="/developers">{{ isEnglish ? 'Developers' : '开发者' }}</a> · <a href="/docs">{{ isEnglish ? 'Docs' : '文档' }}</a> · <a href="/models">{{ isEnglish ? 'Models' : '模型目录' }}</a> · <a href="/apps">{{ isEnglish ? 'Apps' : '应用目录' }}</a></span>
      <span class="footer-legal-links"><a href="/terms">{{ isEnglish ? 'Terms' : '服务条款' }}</a><a href="/privacy">{{ isEnglish ? 'Privacy' : '隐私政策' }}</a></span>
    </div>
  </footer>
</template>
