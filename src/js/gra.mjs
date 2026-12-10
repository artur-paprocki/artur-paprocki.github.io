// Ładowarka gry w teleoperację (pozycja 13 katalogu ruchu). Jedyna rzecz, którą strona pobiera „na zapas" (ok. 0,5 kB);
// silnik (gra-teleop.js) ładuje się dopiero, gdy scena zbliża się do widoku. Przy `prefers-reduced-motion: reduce`,
// bez JS i bez Canvas 2D zostaje kadr zastępczy, a przyciski gry pozostają ukryte.
const figures = document.querySelectorAll("[data-gra]");
if (figures.length && !matchMedia("(prefers-reduced-motion: reduce)").matches && document.createElement("canvas").getContext?.("2d")) {
  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      import("/js/gra/gra-teleop.js").then((m) => figures.forEach((f) => m.mount(f.querySelector(".gra-stage"))));
    },
    { rootMargin: "600px 0px" }
  );
  figures.forEach((f) => io.observe(f));
}
