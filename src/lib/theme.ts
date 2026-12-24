export type Theme = "dark" | "light";

export const THEME_KEY = "theme";

/** Browser toolbar colour; matches --color-ink in globals.css. */
export const THEME_COLOR: Record<Theme, string> = {
  dark: "#020c10",
  light: "#eff8f9",
};

/** Inline script: applies the visitor's saved theme before the first paint. */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="light"){document.documentElement.dataset.theme="light";var m=document.querySelector('meta[name="theme-color"]');if(m)m.content="${THEME_COLOR.light}"}}catch(e){}`;
