import { describe, expect, it, vi } from "vitest";

// next-intl's middleware needs Next's runtime; the matcher under test is plain data.
vi.mock("next-intl/middleware", () => ({ default: () => () => undefined }));

const { config } = await import("@/middleware");

// The paths next-intl handles. Next matches the whole path against the pattern.
const handled = (path: string) =>
  config.matcher.some((pattern) => new RegExp(`^${pattern}$`).test(path));

describe("middleware matcher", () => {
  it("leaves the guides proxied to their own project alone, in both languages", () => {
    for (const path of [
      "/profile-guide",
      "/image-guide",
      "/es/profile-guide",
      "/es/profile-guide/assets/img/og-image.png",
      "/es/image-guide",
    ]) {
      expect(handled(path), path).toBe(false);
    }
  });

  it("still handles the site's own pages", () => {
    for (const path of ["/", "/en", "/tools", "/en/tools", "/es/blog"]) {
      expect(handled(path), path).toBe(true);
    }
  });
});
