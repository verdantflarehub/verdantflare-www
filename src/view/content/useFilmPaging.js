import { computed, onMounted, onBeforeUnmount, ref, watch } from "vue";
import { screens } from "./filmNavigation";

// The route owns the current screen. Wheel, touch and keyboard only request a step.
export function useFilmPaging(props, emit) {
  const stage = ref(null);
  const story = ref(null);
  const step = ref("100%");
  const index = computed(() => screens.indexOf(props.section));
  const next = computed(() => screens[index.value + 1]);
  watch(index, (to, from) => {
    step.value = to > from ? "100%" : "-100%";
  });

  function readingEdges() {
    const text = story.value;
    if (!text) return;
    text.classList.toggle("more-above", text.scrollTop > 1);
    text.classList.toggle("more-below", text.scrollTop + text.clientHeight < text.scrollHeight - 1);
  }

  watch(
    story,
    (text, _, onCleanup) => {
      if (!text) return;
      const resize = new ResizeObserver(readingEdges);
      resize.observe(text);
      for (const p of text.children) resize.observe(p);
      onCleanup(() => resize.disconnect());
      readingEdges();
    },
    { flush: "post" },
  );

  function canPage() {
    return !document.querySelector("#drawer:not([hidden]), dialog[open]");
  }

  function turn(by, event) {
    if (event?.ctrlKey || event?.metaKey || event?.altKey || event?.shiftKey || event?.button > 0) return;
    event?.preventDefault();
    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    const text = story.value;
    if (text && (by < 0 ? text.scrollTop > 1 : text.scrollTop + text.clientHeight < text.scrollHeight - 1)) {
      // Leave the last line visible to make it easy to pick up where you stopped.
      text.scrollBy({ top: by * Math.max(1, text.clientHeight - 58), behavior });
      return;
    }

    const height = next.value ? stage.value.offsetHeight : document.documentElement.scrollHeight;
    const end = Math.max(0, height - innerHeight);
    if (by < 0 ? scrollY > 1 : scrollY < end - 1) {
      window.scrollTo({ top: Math.max(0, Math.min(end, scrollY + by * innerHeight)), behavior });
      return;
    }

    const target = screens[index.value + by];
    if (target) emit("navigate", target);
  }

  // Count a trackpad flick and its inertial tail as a single input.
  let lastWheel = -Infinity,
    travel = 0,
    stepped = false;
  function wheel(event) {
    if (
      event.defaultPrevented ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      Math.abs(event.deltaY) <= Math.abs(event.deltaX) ||
      !canPage()
    )
      return;
    event.preventDefault();
    const now = performance.now();
    if (now - lastWheel > 180) {
      travel = 0;
      stepped = false;
    }
    lastWheel = now;
    if (stepped) return;
    travel += event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
    if (Math.abs(travel) < 12) return;
    stepped = true;
    turn(Math.sign(travel));
  }

  let start;
  function touchStart(event) {
    start = event.touches.length === 1 && canPage() ? event.touches[0] : null;
  }
  function touchEnd(event) {
    if (!start || event.touches.length || !canPage() || !window.getSelection()?.isCollapsed) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX,
      dy = end.clientY - start.clientY;
    start = null;
    if (Math.abs(dy) > Math.max(54, Math.abs(dx) * 1.7)) turn(dy < 0 ? 1 : -1);
  }

  function keydown(event) {
    if (event.defaultPrevented || !canPage()) return;
    const by = { ArrowUp: -1, PageUp: -1, ArrowDown: 1, PageDown: 1 }[event.key];
    if (!by) return;
    if (event.repeat) event.preventDefault();
    else turn(by, event);
  }

  onMounted(() => window.addEventListener("wheel", wheel, { passive: false }));
  onBeforeUnmount(() => window.removeEventListener("wheel", wheel));
  return { stage, story, step, next, turn, touchStart, touchEnd, keydown, readingEdges };
}
