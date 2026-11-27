// @ts-check
import { readFileSync } from "node:fs";
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// The same grammar is used by the VS Code extension (editors/vscode).
const beezGrammar = JSON.parse(
  readFileSync(new URL("../../editors/vscode/syntaxes/beez.tmLanguage.json", import.meta.url), "utf8"),
);

// Adds a "Run in playground" button to every Beez code block.
const runButtons = `
const enc = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\\+/g, "-").replace(/\\//g, "_").replace(/=+$/, "");
const label = document.documentElement.lang === "id" ? "▶ Jalankan di playground" : "▶ Run in playground";
for (const pre of document.querySelectorAll('pre[data-language="beez"]')) {
  const frame = pre.closest("figure");
  if (!frame || frame.dataset.run) continue;
  frame.dataset.run = "1";
  const copy = frame.querySelector("button[data-code]");
  const code = copy ? copy.dataset.code.replace(/\\u007f/g, "\\n") : pre.innerText;
  const a = document.createElement("a");
  a.className = "beez-run";
  a.href = "/play/#code=" + enc(code.trimEnd() + "\\n");
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = label;
  frame.after(a);
}`;

export default defineConfig({
  site: "https://beez.dev",
  integrations: [
    starlight({
      title: "Beez",
      description: "A friendly programming language for beginners that compiles to JavaScript.",
      logo: { src: "./src/assets/logo.svg" },
      favicon: "/favicon.svg",
      social: [{ icon: "github", label: "GitHub", href: "https://github.com/AhzamyCode/beez-lang" }],
      editLink: { baseUrl: "https://github.com/AhzamyCode/beez-lang/edit/main/apps/site/" },
      customCss: ["./src/styles/custom.css"],
      head: [{ tag: "script", attrs: { type: "module" }, content: runButtons }],
      defaultLocale: "root",
      locales: {
        root: { label: "English", lang: "en" },
        id: { label: "Bahasa Indonesia", lang: "id" },
      },
      expressiveCode: {
        shiki: { langs: [{ ...beezGrammar, name: "beez", aliases: ["bz"] }] },
      },
      sidebar: [
        {
          label: "Get started",
          translations: { id: "Mulai" },
          items: [
            { slug: "docs/get-started/introduction" },
            { slug: "docs/get-started/installation" },
            { slug: "docs/get-started/first-program" },
            { slug: "docs/get-started/playground" },
          ],
        },
        {
          label: "Tutorial",
          items: [{ autogenerate: { directory: "docs/tutorial" } }],
        },
        {
          label: "Guides",
          translations: { id: "Panduan" },
          items: [{ autogenerate: { directory: "docs/guides" } }],
        },
        {
          label: "Reference",
          translations: { id: "Referensi" },
          items: [
            { slug: "docs/reference/syntax" },
            { slug: "docs/reference/values-and-types" },
            { slug: "docs/reference/operators" },
            { slug: "docs/reference/builtins" },
            { slug: "docs/reference/rules" },
            { slug: "docs/reference/cli" },
            { slug: "docs/reference/errors" },
          ],
        },
        {
          label: "Community",
          translations: { id: "Komunitas" },
          items: [{ autogenerate: { directory: "docs/community" } }],
        },
      ],
    }),
  ],
});
