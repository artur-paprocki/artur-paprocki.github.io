---
title: "Who Will Teach the Robots"
description: "An essay on how embodied AI, artificial intelligence with a body, will redefine physical work the way large language models are redefining mental work — and why robots will be taught by those who can imagine a world that does not exist yet."
date: 2026-11-30
work: kto-uczy-roboty
heroLight: ill-kto-uczy-roboty-1400
heroDark: dill-kto-uczy-roboty-1400
heroAlt: "A round table seen from above: a graphic designer with a sheet of paper, a software specialist with a laptop, an engineer with a technical drawing, and in the fourth seat an orange robot arm — a loose pencil sketch with watercolour"
readingTime: 7
audio: /assets/audio/who-will-teach-the-robots-en.mp3
theses:
  - "Just as large language models, LLMs for short, are redefining mental work, Embodied AI, artificial intelligence with a body, will redefine physical work."
  - "So human work shifts from doing toward teaching."
  - "Imagination and courage, then, are the skills of a teacher of machines."
---

<style>
/* Draw-in wejścia dla schematów E3, E4, E8, E15 — ta sama pozycja katalogu §6 co .arrive
   w motion.css: klasę .awake nadaje observe.mjs przy pierwszym wejściu w widok
   ([data-awake] na korzeniu <svg>). Bez JS i przy reduced-motion nic poniżej nie działa,
   więc schemat jest od razu kompletny. Ruch: kreska rysuje się (.ke-d, pathLength=1)
   albo element wyłania się (.ke-f: kreski przerywane, wypełnienia, napisy).
   Kolejność = opóźnienie --ke-d na elemencie. Geometria się nie zmienia (CLS 0). */
@media (scripting: enabled) and (prefers-reduced-motion: no-preference) {
  .ke[data-awake] .ke-d {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
  }

  .ke[data-awake]:not(.awake) .ke-d,
  .ke[data-awake]:not(.awake) .ke-f {
    opacity: 0;
  }

  .ke.awake .ke-d {
    animation: ke-draw .9s var(--ease-gesture-fallback, cubic-bezier(.3, .7, .2, 1)) var(--ke-d, 0ms) both;
    animation-timing-function: var(--ease-gesture, cubic-bezier(.3, .7, .2, 1));
  }

  .ke.awake .ke-f {
    animation: ke-fade .5s var(--ease-gesture-fallback, cubic-bezier(.3, .7, .2, 1)) var(--ke-d, 0ms) both;
    animation-timing-function: var(--ease-gesture, cubic-bezier(.3, .7, .2, 1));
  }
}

