// Polish typography at build time (skill `sklad`, vault: .claude/skills/sklad/).
//
// Inside <article> of Polish pages, replaces the ordinary space with a
// non-breaking one (U+00A0) after one-letter words (a, i, o, u, w, z — any
// case) and between a number and the word or unit after it ("22 procent",
// "13 500"), so no lone letter or bare number ends a line.
//
// Why a build transform and not the text: draft.md feeds the narrator and the
// reading-sync time map; the source stays plain. Registered AFTER the
// reading-sync transform, so sentence matching sees the original spaces.
// Only text between tags is touched — never attributes, <script>, <style>,
// <pre> or <code>.

const SKIP = /^<(script|style|pre|code|textarea)\b/i;
const ONE_LETTER = /(^|[\s („«–—])([aiouwzAIOUWZ]) (?=\S|$)/g;
const NUMBER_WORD = /(\d) (?=[\d%\p{L}])/gu;
// an abbreviation stays with the number it introduces: "ok. 13 500", "nr 5", "s. 12"
const ABBR_NUMBER = /(^|[\s („])(ok\.|ca\.|nr|s\.|str\.|ul\.|godz\.|§) (?=\d)/g;

/** Applies the substitutions to plain text (no tags). Exported for tests. */
export function nbspText(text) {
  let prev;
  let out = text;
  // loop: "a i w domu" has one-letter words in a row, and each match consumes
  // the space the next one needs as its left boundary
  do { prev = out; out = out.replace(ONE_LETTER, "$1$2 "); } while (out !== prev);
  return out.replace(NUMBER_WORD, "$1 ").replace(ABBR_NUMBER, "$1$2 ");
}

/** Applies nbspText to every text run inside <article>…</article>. */
export function nbspHtml(html) {
  const start = html.indexOf("<article");
  const end = html.lastIndexOf("</article>");
  if (start < 0 || end < start) return html;
  const head = html.slice(0, start);
  const body = html.slice(start, end);
  const tail = html.slice(end);
  const parts = body.split(/(<[^>]+>)/);
  let skipUntil = null;
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (p.startsWith("<")) {
      if (skipUntil) { if (new RegExp(`^</${skipUntil}\\b`, "i").test(p)) skipUntil = null; continue; }
      const m = p.match(SKIP);
      if (m && !p.endsWith("/>")) skipUntil = m[1];
      continue;
    }
    if (!skipUntil && p) parts[i] = nbspText(p);
  }
  return head + parts.join("") + tail;
}

export function typografiaPlTransform(eleventyConfig) {
  eleventyConfig.addTransform("typografia-pl", function (content) {
    const outputPath = (this.page && this.page.outputPath) || "";
    if (typeof content !== "string" || !String(outputPath).endsWith(".html")) return content;
    if (!/<html[^>]*\blang="pl/i.test(content)) return content;
    return nbspHtml(content);
  });
}
