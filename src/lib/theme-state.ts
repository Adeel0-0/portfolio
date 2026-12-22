export type Theme = "professional" | "f1";
/**
 * F1 mode is hidden from visitors while the site is in development (owner,
 * 2026-12-22). Set this to true to give everyone the header button again.
 * Until then, opening any page with ?mode=f1 previews F1 in that tab.
 */
export const F1_PUBLIC: boolean = false;
/** sessionStorage key, "1" in a tab that opened a ?mode=f1 link. */
export const F1_PREVIEW_KEY = "f1-preview";
export const THEME_COLORS: Record<Theme, string> = {
  // The internal id stays "professional" for stored choices; it is the Preprint look.
  professional: "#e9e6df",
  f1: "#0b0c0f",
};
export function parseTheme(value: string | null): Theme {
  return value === "f1" ? "f1" : "professional";
}
export class ThemeSession {
  desired: Theme;
  active = false;
  private generation = 0;
  constructor(theme: Theme) {
    this.desired = theme;
  }
  request(): { id: number; target: Theme; interrupted: boolean } {
    const interrupted = this.active;
    this.desired = this.desired === "professional" ? "f1" : "professional";
    this.active = true;
    return { id: ++this.generation, target: this.desired, interrupted };
  }
  isCurrent(id: number): boolean {
    return id === this.generation && this.active;
  }
  finish(): Theme {
    this.active = false;
    this.generation++;
    return this.desired;
  }
}
