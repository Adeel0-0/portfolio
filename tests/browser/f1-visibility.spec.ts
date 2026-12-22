import { expect, test } from "@playwright/test";
import { F1_PUBLIC } from "../../src/lib/theme-state";

// What a visitor sees while F1 mode is still in development. The F1 journeys in
// the other specs open a preview tab first; these start like a normal visit.
test.skip(F1_PUBLIC, "F1 mode is public: its button shows for everyone");

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

test("visitors get no F1 button on any page or screen size", async ({ page }) => {
  for (const route of ["/", "/projects/", "/projects/sefgh/", "/about/", "/not-a-page/"]) {
    await page.goto(route);
    // theme.ts sets this once it has decided whether to show the button.
    await expect(page.locator("html")).toHaveAttribute("data-transition", "idle");
    for (const width of [320, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await expect(page.locator("#theme-toggle"), `${route} ${width}`).toBeHidden();
    }
  }
});

test("a visitor who chose F1 earlier gets Preprint, not a mode with no exit", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("portfolio-theme", "f1"));
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-transition", "idle");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "professional");
  await expect(page.locator("#theme-toggle")).toBeHidden();
});

test("?mode=f1 previews F1 with its button, in that tab only", async ({
  page,
  context,
}) => {
  await page.goto("/?mode=f1");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "f1");
  await expect(page.locator("#theme-toggle")).toBeVisible();

  // The preview follows the tab through the site, and the button leads out.
  await page.goto("/about/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "f1");
  await page.locator("#theme-toggle").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "professional");
  await page.locator("#theme-toggle").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "f1");

  // A new tab in the same browser is an ordinary visit again.
  const other = await context.newPage();
  await other.emulateMedia({ reducedMotion: "reduce" });
  await other.goto("/");
  await expect(other.locator("html")).toHaveAttribute("data-transition", "idle");
  await expect(other.locator("html")).toHaveAttribute("data-theme", "professional");
  await expect(other.locator("#theme-toggle")).toBeHidden();
});