@keyframes ke-draw {
  0% {
    stroke-dashoffset: 1;
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  100% {
    stroke-dashoffset: 0;
    opacity: 1;
  }
}

@keyframes ke-fade {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

</style>

One idea from Janusz Kaniewski has stayed with me. He was a Polish car designer who co-designed [the Ferrari California and the 458 Italia](https://culture.pl/en/article/edgy-new-car-designs-from-poland) and left behind a book, [“Design. Wykłady i rozmowy o projektowaniu przyszłości”](https://thepolishbookstore.com/en/p/201072/design-wyklady-i-rozmowy-o-projektowaniu-przyszlosci) (“Design: Lectures and Conversations on Designing the Future”). I give it the way I remember it, not as a quote: if you want to make products or services for people, imagine the world they will live in. His Ferrari example stuck in my head: status will be shown by the car keys alone, not by owning the car. The point is that status will stop coming from owning things, and whoever wants to design for such a world has to imagine it first.

<figure class="still-ill" data-wstawka>
<img src="/assets/stills/ferrari-458-italia.jpg" alt="A white Ferrari 458 Italia seen from the front" loading="lazy" style="display:block;width:100%;height:auto">
<figcaption>Ferrari 458 Italia, one of the cars Kaniewski worked on. Photo: Vauxford, Wikimedia Commons, CC BY-SA 4.0.</figcaption>
</figure>

I run Veles Productions, a creative production company in Warsaw: film, television, virtual production, motion capture. I had to take a similar step myself. I had to imagine a world without the products and services we see today, for example without film production in its current form, the very form I practise.

<figure class="still-ill" data-wstawka>
<iframe src="https://www.youtube-nocookie.com/embed/ECIYtVGmYPY?start=289&end=302&hl=en" title="Janusz Kaniewski at TEDxPoznan on designing the future" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>
<figcaption>Janusz Kaniewski (TEDxPoznań, 2014, in Polish): “What will this city look like? Designing now, I have to know what the context will be where my project will stand in 10 to 15 years.”</figcaption>
</figure>

## 2022 and Veles Systems

I call my first conversation with ChatGPT 3.5, in 2022, a game of chess in the head. Judging a game by a single move is a bad idea: whoever sees five moves ahead sees that the whole field is changing, and a move that loses today may win in the future. Today that move, to me, looks like giving up part of my own work.

I understood then that it would be very hard to say which skills people will need a few years from now. This is how I see it: skills based on knowledge are moving into the background. Courage and thinking about the future, that is, the ability to imagine it, are moving to the front. That is how Veles Systems was born, my second company: motion data for machines, automation of story production, and robots.

<figure class="os">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 290" width="100%" style="display:block;max-width:480px;margin:0 auto;height:auto" role="img" aria-labelledby="e3-t e3-d" class="ke" id="e3" data-awake="">
<title id="e3-t">Knowledge falls, courage and imagination rise</title>
<desc id="e3-d">Two curves over time. Knowledge falls from left to right. Courage and imagination rise. Only the direction is shown, no numbers.</desc>
<style>
.ke{--i:var(--ink,#211F1C);--m:var(--muted,#6E6A62);--a:var(--accent,#3D4E81);--r:var(--rule,#ECE8E0);--p:var(--panel,#F5F2EB)}
@media (prefers-color-scheme:dark){.ke{--i:var(--ink,#E8E4DA);--m:var(--muted,#9A968C);--a:var(--accent,#93A5D6);--r:var(--rule,#2A2D35);--p:var(--panel,#1E2128)}}
.ke text{font-family:var(--sans,ui-sans-serif,system-ui,sans-serif);font-size:15px;fill:var(--i)}
.ke .ke-m{fill:var(--m);font-size:14px}
.ke .ke-a{fill:var(--a);font-weight:600}
.ke .ke-os{stroke:var(--m);stroke-width:2;fill:none;stroke-linecap:round}
.ke .ke-lin-i{stroke:var(--i);stroke-width:2.5;fill:none;stroke-linecap:round}
.ke .ke-lin-a{stroke:var(--a);stroke-width:3;fill:none;stroke-linecap:round}
</style>
<defs>
<marker id="e3-gi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke="var(--i)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></marker>
<marker id="e3-ga" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke="var(--a)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></marker>
<marker id="e3-go" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke="var(--m)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker>
</defs>
<g id="e3-osie">
<path class="ke-os" d="M30 255 L382 255" marker-end="url(#e3-go)"/>
<text class="ke-m" x="382" y="277" text-anchor="end">time</text>
<text class="ke-m" x="30" y="277">2022</text>
</g>
<g id="e3-wiedza">
<path id="e3-krzywa-wiedza" class="ke-lin-i ke-d" pathLength="1" d="M40 78 C 140 86 240 170 362 218" marker-end="url(#e3-gi)"/>
<circle id="e3-kropka-wiedza" class="ke-f" cx="40" cy="78" r="5" fill="var(--i)"/>
<text class="ke-f" style="--ke-d:900ms" x="362" y="242" text-anchor="end">knowledge falls</text>
</g>
<g id="e3-odwaga">
<path id="e3-krzywa-odwaga" class="ke-lin-a ke-d" style="--ke-d:1300ms" pathLength="1" d="M40 218 C 150 206 250 126 362 72" marker-end="url(#e3-ga)"/>
<circle id="e3-kropka-odwaga" class="ke-f" style="--ke-d:1300ms" cx="40" cy="218" r="5" fill="var(--a)"/>
<text class="ke-a ke-f" style="--ke-d:2200ms" x="362" y="50" text-anchor="end">courage and imagination rise</text>
</g>
<text class="ke-m" x="40" y="132">direction, not a measurement</text>
</svg>
</figure>

## A team from opposite ends of the skill map

At Telewizja Polska, Poland’s public broadcaster, I headed the graphics studio. On my own initiative I also took on projects deploying real-time graphics in the Vizrt system, the kind of graphics a computer draws on the fly, while the show is on air.

What I enjoyed most, though, was building a workplace where graphic designers, IT specialists and engineers, people from opposite ends of the skill map and very different in temperament too, become one whole. They had to be taught to get along.

Today new team members are joining that table. First agents, programs you can hand a whole task to, and now also machines that move in the real world. Organising their work and teaching them is the same job I have known for years, only with a new kind of colleague at the table. With people and with machines it starts the same way: you have to agree on a common language and on who does what.

<figure class="os">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 335" width="100%" style="display:block;max-width:480px;margin:0 auto;height:auto" role="img" aria-labelledby="e4-t e4-d" class="ke" id="e4" data-awake="">
<title id="e4-t">The team table: designers, IT specialists, engineers, joined by an agent and a machine</title>
<desc id="e4-d">A round table with five seats. Three are taken by people: designers, IT specialists and engineers. The other two, drawn with dashed lines, are taken by an agent and a machine.</desc>
<style>
.ke{--i:var(--ink,#211F1C);--m:var(--muted,#6E6A62);--a:var(--accent,#3D4E81);--r:var(--rule,#ECE8E0);--p:var(--panel,#F5F2EB)}
@media (prefers-color-scheme:dark){.ke{--i:var(--ink,#E8E4DA);--m:var(--muted,#9A968C);--a:var(--accent,#93A5D6);--r:var(--rule,#2A2D35);--p:var(--panel,#1E2128)}}
.ke text{font-family:var(--sans,ui-sans-serif,system-ui,sans-serif);font-size:15px;fill:var(--i)}
.ke .ke-a{fill:var(--a);font-weight:600}
.ke .ke-stol{fill:var(--p);stroke:var(--m);stroke-width:2}
.ke .ke-miejsce{fill:var(--bg,transparent);stroke:var(--i);stroke-width:2.5}
.ke .ke-glowa{fill:var(--i)}
.ke .ke-nowy-obrys{fill:none;stroke:var(--a);stroke-width:2.5;stroke-dasharray:5 5;stroke-linecap:round}
.ke .ke-nowy-kreska{fill:none;stroke:var(--a);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
.ke .ke-nowy-wezel{fill:var(--a)}
</style>
<circle id="e4-stol" class="ke-stol ke-d" pathLength="1" cx="200" cy="172" r="76"/>
<g id="e4-ludzie">
<g id="e4-grafik" class="ke-czlowiek ke-f" style="--ke-d:700ms" transform="translate(200 44)"><circle class="ke-miejsce" r="22"/><circle class="ke-glowa" r="8"/></g>
<text class="ke-f" style="--ke-d:700ms" x="200" y="14" text-anchor="middle">designers</text>
<g id="e4-informatyk" class="ke-czlowiek ke-f" style="--ke-d:1000ms" transform="translate(322 132)"><circle class="ke-miejsce" r="22"/><circle class="ke-glowa" r="8"/></g>
<text class="ke-f" style="--ke-d:1000ms" x="322" y="171" text-anchor="middle">IT people</text>
<g id="e4-inzynier" class="ke-czlowiek ke-f" style="--ke-d:1300ms" transform="translate(275 276)"><circle class="ke-miejsce" r="22"/><circle class="ke-glowa" r="8"/></g>
<text class="ke-f" style="--ke-d:1300ms" x="275" y="315" text-anchor="middle">engineers</text>
</g>
<g id="e4-nowi">
<g id="e4-agent" class="ke-nowy ke-f" style="--ke-d:2100ms" transform="translate(125 276)">
<circle class="ke-nowy-obrys" r="22"/>
<path class="ke-nowy-kreska ke-d" style="--ke-d:2300ms" pathLength="1" d="M-9 7 L0 -8 L9 7 Z"/>
<circle class="ke-nowy-wezel" cx="-9" cy="7" r="3.2"/><circle class="ke-nowy-wezel" cx="0" cy="-8" r="3.2"/><circle class="ke-nowy-wezel" cx="9" cy="7" r="3.2"/>
</g>
<text class="ke-a ke-f" style="--ke-d:2300ms" x="125" y="315" text-anchor="middle">agent</text>
<g id="e4-maszyna" class="ke-nowy ke-f" style="--ke-d:2800ms" transform="translate(78 132)">
<rect class="ke-nowy-obrys" x="-22" y="-22" width="44" height="44" rx="8"/>
<path class="ke-nowy-kreska ke-d" style="--ke-d:3000ms" pathLength="1" d="M-12 11 L-12 2 L0 -6 L11 -1"/>
<circle class="ke-nowy-wezel" cx="-12" cy="11" r="3.2"/><circle class="ke-nowy-wezel" cx="0" cy="-6" r="3.2"/>
<path class="ke-nowy-kreska ke-d" style="--ke-d:3300ms" pathLength="1" d="M11 -1 L16 -6 M11 -1 L16 4"/>
</g>
<text class="ke-a ke-f" style="--ke-d:3000ms" x="78" y="171" text-anchor="middle">machine</text>
</g>
</svg>
</figure>

## The designer whose seat a program took

A management report from 2023 contains this sentence: we let our concept artist go, the person who drew the early concepts, and we hired Midjourney. I took over the art direction.

I understand digital artists who say Midjourney is stealing their talent. On the other hand, I have heard from art directors at game studios that the number of illustrations a director can make alone on a project is many times higher, and without wrestling with human egos. It sounds controversial, but that is how it was told to me. In my view technology will inevitably push out the execution itself, the drawing.

So machines first learned from the work of the people whose jobs they later took over. The founder of Midjourney [admitted in 2022](https://petapixel.com/2022/12/21/midjourny-founder-admits-to-using-a-hundred-million-images-without-consent/) that the company had not asked artists for consent. In 2023 Chinese game illustrators [told reporters](https://restofworld.org/2023/ai-china-video-game-layoffs-illustrators/) that studios were letting them go partly because a program makes the pictures. I wrote about it in an essay in 2024.

<figure class="cytat-gosc" data-wstawka style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">“No. There isn’t really a way to get a hundred million images and know where they’re coming from.”</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">David Holz, founder of Midjourney, asked whether they sought artists’ consent (Forbes interview, 2022, <a href="https://petapixel.com/2022/12/21/midjourny-founder-admits-to-using-a-hundred-million-images-without-consent/">via PetaPixel</a>)</div>
</div>
</figure>

<aside class="wyimek">Artificial intelligence has taken the work of hundreds of concept artists, using their style in the process of learning.<span class="wyimek-autor">— Artur Paprocki, essay from 2024</span></aside>

The number is my own estimate from 2024, not a measurement.

<figure class="karty dwie" id="e6">
<div class="karty-wiersz">
<div class="karta" id="e6-wykonanie"><span class="k-pyt">Execution</span><span class="k-dana">a program</span><span class="k-opis">Midjourney instead of a concept artist’s job.</span><span class="k-zrodlo">Veles management report, March 2023</span></div>
<div class="karta" id="e6-odpowiedzialnosc"><span class="k-pyt">Responsibility</span><span class="k-dana">me</span><span class="k-opis">Art direction and sign-off on creative directions.</span><span class="k-zrodlo">Veles management report, March 2023</span></div>
</div>
</figure>

A program taking over a task does not settle what the person who used to do it will do next. That choice is theirs.

<figure class="cytat-gosc" data-wstawka style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">“AI is developing at a speed way beyond our imagination. Two people could potentially do the work that used to be done by 10.”</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">Xu Yingying, game illustrator in Chongqing (<a href="https://restofworld.org/2023/ai-china-video-game-layoffs-illustrators/">Rest of World</a>, April 2023)</div>
</div>
</figure>

## The arm that did the task its own way

Something similar happened to us in the physical world: a machine took over the execution, and we moved on to teaching. It was not a big industrial robot, only a very simplified arm with a simple kinematic chain, printed on an ordinary 3D printer. We started teaching it and were surprised how fast it got better.

First came an ordinary tutorial from NVIDIA, the chip maker, and at the end, learning by watching a person through a camera. It was taught to draw by another language model, not by a human. We gave that model tasks and judged the result.

<figure class="still-ill">
<video src="/assets/video/kto-uczy-roboty-ramie.mp4" poster="/assets/video/kto-uczy-roboty-ramie-poster.jpg" controls muted loop playsinline preload="metadata" width="1280" height="720" style="display:block;width:100%;height:auto" aria-label="An orange 3D-printed robot arm draws with a pencil on a sheet of paper in a green screen studio"></video>
<figcaption>Our 3D-printed arm while learning: it draws with a pencil on paper. Veles studio, unedited footage.</figcaption>
</figure>

<figure class="os">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" style="display:block;max-width:480px;margin:0 auto;height:auto" role="img" aria-labelledby="e8-t e8-d" class="ke" id="e8" data-awake="">
<title id="e8-t">How the arm learned: four steps</title>
<desc id="e8-d">From top to bottom: an NVIDIA tutorial, programming and our own ideas, drawings, watching a person through a camera. The last step is highlighted.</desc>
<style>
.ke{--i:var(--ink,#211F1C);--m:var(--muted,#6E6A62);--a:var(--accent,#3D4E81);--r:var(--rule,#ECE8E0);--p:var(--panel,#F5F2EB)}
@media (prefers-color-scheme:dark){.ke{--i:var(--ink,#E8E4DA);--m:var(--muted,#9A968C);--a:var(--accent,#93A5D6);--r:var(--rule,#2A2D35);--p:var(--panel,#1E2128)}}
.ke text{font-family:var(--sans,ui-sans-serif,system-ui,sans-serif);font-size:16px;fill:var(--i)}
.ke .ke-nr{fill:var(--m);font-size:14px}
.ke .ke-a{fill:var(--a);font-weight:600}
.ke .ke-linia{stroke:var(--i);stroke-width:2;stroke-linecap:round}
.ke .ke-linia-a{stroke:var(--a);stroke-width:2;stroke-linecap:round;stroke-dasharray:2 5}
.ke .ke-znacznik{fill:none;stroke:var(--a);stroke-width:2.5}
</style>
<g id="e8-os">
<line id="e8-odc-1" class="ke-linia ke-d" style="--ke-d:500ms" pathLength="1" x1="40" y1="52" x2="40" y2="118"/>
<line id="e8-odc-2" class="ke-linia ke-d" style="--ke-d:1300ms" pathLength="1" x1="40" y1="122" x2="40" y2="188"/>
<line id="e8-odc-3" class="ke-linia-a ke-f" style="--ke-d:2100ms" x1="40" y1="192" x2="40" y2="258"/>
</g>
<g id="e8-stopnie">
<g id="e8-stopien-1" class="ke-f"><circle cx="40" cy="48" r="8" fill="var(--i)"/><text class="ke-nr" x="72" y="34">step 1</text><text x="72" y="56">NVIDIA tutorial</text></g>
<g id="e8-stopien-2" class="ke-f" style="--ke-d:900ms"><circle cx="40" cy="118" r="8" fill="var(--i)"/><text class="ke-nr" x="72" y="104">step 2</text><text x="72" y="126">programming and our own ideas</text></g>
<g id="e8-stopien-3" class="ke-f" style="--ke-d:1700ms"><circle cx="40" cy="188" r="8" fill="var(--i)"/><text class="ke-nr" x="72" y="174">step 3</text><text x="72" y="196">drawings</text></g>
<g id="e8-stopien-4" class="ke-f" style="--ke-d:2500ms"><circle cx="40" cy="258" r="8" fill="var(--a)"/><text class="ke-nr" x="72" y="244">step 4</text><text class="ke-a" x="72" y="266">watching a person through a camera</text></g>
</g>
<g id="e8-znacznik" class="ke-f" style="--ke-d:3200ms"><circle class="ke-znacznik" cx="40" cy="258" r="16"/></g>
</svg>
</figure>

Just as a large language model answers fluidly, not in jumps like “yes” or “no”, the arm’s movement became continuous and human. The strongest moment came later. The arm got a task: make a move. It did it its own way, in a manner I did not expect.

Below is a simplified toy: you show a movement to an arm on the screen, and it repeats it. That is the first step, imitation. The real arm later did something of its own, and the toy will not show that.

{% include "components/gra-teleop.liquid" %}

That moment gave me my hypothesis. Just as large language models, LLMs for short, are redefining mental work, Embodied AI, artificial intelligence with a body, will redefine physical work. If the machine does the task its own way, the human stops being the one who executes. The human becomes the one who sets tasks, teaches and judges. So human work shifts from doing toward teaching.

<figure class="cytat-gosc" data-wstawka style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<img src="/assets/stills/portret-jensen-huang.jpg" alt="Jensen Huang" width="108" height="140" loading="lazy" style="width:108px;height:140px;object-fit:cover;border-radius:5px;flex:none">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">“The ChatGPT moment for general robotics is just around the corner.”</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">Jensen Huang, CEO of NVIDIA (CES, January 2025, <a href="https://www.youtube.com/watch?v=k82RwXqZHY8&t=4598s">video</a>). Photo: Anders Eidesvik, CC BY-SA 4.0</div>
</div>
</figure>

<figure class="os">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 310" width="100%" style="display:block;max-width:480px;margin:0 auto;height:auto" role="img" aria-labelledby="e10-t e10-d" class="ke" id="e10">
<title id="e10-t">LLMs change mental work, Embodied AI changes physical work</title>
<desc id="e10-d">Two boxes. LLM leads to mental work. Embodied AI leads to physical work and has four bodies: an arm, wheels, propellers and legs.</desc>
<style>
.ke{--i:var(--ink,#211F1C);--m:var(--muted,#6E6A62);--a:var(--accent,#3D4E81);--r:var(--rule,#ECE8E0);--p:var(--panel,#F5F2EB)}
@media (prefers-color-scheme:dark){.ke{--i:var(--ink,#E8E4DA);--m:var(--muted,#9A968C);--a:var(--accent,#93A5D6);--r:var(--rule,#2A2D35);--p:var(--panel,#1E2128)}}
.ke text{font-family:var(--sans,ui-sans-serif,system-ui,sans-serif);font-size:15px;fill:var(--i)}
.ke .ke-h{font-family:var(--display,Georgia,serif);font-weight:600;font-size:23px}
.ke .ke-m{fill:var(--m);font-size:14px}
.ke .ke-a{fill:var(--a)}
.ke .ke-karta{fill:var(--p);stroke:var(--r);stroke-width:1.5}
.ke .ke-karta-a{fill:var(--p);stroke:var(--a);stroke-width:1.5}
.ke .ke-strz{stroke:var(--m);stroke-width:2;fill:none;stroke-linecap:round;stroke-linejoin:round}
.ke .ke-strz-a{stroke:var(--a);stroke-width:2;fill:none;stroke-linecap:round;stroke-linejoin:round}
.ke .ke-cialo{stroke:var(--i);stroke-width:2.5;fill:none;stroke-linecap:round;stroke-linejoin:round}
.ke .ke-cialo-w{fill:var(--i)}
</style>
<g id="e10-llm">
<rect class="ke-karta" x="10" y="12" width="180" height="104" rx="8"/>
<text class="ke-h" x="100" y="46" text-anchor="middle">LLM</text>
<path class="ke-strz" d="M100 56 L100 74 M94 68 L100 75 L106 68"/>
<text x="100" y="98" text-anchor="middle">mental work</text>
</g>
<g id="e10-embodied">
<rect class="ke-karta-a" x="210" y="12" width="180" height="104" rx="8"/>
<text class="ke-h ke-a" x="300" y="46" text-anchor="middle">Embodied AI</text>
<path class="ke-strz-a" d="M300 56 L300 74 M294 68 L300 75 L306 68"/>
<text class="ke-a" x="300" y="98" text-anchor="middle" font-weight="600">physical work</text>
</g>
<g id="e10-ciala-szyna">
<path class="ke-strz-a" d="M300 116 L300 134 M65 134 L335 134 M65 134 L65 148 M155 134 L155 148 M245 134 L245 148 M335 134 L335 148"/>
</g>
<g id="e10-ciala">
<g id="e10-ramie" transform="translate(65 0)">
<rect class="ke-cialo" x="-20" y="214" width="40" height="8" rx="2"/>
<path class="ke-cialo" d="M0 214 L0 186 L26 172 M26 172 L35 166 M26 172 L36 178"/>
<circle class="ke-cialo-w" cx="0" cy="186" r="4"/><circle class="ke-cialo-w" cx="26" cy="172" r="4"/>
</g>
<g id="e10-kola" transform="translate(155 0)">
<circle class="ke-cialo" cx="0" cy="192" r="24"/><circle class="ke-cialo-w" cx="0" cy="192" r="3.5"/>
<path class="ke-cialo" d="M0 172 L0 212 M-20 192 L20 192"/>
</g>
<g id="e10-smigla" transform="translate(245 0)">
<ellipse class="ke-cialo" cx="-19" cy="198" rx="19" ry="5.5" transform="rotate(-18 -19 198)"/>
<ellipse class="ke-cialo" cx="19" cy="186" rx="19" ry="5.5" transform="rotate(-18 19 186)"/>
<path class="ke-cialo" d="M0 192 L0 216 M-9 216 L9 216"/>
<circle class="ke-cialo-w" cx="0" cy="192" r="3.5"/>
</g>
<g id="e10-nogi" transform="translate(335 0)">
<rect class="ke-cialo" x="-13" y="164" width="26" height="18" rx="5"/>
<path class="ke-cialo" d="M-7 182 L-15 200 L-10 218 L-17 218 M7 182 L15 200 L10 218 L17 218"/>
</g>
<text x="65" y="246" text-anchor="middle">arm</text>
<text x="155" y="246" text-anchor="middle">wheels</text>
<text x="245" y="246" text-anchor="middle">propellers</text>
<text x="335" y="246" text-anchor="middle">legs</text>
</g>
<text class="ke-m" x="200" y="285" text-anchor="middle">four bodies of the same mind</text>
</svg>
</figure>

One printed arm proves nothing here, so I test the hypothesis against other people’s deployments. I do not look at this neutrally, so I will say it openly: Veles Systems works with motion data for machines. The reader has every right to weigh each of my sentences with that in mind.

## What the numbers say, and what they do not

The cards and numbers below have one job. They show that machines are already taking over execution. The data say little about the people who teach them, and that gap is what I am asking about in this text.

The closest evidence is in a warehouse. Digit, a robot from Agility Robotics, an American maker of humanoids, moves totes from a mobile robot onto a conveyor. It works in a GXO warehouse in the state of Georgia. GXO runs warehouses and distribution centres for other companies. By November 2025 Digit had moved more than 100,000 totes there. So a machine has taken over a specific task. It is one narrow task, and the [company announcement](https://www.agilityrobotics.com/content/digit-moves-over-100k-totes) does not say how many Digits work there. In October 2026 the companies announced a rollout in two more states.

Something else matters more for my thesis. Agility writes that Digit first learns new tasks from demonstrations in which a person guides it remotely. Only then come training and simulation. People are still teaching Digit.

<figure class="still-ill" data-wstawka>
<iframe src="https://www.youtube-nocookie.com/embed/w-CGSQAO5-Q?start=90&end=107&hl=en" title="Toyota Research Institute: teaching robots new behaviors" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>
<figcaption>Toyota Research Institute (September 2023): “The process starts with a teacher demonstrating a small set of skills through teleoperation. (…) It’s common for us to teach a robot in the afternoon, let it learn overnight, and then come in the next morning to a working new behavior.”</figcaption>
</figure>

The wider picture depends on the machine’s body. Vehicles, drones and warehouse robots work at large scale, driverless trucks are only starting. Humanoids, robots with a human shape, are so far narrow deployments. The International Federation of Robotics (IFR) writes in its [2026 report](https://ifr.org/img/worldrobotics/Executive_Summary_WR_2026_-_Industrial_Robots.pdf) that most of them are still prototypes or pilots. The numbers on the cards below come from the companies’ own announcements, and I found no independent confirmation of them.

<figure class="cytat-gosc" data-wstawka style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<img src="/assets/stills/portret-rodney-brooks.jpg" alt="Rodney Brooks" width="108" height="140" loading="lazy" style="width:108px;height:140px;object-fit:cover;border-radius:5px;flex:none">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">“In my opinion, believing that this will happen any time within decades is pure fantasy thinking.”</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">Rodney Brooks, roboticist, co-founder of iRobot, on the plan for humanoids to replace people in manual work (<a href="https://rodneybrooks.com/why-todays-humanoids-wont-learn-dexterity/">his blog</a>, September 2025). Photo: Christopher Michel, CC BY-SA 4.0</div>
</div>
</figure>

<figure class="karty" id="e11">
<span class="k-pyt">Production scale</span>
<div class="karty-wiersz" style="margin-top:10px">
<div class="karta" data-dojrzalosc="1"><span class="k-pyt">Waymo · vehicle</span><span class="k-dana">500,000</span><span class="k-opis">More than this many paid rides a week in over 15 US cities.</span><span class="k-zrodlo"><a href="https://waymo.com/waymo-in-japan/">Waymo, as of December 2026</a></span></div>
<div class="karta" data-dojrzalosc="2"><span class="k-pyt">Zipline · drone</span><span class="k-dana">2.5 million</span><span class="k-opis">More than this many commercial deliveries in total, including a million in the past year.</span><span class="k-zrodlo"><a href="https://www.zipline.com/newsroom/zipline-accelerates-u-s-growth-with-13x-marketplace-expansion-new-leadership-hires-and-launches-in-austin-and-cleveland">Zipline, 14 July 2026</a></span></div>
<div class="karta" data-dojrzalosc="3"><span class="k-pyt">Amazon · warehouse</span><span class="k-dana">1 million</span><span class="k-opis">The millionth robot in a network of more than 300 sites.</span><span class="k-zrodlo"><a href="https://www.aboutamazon.com/news/operations/amazon-million-robots-ai-foundation-model">Amazon, 30 June 2025</a></span></div>
</div>
<span class="k-pyt" style="margin-top:22px">Early scale and pilots</span>
<div class="karty-wiersz" style="margin-top:10px">
<div class="karta" data-dojrzalosc="4"><span class="k-pyt">Aurora · truck</span><span class="k-dana">500,000</span><span class="k-opis">More than this many driverless miles by September 2026. Over 20 trucks are built and joining the fleet. The company moved its target of 200 from the end of 2026 to the end of February 2027.</span><span class="k-zrodlo"><a href="https://ir.aurora.tech/sec-filings/all-sec-filings/content/0001828108-26-000092/aurora26q3shareholderlet.htm">Aurora, 28 October 2026</a></span></div>
<div class="karta" data-dojrzalosc="5"><span class="k-pyt">Digit · humanoid</span><span class="k-dana">100,000</span><span class="k-opis">Digit has moved more than this many totes in a GXO warehouse. It is one narrow task; the company does not give the number of robots.</span><span class="k-zrodlo"><a href="https://www.agilityrobotics.com/content/digit-moves-over-100k-totes">Agility, 20 November 2025</a></span></div>
<div class="karta" data-dojrzalosc="6"><span class="k-pyt">Humanoids · industry view</span><span class="k-dana tekst">prototypes and pilots</span><span class="k-opis">This is how the International Federation of Robotics describes most humanoids today.</span><span class="k-zrodlo"><a href="https://ifr.org/img/worldrobotics/Executive_Summary_WR_2026_-_Industrial_Robots.pdf">IFR, World Robotics 2026</a></span></div>
</div>
<figcaption>Numbers from company announcements, without independent confirmation. Assessment of humanoids: IFR.</figcaption>
</figure>

Forecasts about work are more cautious than the headlines suggest, and they measure different things. The [World Economic Forum](https://www.weforum.org/press/2025/01/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces/) surveyed more than a thousand large companies between May and September 2024. From their answers and data from the International Labour Organization, the WEF estimates that by 2030, 170 million jobs will be created and 92 million will disappear. The balance: 78 million more.

In its [chapter on the jobs outlook](https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/2-jobs-outlook/) the report names robotics and autonomous systems as the trend that will take away the most on net: about 5 million jobs across various occupations. That is an estimate for the whole economy, not a count of positions in the robotics industry.

<figure class="karty" id="e12">
<div class="karty-wiersz">
<div class="karta" id="e12-nowe"><span class="k-pyt">New jobs by 2030</span><span class="k-dana">170 million</span>
<span class="pasek" style="display:block" role="img" aria-label="170 out of 170 million"><span style="width:100%"></span></span>
<span class="pasek-skala"><span>0</span><span>170 million</span></span></div>
<div class="karta" id="e12-zlikwidowane"><span class="k-pyt">Eliminated</span><span class="k-dana">92 million</span>
<span class="pasek" style="display:block" role="img" aria-label="92 out of 170 million"><span style="width:54.1%;background:var(--muted)"></span></span>
<span class="pasek-skala"><span>0</span><span>170 million</span></span></div>
<div class="karta" id="e12-netto"><span class="k-pyt">Net</span><span class="k-dana">+78 million</span>
<span class="pasek" style="display:block" role="img" aria-label="78 out of 170 million"><span style="width:45.9%;background:var(--ink)"></span></span>
<span class="pasek-skala"><span>0</span><span>170 million</span></span></div>
</div>
<figcaption>WEF estimate for the whole economy to 2030, based on a survey of more than a thousand large companies (May–September 2024). <a href="https://www.weforum.org/press/2025/01/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces/">World Economic Forum, January 2025</a></figcaption>
</figure>
<figure class="karty jedna" id="e12-robotyka">
<div class="karty-wiersz">
<div class="karta"><span class="k-dana">5 million</span><span class="k-opis">About this many jobs will be lost on net by 2030 to robotics and autonomous systems, across various occupations. It is the largest loss among the trends in the report. <a href="https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/2-jobs-outlook/">World Economic Forum, “Jobs outlook”</a></span>
<span class="pasek" style="display:block" role="img" aria-label="about 5 out of 170 million"><span style="width:2.9%"></span></span>
<span class="pasek-skala"><span>0</span><span>170 million (same scale)</span></span>
<span class="k-wniosek">an estimate for the whole economy, not a count of positions in robotics</span></div>
</div>
</figure>

Two other analyses measure something else: [McKinsey](https://www.mckinsey.com/mgi/our-research/agents-robots-and-us-skill-partnerships-in-the-age-of-ai) and the [Polish Economic Institute](https://pie.net.pl/polski-przemysl-potrzebuje-wiecej-robotow/).

<figure class="karty dwie" id="e13">
<div class="karty-wiersz">
<div class="karta" id="e13-mckinsey"><span class="k-pyt">McKinsey Global Institute · measures technical potential</span><span class="k-dana">57%</span><span class="k-opis">of US work hours could in theory be automated with today’s technology. Robots account for 13% of that, software agents for 44%. This is potential, not a forecast of job losses.</span><span class="k-zrodlo"><a href="https://www.mckinsey.com/mgi/our-research/agents-robots-and-us-skill-partnerships-in-the-age-of-ai">McKinsey, November 2025</a></span></div>
<div class="karta" id="e13-pie"><span class="k-pyt">Polish Economic Institute · 20 interviews with managers</span><span class="k-dana tekst">robots fill vacancies</span><span class="k-opis">The interviewees did not talk about layoffs. They described new positions: robot operator, traffic supervisor, programmer. These were often filled by existing employees after training.</span><span class="k-zrodlo"><a href="https://pie.net.pl/polski-przemysl-potrzebuje-wiecej-robotow/">PIE, July 2024</a></span></div>
</div>
<figcaption>Two numbers that measure different things.</figcaption>
</figure>

Supervising is not yet teaching machines. The PIE analysis rests on conversations with company managers, and the WEF estimate covers the whole economy, so both can be true. What it means for my thesis: none of the three measures what I am asking about, namely how many people will teach machines and how they will learn to do it.

A machine already carries the tote. Who will know how to teach it the next task, and how will they get the experience it takes? The numbers lead to three questions: about scale, about pace and about the entry rung. None has an answer today. On the first I only have a guess, with no source: one operator can watch many machines, so there may not be many jobs. On the second I rely on a report by [Allianz Research](https://www.allianz.com/content/dam/onemarketing/azcom/Allianz_com/economic-research/publications/specials/en/2025/june/2025-06-11-Robotics-AZ.pdf).

<figure class="karty" id="e14">
<div class="karty-wiersz">
<div class="karta" id="e14-skala"><span class="k-pyt">Scale</span><span class="k-dana tekst">How many jobs will there be?</span><span class="k-opis">One operator can supervise many machines. Nobody has a job balance sheet today.</span></div>
<div class="karta" id="e14-tempo"><span class="k-pyt">Pace</span><span class="k-dana tekst">Can we retrain in time?</span><span class="k-opis">Share of companies with at least 10 employees that train their staff: 2015 (grey bar) and 2020 (blue, during the pandemic).</span>
<span class="k-zrodlo">EU: 71% → 67%</span>
<span class="pasek" style="display:block" role="img" aria-label="EU: 71 percent in 2015, 67 percent in 2020"><span style="width:71%;background:var(--muted)"></span></span>
<span class="pasek" style="display:block;margin-top:4px"><span style="width:67%"></span></span>
<span class="k-zrodlo">Poland: 45% → 41%</span>
<span class="pasek" style="display:block" role="img" aria-label="Poland: 45 percent in 2015, 41 percent in 2020"><span style="width:45%;background:var(--muted)"></span></span>
<span class="pasek" style="display:block;margin-top:4px"><span style="width:41%"></span></span>
<span class="k-opis" style="margin-top:14px">According to Allianz, 76% of EU companies see a lack of skills as a barrier to investment. The report does not give the year of the survey.</span>
<span class="k-zrodlo"><a href="https://www.allianz.com/content/dam/onemarketing/azcom/Allianz_com/economic-research/publications/specials/en/2025/june/2025-06-11-Robotics-AZ.pdf">Eurostat via Allianz Research, June 2025</a></span></div>
<div class="karta" id="e14-szczebel"><span class="k-pyt">Entry rung</span><span class="k-dana tekst">How do you get into the job?</span><span class="k-opis">When AI does the first analyses, a beginner loses the path to experience. A young warehouse worker faces the same threat.</span></div>
</div>
<figcaption>Three questions the numbers do not answer yet.</figcaption>
</figure>

## Who will survive

Now a forecast of my own: those who survive will be those who give up the ambition to do their work by themselves. They will delegate it to agents instead, and shape their material indirectly, through agents, both in the digital world and in the real one, that is, through Embodied AI. What we give up is not the craft, only the ambition to do everything with our own hands. The craft is needed to judge what to teach and whether the machine does it well.

<figure class="os">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 360" width="100%" style="display:block;max-width:480px;margin:0 auto;height:auto" role="img" aria-labelledby="e15-t e15-d" class="ke" id="e15" data-awake="">
<title id="e15-t">Human, agent and world: a digital track and a physical track</title>
<desc id="e15-d">The human is at the top, the world at the bottom. The agent stands between them. Two tracks lead from the agent to the world: digital and physical. A dashed line marks the old route: directly, through a tool.</desc>
<style>
.ke{--i:var(--ink,#211F1C);--m:var(--muted,#6E6A62);--a:var(--accent,#3D4E81);--r:var(--rule,#ECE8E0);--p:var(--panel,#F5F2EB)}
@media (prefers-color-scheme:dark){.ke{--i:var(--ink,#E8E4DA);--m:var(--muted,#9A968C);--a:var(--accent,#93A5D6);--r:var(--rule,#2A2D35);--p:var(--panel,#1E2128)}}
.ke text{font-family:var(--sans,ui-sans-serif,system-ui,sans-serif);font-size:16px;fill:var(--i)}
.ke .ke-m{fill:var(--m);font-size:14px}
.ke .ke-a{fill:var(--a);font-weight:600}
.ke .ke-w{fill:var(--p);stroke:var(--i);stroke-width:2}
.ke .ke-w-a{fill:var(--p);stroke:var(--a);stroke-width:2.5}
.ke .ke-droga{fill:none;stroke:var(--i);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
.ke .ke-droga-a{fill:none;stroke:var(--a);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
.ke .ke-dawna{fill:none;stroke:var(--m);stroke-width:2;stroke-dasharray:3 6;stroke-linecap:round}
</style>
<defs>
<marker id="e15-gi" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke="var(--i)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></marker>
<marker id="e15-ga" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke="var(--a)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></marker>
<marker id="e15-gm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke="var(--m)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker>
</defs>
<path id="e15-bezposrednio" class="ke-dawna ke-f" d="M262 39 C 392 56 392 296 312 318" marker-end="url(#e15-gm)"/>
<text class="ke-m ke-f" x="352" y="92" text-anchor="end">directly,</text>
<text class="ke-m ke-f" x="352" y="109" text-anchor="end">through a tool</text>
<g id="e15-czlowiek"><rect class="ke-w" x="140" y="18" width="120" height="42" rx="21"/><text x="200" y="45" text-anchor="middle">human</text></g>
<path id="e15-polecenie" class="ke-droga ke-d" style="--ke-d:900ms" pathLength="1" d="M200 60 L200 134" marker-end="url(#e15-gi)"/>
<g id="e15-agent" class="ke-f" style="--ke-d:1700ms"><rect class="ke-w-a" x="140" y="140" width="120" height="42" rx="21"/><text class="ke-a" x="200" y="167" text-anchor="middle">agent</text></g>
<path id="e15-tor-cyfrowy" class="ke-droga ke-d" style="--ke-d:2300ms" pathLength="1" d="M172 182 C 150 226 140 262 140 296" marker-end="url(#e15-gi)"/>
<path id="e15-tor-fizyczny" class="ke-droga-a ke-d" style="--ke-d:2800ms" pathLength="1" d="M228 182 C 250 226 260 262 260 296" marker-end="url(#e15-ga)"/>
<text class="ke-f" style="--ke-d:2700ms" x="126" y="240" text-anchor="end">digital track</text>
<text class="ke-a ke-f" style="--ke-d:3200ms" x="274" y="240">physical track</text>
<g id="e15-swiat"><rect class="ke-w" x="90" y="302" width="220" height="42" rx="8"/><text x="200" y="329" text-anchor="middle">world</text></g>
</svg>
</figure>

This is a bet, not a finding, and it does not close any of the three questions. The third one leads back to the machine carrying totes in the warehouse: who will know how to teach it the next task.

This change will also reach people who neither design nor program anything today. The warehouse worker, the driver and the line worker will have to decide whether to keep doing the work or to learn to direct machines. That is why these three questions must be answered by the people who decide about schools, training and employment rules, not by the author of one blog.

## A world without film

Imagination and courage are not everything. Whoever is to teach a machine must know the craft well enough to judge its result and to teach a successor. Without that, imagination has nothing to check whether the machine did what was needed.

I go back to the beginning. I had to imagine a world without film production in its current form just to know what to prepare for. It will be similar with robots: they will be taught by whoever imagines what they should do in a world that does not exist yet. Imagination and courage, then, are the skills of a teacher of machines.

<figure class="cytat-gosc" data-wstawka style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">“Being a designer is a very beautiful profession. Inventing everything from scratch and living in the future.”</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">Janusz Kaniewski, designer (<a href="https://www.designalive.pl/5-lat-temu-w-wieku-41-lat-odszedl-janusz-kaniewski-wspominamy-naszego-przyjaciela/">interview in Design Alive</a>, 2013, translated from Polish)</div>
</div>
</figure>

<figure class="hero-ill">
<span class="only-light">{% img "src/assets/ill/light/ill-kto-uczy-roboty-2-1400.jpg", "An empty hall, three cameras under covers and an orange robot arm, waiting — pencil and watercolour" %}</span>
<span class="only-dark">{% img "src/assets/ill/dark/dill-kto-uczy-roboty-2-1400.jpg", "An empty hall, three cameras under covers and an orange robot arm, waiting — chalk on dark paper" %}</span>
</figure>

I do not know how many jobs will come out of this. I do know that who benefits from this change will be decided by what we start teaching. It takes courage to hand the execution to a machine and to take responsibility for what we teach it, without losing the craft that lets us judge its work.

<aside class="wyimek">Let us teach imagination and courage.<span class="wyimek-autor">— Artur Paprocki</span></aside>
