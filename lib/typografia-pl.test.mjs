import { test } from "node:test";
import assert from "node:assert/strict";
import { nbspText, nbspHtml } from "./typografia-pl.mjs";

const NB = " ";

test("one-letter words get a non-breaking space, also in a row", () => {
  assert.equal(nbspText("dom i w ogrodzie"), `dom i${NB}w${NB}ogrodzie`);
  assert.equal(nbspText("W 1930 roku"), `W${NB}1930${NB}roku`);
  assert.equal(nbspText("(a potem)"), `(a${NB}potem)`);
});

test("numbers stay with the next word or group", () => {
  assert.equal(nbspText("22 procent i 13 500 dolarów"), `22${NB}procent i${NB}13${NB}500${NB}dolarów`);
  assert.equal(nbspText("około ok. 13 500 i nr 5"), `około ok.${NB}13${NB}500${NB}i${NB}nr${NB}5`);
});

test("longer words and attributes are untouched", () => {
  assert.equal(nbspText("pies ma kota"), "pies ma kota");
  const html = '<html lang="pl"><article><a title="a b">i tak</a><code>a b</code><p>o nim</p></article></html>';
  assert.equal(nbspHtml(html), `<html lang="pl"><article><a title="a b">i${NB}tak</a><code>a b</code><p>o${NB}nim</p></article></html>`);
});

test("one-letter word before an inline tag keeps the link on its line", () => {
  assert.equal(nbspHtml('<article>czytaj w <a href="x">raporcie</a></article>'), `<article>czytaj w${NB}<a href="x">raporcie</a></article>`);
});

test("text outside <article> is untouched", () => {
  assert.equal(nbspHtml("<nav>i tak</nav><article>i tak</article>"), `<nav>i tak</nav><article>i${NB}tak</article>`);
});
