const SINGLE_TARGETS = ".head, .split__content, .frame, .footer__cta, .prose, .prose-block.narrow, .carousel";
const GROUP_TARGETS = ".cards, .steps, .rows, .areas, .area, .area__cities, .footer__grid, .actions-grid";
const STAGGER_MS = 80;
const MAX_STAGGER_STEPS = 6;
const REVEAL_DURATION_MS = 1800;
const HIDE_NAV_AFTER_PX = 240;
const SHOW_CALL_AFTER_PX = 360;
const SCROLL_TOLERANCE_PX = 4;

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const setStep = (element: HTMLElement, step: number) => {
  element.style.setProperty("--i", String(step));
};

const collectRevealTargets = (): HTMLElement[] => {
  const targets: HTMLElement[] = [];

  document.querySelectorAll<HTMLElement>(SINGLE_TARGETS).forEach((element) => {
    setStep(element, 0);
    targets.push(element);
  });

  document.querySelectorAll<HTMLElement>(GROUP_TARGETS).forEach((group) => {
    Array.from(group.children)
      .filter((child): child is HTMLElement => child instanceof HTMLElement && !(child instanceof HTMLScriptElement))
      .forEach((child, index) => {
        setStep(child, Math.min(index, MAX_STAGGER_STEPS));
        targets.push(child);
      });
  });

  return targets;
};

const finishReveal = (element: HTMLElement) => {
  const step = Number(element.style.getPropertyValue("--i"));
  window.setTimeout(
    () => element.classList.remove("rv", "is-in"),
    REVEAL_DURATION_MS + step * STAGGER_MS,
  );
};

const initReveal = () => {
  if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry) => {
          const element = entry.target as HTMLElement;
          observer.unobserve(element);
          element.classList.add("is-in");
          finishReveal(element);
        });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );

  collectRevealTargets().forEach((element) => {
    element.classList.add("rv");
    observer.observe(element);
  });
};

const initScrollState = () => {
  const nav = document.getElementById("nav");
  const callbar = document.getElementById("callbar");
  const footer = document.querySelector(".footer");
  let footerVisible = false;
  let lastY = window.scrollY;
  let frameRequested = false;

  const update = () => {
    const y = window.scrollY;
    const scrollingDown = y > lastY + SCROLL_TOLERANCE_PX;
    const scrollingUp = y < lastY - SCROLL_TOLERANCE_PX;

    if (nav && !nav.classList.contains("is-open")) {
      if (y > HIDE_NAV_AFTER_PX && scrollingDown) nav.classList.add("nav--hidden");
      if (y <= HIDE_NAV_AFTER_PX || scrollingUp) nav.classList.remove("nav--hidden");
    }

    callbar?.classList.toggle("is-shown", y > SHOW_CALL_AFTER_PX && !footerVisible);
    lastY = y;
    frameRequested = false;
  };

  const onScroll = () => {
    if (frameRequested) return;
    frameRequested = true;
    requestAnimationFrame(update);
  };

  if (footer && "IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      footerVisible = entry.isIntersecting;
      update();
    }).observe(footer);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  requestAnimationFrame(update);
};

initReveal();
initScrollState();
