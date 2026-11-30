/*!
 * Shredder feed and strip animation adapted from Ruji Labs Motion Patterns:
 * https://github.com/rujilabs/motion-patterns/tree/9165e0b97a392ff8915ab797f0363b209fca44c9/patterns/shredder
 *
 * Copyright (c) 2026 motion-patterns contributors. MIT License.
 * The full notice ships with the site at /licenses/motion-patterns.txt.
 */

import "../styles/shredder.css";

const STRIPS = 12;
const ALIGN_MS = 390;
const FEED_MS = 1120;
const DROP_MS = 470;

export async function shredPaper(
  rig: HTMLElement,
  main: HTMLElement,
  footer: HTMLElement,
  signal: AbortSignal,
) {
  const scene = rig.querySelector<HTMLElement>(".shred-scene")!;
  const feed = rig.querySelector<HTMLElement>(".shred-feed")!;
  const head = rig.querySelector<HTMLElement>(".shred-head")!;
  const out = rig.querySelector<HTMLElement>(".shred-out")!;
  const mainRect = main.getBoundingClientRect();
  const footerRect = footer.getBoundingClientRect();
  const viewportWidth = document.documentElement.clientWidth;
  const viewportHeight = document.documentElement.clientHeight;
  const top = Math.max(0, mainRect.top);
  const height = Math.min(viewportHeight, footerRect.bottom) - top;
  if (height <= 0 || mainRect.width <= 0) return;

  const slotY = Math.round(viewportHeight * 0.59);
  const scale = Math.min(570 / mainRect.width, (slotY - 24) / height, 0.85);
  const width = mainRect.width * scale;
  const travel = height * scale;
  const left = (viewportWidth - width) / 2;
  const alignX = left - mainRect.left;
  const alignY = slotY - travel - top;
  const position = (feedDistance: number) =>
    `translate(${alignX}px, ${alignY + feedDistance}px) scale(${scale})`;

  rig.style.setProperty("--shred-slot-y", `${slotY}px`);
  rig.style.setProperty("--shred-machine-inset", `${left - 28}px`);

  // Each strip holds a clipped copy of the printed sheet. Match the original
  // line wraps and scroll position, and keep live media and DOM IDs out.
  const sheet = document.createElement("div");
  sheet.className = "shred-document";
  sheet.style.width = `${mainRect.width}px`;
  sheet.style.height = `${height}px`;
  for (const [source, rect] of [[main, mainRect], [footer, footerRect]] as const) {
    const copy = source.cloneNode(true) as HTMLElement;
    copy.removeAttribute("id");
    copy.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
    copy.querySelectorAll("[autofocus]").forEach((node) => node.removeAttribute("autofocus"));
    copy.querySelectorAll("audio, canvas, iframe, script, video").forEach((node) => node.remove());
    copy.style.top = `${rect.top - top}px`;
    sheet.append(copy);
  }

  // The cut copies move in sync with the uncut sheet. They're clipped above
  // the bin and remain hidden until the paper comes through the head.
  const stripLayer = document.createElement("div");
  stripLayer.className = "shred-strips";
  Object.assign(stripLayer.style, {
    left: "17px",
    top: `${-travel}px`,
    width: `${width}px`,
    height: `${travel}px`,
  });
  const strips = Array.from({ length: STRIPS }, (_, index) => {
    const strip = document.createElement("div");
    strip.className = "shred-strip";
    const start = (index / STRIPS) * 100;
    const end = 100 - ((index + 1) / STRIPS) * 100;
    strip.style.clipPath = `inset(0 calc(${end}% + 0.7px) 0 calc(${start}% + 0.7px))`;
    strip.style.transformOrigin = `${((index + 0.5) / STRIPS) * 100}% 0`;
    const print = sheet.cloneNode(true) as HTMLElement;
    print.style.transform = `scale(${scale})`;
    strip.append(print);
    return strip;
  });
  stripLayer.append(...strips);
  out.prepend(stripLayer);
  sheet.style.left = `${mainRect.left}px`;
  sheet.style.top = `${top}px`;
  feed.style.height = "100%";
  feed.append(sheet);
  document.body.append(rig);

  // Resize and cancellation discard this stage without touching the live page.
  signal.addEventListener("abort", () => {
    rig.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
    rig.remove();
  }, { once: true });

  const align = { duration: ALIGN_MS, easing: "cubic-bezier(.22,.65,.33,1)", fill: "both" } as const;
  const appear = { duration: 245, delay: ALIGN_MS - 245, easing: "ease-out", fill: "both" } as const;
  await Promise.all([
    sheet.animate([{ transform: "none" }, { transform: position(0) }], align).finished,
    head.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], appear).finished,
    out.animate([{ opacity: 0 }, { opacity: 1 }], appear).finished,
  ]);
  signal.throwIfAborted();
  feed.style.height = "";

  const feedEnd = FEED_MS / (FEED_MS + DROP_MS);
  const timeline = { duration: FEED_MS + DROP_MS, easing: "linear", fill: "forwards" } as const;
  const fall = Math.max(14, out.clientHeight * 0.3);
  const paper = sheet.animate([
    { transform: position(0) },
    { transform: position(travel), offset: feedEnd },
    { transform: position(travel) },
  ], timeline);
  head.animate([
    { transform: "none" },
    { transform: "translateX(-0.5px)" },
    { transform: "translateX(0.5px)" },
    { transform: "none" },
  ], { duration: 100, iterations: Math.floor(FEED_MS / 100) });

  const cuts = strips.map((strip, index) => {
    const drift = (index - (STRIPS - 1) / 2) * 1.5;
    const turn = (index % 2 ? 1 : -1) * (1.6 + (index % 3) * 0.8);
    const split = (x: number, y: number, angle: number) =>
      `translate(${x}px, ${y}px) rotate(${angle}deg)`;
    return strip.animate([
      { transform: "none" },
      { transform: split(drift * 0.4, travel * 0.6, turn * 0.35), offset: 0.6 * feedEnd },
      { transform: split(drift, travel, turn), offset: feedEnd, easing: "cubic-bezier(.28,0,.78,.56)" },
      { transform: split(drift * 1.8, travel + fall + (index % 4) * 9, turn * 2.4) },
    ], timeline).finished;
  });
  await Promise.all([paper.finished, ...cuts]);
  await scene.animate([{ opacity: 1 }, { opacity: 0 }], {
    duration: 200,
    easing: "ease-in",
    fill: "forwards",
  }).finished;
}
