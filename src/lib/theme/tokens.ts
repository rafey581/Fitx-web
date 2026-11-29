/**
 * Design tokens for the FITX site.
 *
 * These are the *defaults*. The admin Theme Settings page stores overrides in
 * the `settings` table (`group = "theme"`); at render time we turn those into
 * CSS custom properties on `<html>` so every Tailwind utility reacts to them.
 *
 * Defaults are taken from the reference design (PRD section 16.1) and are
 * approximate until the client supplies brand files.
 */
/**
 * Curated font options. Times New Roman is the site-wide family; legacy names
 * remain available so saved theme settings keep validating.
 */
export const FONT_OPTIONS = [
  "Times New Roman",
  "Montserrat",
  "Inter",
  "Playfair Display",
] as const;
export type FontOption = (typeof FONT_OPTIONS)[number];

export const defaultTheme = {
  /** Primary call-to-action / eyebrow accent. */
  accent: "#FF4B00",
  /** Navy caption bars and dark panels. */
  navy: "#1E2330",
  /** Near-black used for the footer and body copy on light sections. */
  ink: "#0D0A10",
  /** Footer background. */
  footer: "#0D0A10",
  /** Page background. */
  background: "#FFFFFF",
  /** Default text colour. */
  foreground: "#171717",
  /** Muted body text ("body grey"). */
  muted: "#5B5F6B",

  /** Site-wide font family. */
  headingFont: "Times New Roman",
  bodyFont: "Times New Roman",
  serifFont: "Times New Roman",

  /** Corner radius used by buttons and cards. */
  radius: "0.5rem",
} as const;

export type ThemeTokens = {
  [K in keyof typeof defaultTheme]: string;
};

/** CSS custom property names used to expose theme values to Tailwind. */
export const themeVarNames = {
  accent: "--brand-accent",
  navy: "--brand-navy",
  ink: "--brand-ink",
  footer: "--brand-footer",
  background: "--brand-background",
  foreground: "--brand-foreground",
  muted: "--brand-muted",
  headingFont: "--brand-font-heading",
  bodyFont: "--brand-font-body",
  serifFont: "--brand-font-serif",
  radius: "--brand-radius",
} as const satisfies Record<keyof ThemeTokens, string>;

/**
 * Map saved font settings to the site-wide family so every theme uses
 * "Times New Roman", Times, serif.
 */
const FONT_CSS_VAR: Record<string, string> = {
  "Times New Roman": "Times New Roman,Times,serif",
  Montserrat: "Times New Roman,Times,serif",
  Inter: "Times New Roman,Times,serif",
  "Playfair Display": "Times New Roman,Times,serif",
};

/**
 * Serialise a theme into a CSS `:root { ... }` rule. Used by the root layout to
 * inject DB-driven theme settings. Values are sanitised to avoid breaking out
 * of the declaration.
 */
export function themeToCss(theme: Partial<ThemeTokens>): string {
  const merged = { ...defaultTheme, ...theme } as ThemeTokens;
  const declarations = Object.entries(themeVarNames)
    .map(([key, cssVar]) => {
      const raw = merged[key as keyof ThemeTokens] ?? "";
      const isFontKey = key.endsWith("Font");
      let value = String(raw)
        .replace(/[;{}<>"]/g, "")
        .trim();
      if (isFontKey && FONT_CSS_VAR[value]) value = FONT_CSS_VAR[value];
      return `${cssVar}:${value};`;
    })
    .join("");

  return `:root{${declarations}}`;
}
