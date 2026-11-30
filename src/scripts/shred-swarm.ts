export {};

const button = document.querySelector<HTMLButtonElement>("#shred-toggle");
const template = document.querySelector<HTMLTemplateElement>("#shredder-template");
const status = document.getElementById("shred-status");
const main = document.getElementById("main");
const footer = document.getElementById("contact");
const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const desktop = matchMedia("(min-width: 761px) and (hover: hover) and (pointer: fine)");

type Swarm = {
  start(): void;
  stop(reveal?: boolean): void;
  isRunning(): boolean;
};

let swarmLoad: Promise<Swarm> | undefined;

function loadSwarm(): Promise<Swarm> {
  swarmLoad ??= new Promise<Swarm>((resolve, reject) => {
    const host = window as Window & {
      SwarmCursors?: Swarm;
      SwarmCursorsConfig?: Record<string, string>;
    };
    if (host.SwarmCursors) {
      resolve(host.SwarmCursors);
      return;
    }

    host.SwarmCursorsConfig = { trigger: "none", hotkey: "" };
    const script = document.createElement("script");
    script.src = "/swarm-cursors.js";
    const finish = () => {
      clearTimeout(deadline);
      script.remove();
      if (host.SwarmCursors) resolve(host.SwarmCursors);
      else reject(new Error("Swarm unavailable"));
    };
    const deadline = window.setTimeout(finish, 3500);
    script.onload = finish;
    script.onerror = finish;
    document.head.append(script);
  }).catch((error: unknown) => {
    swarmLoad = undefined;
    throw error;
  });
  return swarmLoad;
}

const supported = () => desktop.matches && !reduced.matches;
const available = () =>
  supported() &&
  root.dataset.theme !== "f1" &&
  !root.dataset.preloader &&
  root.dataset.transition === "idle";

if (button && template && status && main && footer) {
  bindShredder(button, template, status, main, footer);
}

function bindShredder(
  trigger: HTMLButtonElement,
  template: HTMLTemplateElement,
  status: HTMLElement,
  main: HTMLElement,
  footer: HTMLElement,
) {
  let busy = false;
  const sync = () => { trigger.hidden = !supported(); };
  sync();
  reduced.addEventListener("change", sync);
  desktop.addEventListener("change", sync);

  const prepare = () => import("./shredder");
  const preload = () => {
    if (!available() || busy) return;
    void prepare().catch(() => {});
    void loadSwarm().catch(() => {});
  };
  trigger.addEventListener("pointerenter", preload);
  trigger.addEventListener("focus", preload);
  trigger.addEventListener("click", () => {
    if (!busy && available()) void run();
  });

  async function run() {
    busy = true;
    trigger.setAttribute("aria-disabled", "true");
    trigger.focus({ preventScroll: true });
    status.textContent = "Shredding the paper. Press Escape to cancel.";

    const session = new AbortController();
    const { signal } = session;
    const rig = template.content.firstElementChild!.cloneNode(true) as HTMLElement;
    const cancelButton = rig.querySelector<HTMLButtonElement>(".shred-cancel")!;
    let engine: Swarm | undefined;
    let revealTimer: number | undefined;
    let returnFocus = true;
    let outcome = "Paper restored.";
    const initialScroll = { x: scrollX, y: scrollY };

    const cancel = () => {
      if (engine?.isRunning()) engine.stop(false);
      else if (!engine) session.abort();
    };
    const cancelled = new Promise<null>((resolve) =>
      signal.addEventListener("abort", () => resolve(null), { once: true }),
    );

    cancelButton.addEventListener("click", cancel, { signal });
    document.addEventListener("keydown", (event) => {
      if (engine) return;
      if (event.key === "Escape") {
        event.preventDefault();
        cancel();
      } else if (event.key === "Tab") {
        trigger.focus({ preventScroll: true });
        returnFocus = false;
        cancel();
      }
    }, { signal });
    window.addEventListener("scroll", () => {
      if (!engine && (scrollX !== initialScroll.x || scrollY !== initialScroll.y)) cancel();
    }, { passive: true, signal });
    window.addEventListener("resize", cancel, { signal });
    window.addEventListener("pagehide", cancel, { signal });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancel();
    }, { signal });
    reduced.addEventListener("change", cancel, { signal });
    desktop.addEventListener("change", cancel, { signal });
    const theme = new MutationObserver(() => {
      if (!available()) cancel();
    });
    theme.observe(root, { attributeFilter: ["data-theme", "data-transition", "data-preloader"] });

    // Start both local loads together. If the swarm fails, the paper can still
    // finish its run and the untouched page will be revealed by cleanup.
    const swarm = loadSwarm().catch(() => null);
    try {
      const shredder = await Promise.race([prepare(), cancelled]);
      if (!shredder || !available()) return;
      const animation = shredder.shredPaper(rig, main, footer, signal);
      cancelButton.focus({ preventScroll: true });
      await animation;
      const ready = await Promise.race([swarm, cancelled]);
      if (signal.aborted || !available()) return;
      if (!ready) {
        outcome = "Paper restored. The rebuild animation is unavailable.";
        return;
      }

      rig.classList.add("is-covering");
      const exited = new Promise<void>((resolve) =>
        window.addEventListener("swarm:exit", () => resolve(), { once: true, signal }),
      );
      engine = ready;
      engine.start();
      if (!engine.isRunning()) return;

      const swarmView = document.querySelector("swarm-rebuild");
      const exitButton = swarmView?.shadowRoot?.querySelector<HTMLButtonElement>('[data-a="close"]');
      if (exitButton) {
        exitButton.setAttribute("aria-label", "Exit rebuild");
        exitButton.focus({ preventScroll: true });
        document.addEventListener("focusin", (event) => {
          if (event.target === swarmView || !engine?.isRunning()) return;
          returnFocus = false;
          cancel();
        }, { signal });
      }
      status.textContent = "The cursor swarm is rebuilding the paper.";
      // The existing swarm fades in its desk over 500 ms on its next frame.
      revealTimer = window.setTimeout(() => rig.remove(), 580);
      await exited;
    } catch {
      if (!signal.aborted) {
        outcome = "Paper restored. The animation is unavailable.";
        cancel();
      }
    } finally {
      clearTimeout(revealTimer);
      theme.disconnect();
      session.abort();
      rig.remove();
      trigger.removeAttribute("aria-disabled");
      busy = false;
      status.textContent = outcome;
      if (returnFocus && available()) trigger.focus({ preventScroll: true });
    }
  }
}
