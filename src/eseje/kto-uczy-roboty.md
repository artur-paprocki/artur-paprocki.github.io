---
title: "Kto będzie uczył roboty"
description: "Esej o tym, jak embodied AI, sztuczna inteligencja z ciałem, zredefiniuje pracę fizyczną tak, jak duże modele językowe redefiniują pracę umysłową — i dlaczego roboty będzie uczył ten, kto potrafi wyobrazić sobie świat, którego jeszcze nie ma."
date: 2026-11-30
work: kto-uczy-roboty
heroLight: ill-kto-uczy-roboty-1400
heroDark: dill-kto-uczy-roboty-1400
heroAlt: "Widok z góry na okrągły stół: grafik z kartką, informatyk z laptopem, inżynier z rysunkiem technicznym, a na czwartym miejscu pomarańczowe ramię robota — luźny szkic ołówkiem z akwarelą"
readingTime: 7
audio: /assets/audio/kto-uczy-roboty-pl.mp3
theses:
  - "Tak jak duże modele językowe, w skrócie LLM-y, redefiniują pracę umysłową, tak Embodied AI, czyli sztuczna inteligencja z ciałem, zredefiniuje pracę fizyczną."
  - "Praca człowieka przesuwa się więc z wykonania w stronę uczenia."
  - "Wyobraźnia i odwaga są więc kompetencjami nauczyciela maszyn."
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

Zapamiętałem jedną myśl Janusza Kaniewskiego, polskiego projektanta samochodów, który współprojektował [Ferrari California i 458 Italię](https://culture.pl/en/article/edgy-new-car-designs-from-poland) i zostawił książkę [„Design. Wykłady i rozmowy o projektowaniu przyszłości”](https://thepolishbookstore.com/en/p/201072/design-wyklady-i-rozmowy-o-projektowaniu-przyszlosci). Podaję ją tak, jak ją pamiętam, nie jako cytat: jeśli chcesz stworzyć ludziom produkty lub usługi, wyobraź sobie świat, w którym będą żyli. Został mi w głowie jego przykład z Ferrari: status będą pokazywać same kluczyki do niego, a nie posiadanie auta. Chodzi o to, że status przestanie wynikać z posiadania rzeczy, a kto chce projektować dla takiego świata, musi go sobie najpierw wyobrazić.

<figure class="still-ill" data-wstawka>
<img src="/assets/stills/ferrari-458-italia.jpg" alt="Białe Ferrari 458 Italia widziane z przodu" loading="lazy" style="display:block;width:100%;height:auto">
<figcaption>Ferrari 458 Italia, jedno z aut, przy których pracował Kaniewski. Fot. Vauxford, Wikimedia Commons, CC BY-SA 4.0.</figcaption>
</figure>

Prowadzę Veles Productions, warszawską firmę produkcji kreatywnej: film, telewizja, wirtualna produkcja, przechwytywanie ruchu. Sam musiałem zrobić podobny krok. Trzeba było wyobrazić sobie świat bez produktów i usług, które dziś widzimy, na przykład bez produkcji filmowej w dzisiejszej postaci, czyli tej, którą sam robię.

<figure class="still-ill" data-wstawka>
<iframe src="https://www.youtube-nocookie.com/embed/ECIYtVGmYPY?start=289&end=302&hl=en" title="Janusz Kaniewski na TEDxPoznań o projektowaniu przyszłości" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>
<figcaption>Janusz Kaniewski (TEDxPoznań, 2014): „Jak będzie to miasto wyglądało? Ja projektując teraz muszę wiedzieć, jak będzie wyglądał kontekst tego, gdzie będzie mój projekt za 10–15 lat.”</figcaption>
</figure>

## Rok 2022 i Veles Systems

Pierwszą rozmowę z ChatGPT 3.5 w 2022 roku nazywam grą w szachy w głowie. Oceniać grę po jednym ruchu to zły pomysł: kto widzi pięć ruchów do przodu, widzi, że zmienia się cała domena, a ruch przegrywający dziś może wygrać w przyszłości. Dziś takim ruchem wydaje mi się rezygnacja z części własnej pracy.

Zrozumiałem wtedy, że bardzo trudno będzie ustalić, jakich kompetencji ludzie będą potrzebować za kilka lat. Tak to widzę: kompetencje oparte na wiedzy odchodzą na dalszy plan. Na pierwszy plan wychodzą odwaga i myślenie o przyszłości, czyli umiejętność wyobrażania sobie przyszłości. Tak powstało Veles Systems, moja druga firma: dane ruchu dla maszyn, automatyzacja produkcji opowieści i roboty.

<figure class="os">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 290" width="100%" style="display:block;max-width:480px;margin:0 auto;height:auto" role="img" aria-labelledby="e3-t e3-d" class="ke" id="e3" data-awake="">
<title id="e3-t">Wiedza maleje, odwaga i wyobraźnia rosną</title>
<desc id="e3-d">Dwie krzywe w czasie. Wiedza opada od lewej do prawej. Odwaga i wyobraźnia rosną. Pokazany jest tylko kierunek, bez liczb.</desc>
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
<text class="ke-m" x="382" y="277" text-anchor="end">czas</text>
<text class="ke-m" x="30" y="277">2022</text>
</g>
<g id="e3-wiedza">
<path id="e3-krzywa-wiedza" class="ke-lin-i ke-d" pathLength="1" d="M40 78 C 140 86 240 170 362 218" marker-end="url(#e3-gi)"/>
<circle id="e3-kropka-wiedza" class="ke-f" cx="40" cy="78" r="5" fill="var(--i)"/>
<text class="ke-f" style="--ke-d:900ms" x="362" y="242" text-anchor="end">wiedza maleje</text>
</g>
<g id="e3-odwaga">
<path id="e3-krzywa-odwaga" class="ke-lin-a ke-d" style="--ke-d:1300ms" pathLength="1" d="M40 218 C 150 206 250 126 362 72" marker-end="url(#e3-ga)"/>
<circle id="e3-kropka-odwaga" class="ke-f" style="--ke-d:1300ms" cx="40" cy="218" r="5" fill="var(--a)"/>
<text class="ke-a ke-f" style="--ke-d:2200ms" x="362" y="50" text-anchor="end">odwaga i wyobraźnia rosną</text>
</g>
<text class="ke-m" x="40" y="132">kierunek, nie pomiar</text>
</svg>
</figure>

## Zespół z antypodów kompetencji

W Telewizji Polskiej byłem szefem studia grafiki. Z własnej chęci wziąłem się też za projekty wdrożeń grafiki czasu rzeczywistego w systemie Vizrt, czyli takiej grafiki, którą komputer rysuje na bieżąco, w trakcie programu.

Najwięcej frajdy dawało mi jednak budowanie miejsca pracy, w którym graficy, informatycy i inżynierowie, ludzie z antypodów kompetencji i bardzo różni także sposobem bycia, stają się jedną całością. Trzeba było ich nauczyć, żeby się dogadali.

Dziś do tego stołu dochodzą nowi członkowie zespołu. Najpierw agenci, czyli programy, którym można zlecić całe zadanie, a teraz także maszyny, które ruszają się w prawdziwym świecie. Organizowanie ich pracy i uczenie ich jest tą samą robotą, którą znam od lat, tylko z nowym rodzajem kolegów przy stole. Z ludźmi i z maszynami zaczyna się tak samo: trzeba ustalić wspólny język i podział pracy.

<figure class="os">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 335" width="100%" style="display:block;max-width:480px;margin:0 auto;height:auto" role="img" aria-labelledby="e4-t e4-d" class="ke" id="e4" data-awake="">
<title id="e4-t">Stół zespołu: graficy, informatycy, inżynierowie, a do nich dosiadają się agent i maszyna</title>
<desc id="e4-d">Okrągły stół z pięcioma miejscami. Trzy zajmują ludzie: graficy, informatycy i inżynierowie. Dwa kolejne, narysowane linią przerywaną, zajmują agent i maszyna.</desc>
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
<text class="ke-f" style="--ke-d:700ms" x="200" y="14" text-anchor="middle">graficy</text>
<g id="e4-informatyk" class="ke-czlowiek ke-f" style="--ke-d:1000ms" transform="translate(322 132)"><circle class="ke-miejsce" r="22"/><circle class="ke-glowa" r="8"/></g>
<text class="ke-f" style="--ke-d:1000ms" x="322" y="171" text-anchor="middle">informatycy</text>
<g id="e4-inzynier" class="ke-czlowiek ke-f" style="--ke-d:1300ms" transform="translate(275 276)"><circle class="ke-miejsce" r="22"/><circle class="ke-glowa" r="8"/></g>
<text class="ke-f" style="--ke-d:1300ms" x="275" y="315" text-anchor="middle">inżynierowie</text>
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
<text class="ke-a ke-f" style="--ke-d:3000ms" x="78" y="171" text-anchor="middle">maszyna</text>
</g>
</svg>
</figure>

## Grafik, którego miejsce zajął program

W raporcie zarządczym z 2023 roku stoi zdanie: zwolniliśmy grafika concept art, czyli osobę rysującą wstępne koncepcje, a zatrudniliśmy Midjourney. Dyrekcję artystyczną przejąłem ja.

Rozumiem grafików cyfrowych, którzy mówią, że Midjourney kradnie im talent. Z drugiej strony słyszałem od dyrektorów artystycznych w studiach gier, że liczba ilustracji, którą dyrektor zrobi sam przy projekcie, jest wielokrotnie większa, i to bez użerania się z ludzkim ego. Brzmi to kontrowersyjnie, ale tak mi to opowiadano. Moim zdaniem technologia nieuchronnie wyprze samo wykonanie, czyli rysowanie.

Maszyny uczyły się więc najpierw na pracach ludzi, których zajęcie potem przejęły. Założyciel Midjourney [przyznał w 2022 roku](https://petapixel.com/2022/12/21/midjourny-founder-admits-to-using-a-hundred-million-images-without-consent/), że firma nie pytała artystów o zgodę. W 2023 roku chińscy ilustratorzy gier [opowiadali dziennikarzom](https://restofworld.org/2023/ai-china-video-game-layoffs-illustrators/), że studia zwalniają ich między innymi dlatego, że obrazy robi program. Napisałem o tym w eseju z 2024 roku.

<figure class="cytat-gosc" data-wstawka style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">„Nie. Nie ma tak naprawdę sposobu, żeby zdobyć sto milionów obrazów i wiedzieć, skąd pochodzą.”</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">David Holz, założyciel Midjourney, na pytanie, czy prosili artystów o zgodę (rozmowa z „Forbesem”, 2022, <a href="https://petapixel.com/2022/12/21/midjourny-founder-admits-to-using-a-hundred-million-images-without-consent/">za PetaPixel</a>)</div>
</div>
</figure>

<aside class="wyimek">Sztuczna inteligencja pozbawiła setki koncept artystów pracy, wykorzystując ich styl w procesie uczenia się.<span class="wyimek-autor">— Artur Paprocki, esej z 2024 roku</span></aside>

Liczba to moja ocena z 2024 roku, nie pomiar.

<figure class="karty dwie" id="e6">
<div class="karty-wiersz">
<div class="karta" id="e6-wykonanie"><span class="k-pyt">Wykonanie</span><span class="k-dana">program</span><span class="k-opis">Midjourney zamiast etatu grafika concept art.</span><span class="k-zrodlo">raport zarządczy Veles, marzec 2023</span></div>
<div class="karta" id="e6-odpowiedzialnosc"><span class="k-pyt">Odpowiedzialność</span><span class="k-dana">ja</span><span class="k-opis">Dyrekcja artystyczna i odbiory kierunków.</span><span class="k-zrodlo">raport zarządczy Veles, marzec 2023</span></div>
</div>
</figure>

To, że program przejął czynność, nie rozstrzyga, co zrobi człowiek, który ją wykonywał. To jego wybór.

<figure class="cytat-gosc" data-wstawka style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">„AI rozwija się w tempie, które daleko przekracza naszą wyobraźnię. Dwie osoby mogłyby wykonać pracę, którą kiedyś wykonywało dziesięć.”</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">Xu Yingying, ilustratorka gier z Chongqing (<a href="https://restofworld.org/2023/ai-china-video-game-layoffs-illustrators/">Rest of World</a>, kwiecień 2023)</div>
</div>
</figure>

## Ramię, które wykonało zadanie po swojemu

W świecie fizycznym zdarzyło się nam coś podobnego: maszyna przejęła wykonanie, a my przeszliśmy do uczenia. Nie był to duży robot przemysłowy, tylko bardzo uproszczone ramię z prostym łańcuchem kinematycznym, wydrukowane na zwykłej drukarce 3D. Zaczęliśmy je uczyć i zaskoczyło nas, jak szybko się poprawia.

Najpierw był zwykły poradnik NVIDII, producenta chipów, a na końcu nauka z obserwacji człowieka przez kamerę. Rysowania uczył je inny model językowy, nie człowiek. My zadawaliśmy mu zadania i ocenialiśmy wynik.

<figure class="still-ill">
<video src="/assets/video/kto-uczy-roboty-ramie.mp4" poster="/assets/video/kto-uczy-roboty-ramie-poster.jpg" controls muted loop playsinline preload="metadata" width="1280" height="720" style="display:block;width:100%;height:auto" aria-label="Pomarańczowe ramię robota wydrukowane w 3D rysuje ołówkiem po kartce w zielonym studiu"></video>
<figcaption>Nasze ramię z drukarki 3D w trakcie nauki: rysuje ołówkiem po kartce. Studio Veles, nagranie bez montażu.</figcaption>
</figure>

<figure class="os">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" style="display:block;max-width:480px;margin:0 auto;height:auto" role="img" aria-labelledby="e8-t e8-d" class="ke" id="e8" data-awake="">
<title id="e8-t">Oś nauki ramienia: cztery stopnie</title>
<desc id="e8-d">Od góry do dołu: poradnik NVIDII, programowanie i własne pomysły, rysunki, obserwacja człowieka przez kamerę. Ostatni stopień jest wyróżniony.</desc>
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
<g id="e8-stopien-1" class="ke-f"><circle cx="40" cy="48" r="8" fill="var(--i)"/><text class="ke-nr" x="72" y="34">krok 1</text><text x="72" y="56">poradnik NVIDII</text></g>
<g id="e8-stopien-2" class="ke-f" style="--ke-d:900ms"><circle cx="40" cy="118" r="8" fill="var(--i)"/><text class="ke-nr" x="72" y="104">krok 2</text><text x="72" y="126">programowanie i własne pomysły</text></g>
<g id="e8-stopien-3" class="ke-f" style="--ke-d:1700ms"><circle cx="40" cy="188" r="8" fill="var(--i)"/><text class="ke-nr" x="72" y="174">krok 3</text><text x="72" y="196">rysunki</text></g>
<g id="e8-stopien-4" class="ke-f" style="--ke-d:2500ms"><circle cx="40" cy="258" r="8" fill="var(--a)"/><text class="ke-nr" x="72" y="244">krok 4</text><text class="ke-a" x="72" y="266">obserwacja człowieka przez kamerę</text></g>
</g>
<g id="e8-znacznik" class="ke-f" style="--ke-d:3200ms"><circle class="ke-znacznik" cx="40" cy="258" r="16"/></g>
</svg>
</figure>

Tak jak duży model językowy odpowiada płynnie, a nie skokowo jak „tak” albo „nie”, tak ruch ramienia stał się ciągły i ludzki. Najmocniejszy moment przyszedł potem. Ramię dostało zadanie: zrobić ruch. Wykonało je po swojemu, w sposób, jakiego się nie spodziewałem.

Poniżej uproszczona zabawka: pokazujesz ramieniu na ekranie ruch, a ono go powtarza. To pierwszy krok, czyli naśladowanie. Prawdziwe ramię zrobiło potem coś własnego, a tego zabawka nie pokaże.

{% include "components/gra-teleop.liquid" %}

Z tego momentu wzięła się moja hipoteza. Tak jak duże modele językowe, w skrócie LLM-y, redefiniują pracę umysłową, tak Embodied AI, czyli sztuczna inteligencja z ciałem, zredefiniuje pracę fizyczną. Skoro maszyna wykonuje po swojemu, człowiek przestaje być wykonawcą. Staje się tym, kto wyznacza zadania, uczy i ocenia. Praca człowieka przesuwa się więc z wykonania w stronę uczenia.

<figure class="cytat-gosc" data-wstawka style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<img src="/assets/stills/portret-jensen-huang.jpg" alt="Jensen Huang" width="108" height="140" loading="lazy" style="width:108px;height:140px;object-fit:cover;border-radius:5px;flex:none">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">„Moment ChatGPT dla robotyki ogólnego przeznaczenia jest tuż za rogiem.”</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">Jensen Huang, szef NVIDII (targi CES, styczeń 2025, <a href="https://www.youtube.com/watch?v=k82RwXqZHY8&t=4598s">nagranie</a>). Fot. Anders Eidesvik, CC BY-SA 4.0</div>
</div>
</figure>

<figure class="os">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 310" width="100%" style="display:block;max-width:480px;margin:0 auto;height:auto" role="img" aria-labelledby="e10-t e10-d" class="ke" id="e10">
<title id="e10-t">LLM zmienia pracę umysłową, Embodied AI pracę fizyczną</title>
<desc id="e10-d">Dwa pola. LLM prowadzi do pracy umysłowej. Embodied AI prowadzi do pracy fizycznej i ma cztery ciała: ramię, koła, śmigła i nogi.</desc>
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
<text x="100" y="98" text-anchor="middle">praca umysłowa</text>
</g>
<g id="e10-embodied">
<rect class="ke-karta-a" x="210" y="12" width="180" height="104" rx="8"/>
<text class="ke-h ke-a" x="300" y="46" text-anchor="middle">Embodied AI</text>
<path class="ke-strz-a" d="M300 56 L300 74 M294 68 L300 75 L306 68"/>
<text class="ke-a" x="300" y="98" text-anchor="middle" font-weight="600">praca fizyczna</text>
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
<text x="65" y="246" text-anchor="middle">ramię</text>
<text x="155" y="246" text-anchor="middle">koła</text>
<text x="245" y="246" text-anchor="middle">śmigła</text>
<text x="335" y="246" text-anchor="middle">nogi</text>
</g>
<text class="ke-m" x="200" y="285" text-anchor="middle">cztery ciała tej samej myśli</text>
</svg>
</figure>

Jedno ramię z drukarki niczego tu nie dowodzi, więc sprawdzam hipotezę na cudzych wdrożeniach. Nie patrzę na to neutralnie, więc powiem to otwarcie: Veles Systems pracuje z danymi ruchu dla maszyn. Czytelnik ma prawo wziąć to pod uwagę przy każdym moim zdaniu.

## Co mówią liczby, a czego nie mówią

Karty i liczby poniżej mają jedno zadanie. Pokazują, że maszyny już przejmują wykonanie. O ludziach, którzy je uczą, dane mówią mało, i właśnie o tę lukę pytam w tym tekście.

Najbliższy dowód jest w magazynie. Robot Digit firmy Agility Robotics, amerykańskiego producenta humanoidów, przenosi pojemniki z robota mobilnego na przenośnik. Pracuje w magazynie GXO w stanie Georgia. GXO prowadzi magazyny i centra dystrybucji dla innych firm. Do listopada 2025 roku Digit przeniósł tam ponad 100 tys. pojemników. Maszyna przejęła więc konkretną czynność. Jest to jedno wąskie zadanie, a [komunikat firmy](https://www.agilityrobotics.com/content/digit-moves-over-100k-totes) nie podaje, ile Digitów tam pracuje. W październiku 2026 roku firmy ogłosiły wdrożenie w dwóch kolejnych stanach.

Dla mojej tezy ważniejsze jest coś innego. Agility pisze, że nowych czynności Digit uczy się najpierw z pokazów, w których człowiek prowadzi go zdalnie. Dopiero potem przychodzi trening i symulacja. Digita wciąż uczą ludzie.

<figure class="still-ill" data-wstawka>
<iframe src="https://www.youtube-nocookie.com/embed/w-CGSQAO5-Q?start=90&end=107&hl=en" title="Toyota Research Institute: jak uczymy roboty nowych zachowań" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>
<figcaption>Toyota Research Institute, laboratorium badawcze Toyoty (wrzesień 2023): „Zaczyna się od tego, że nauczyciel, sterując robotem zdalnie, pokazuje mu kilka umiejętności. (…) Często uczymy robota po południu, zostawiamy go, żeby uczył się przez noc, a rano zastajemy działające nowe zachowanie.”</figcaption>
</figure>

Szerszy obraz zależy od ciała maszyny. Pojazdy, drony i roboty magazynowe działają na dużą skalę, ciężarówki bez kierowcy dopiero zaczynają. Humanoidy, czyli roboty o ludzkiej sylwetce, to na razie wąskie wdrożenia. Międzynarodowa Federacja Robotyki (IFR) pisze w [raporcie z 2026 roku](https://ifr.org/img/worldrobotics/Executive_Summary_WR_2026_-_Industrial_Robots.pdf), że większość z nich to wciąż prototypy albo pilotaże. Liczby na kartach poniżej pochodzą z komunikatów samych firm i nie znalazłem ich niezależnego potwierdzenia.

<figure class="cytat-gosc" data-wstawka style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<img src="/assets/stills/portret-rodney-brooks.jpg" alt="Rodney Brooks" width="108" height="140" loading="lazy" style="width:108px;height:140px;object-fit:cover;border-radius:5px;flex:none">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">„Moim zdaniem wiara, że stanie się to w ciągu najbliższych dziesięcioleci, to czysta fantazja.”</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">Rodney Brooks, robotyk, współzałożyciel iRobot, o planie, by humanoidy zastąpiły ludzi w pracy ręcznej (<a href="https://rodneybrooks.com/why-todays-humanoids-wont-learn-dexterity/">własny blog</a>, wrzesień 2025). Fot. Christopher Michel, CC BY-SA 4.0</div>
</div>
</figure>

<figure class="karty" id="e11">
<span class="k-pyt">Skala produkcyjna</span>
<div class="karty-wiersz" style="margin-top:10px">
<div class="karta" data-dojrzalosc="1"><span class="k-pyt">Waymo · pojazd</span><span class="k-dana">500 tys.</span><span class="k-opis">Ponad tyle płatnych przejazdów tygodniowo w ponad 15 miastach USA.</span><span class="k-zrodlo"><a href="https://waymo.com/waymo-in-japan/">Waymo, stan na grudzień 2026</a></span></div>
<div class="karta" data-dojrzalosc="2"><span class="k-pyt">Zipline · dron</span><span class="k-dana">2,5 mln</span><span class="k-opis">Ponad tyle dostaw komercyjnych w sumie, w tym milion w ostatnim roku.</span><span class="k-zrodlo"><a href="https://www.zipline.com/newsroom/zipline-accelerates-u-s-growth-with-13x-marketplace-expansion-new-leadership-hires-and-launches-in-austin-and-cleveland">Zipline, 14.07.2026</a></span></div>
<div class="karta" data-dojrzalosc="3"><span class="k-pyt">Amazon · magazyn</span><span class="k-dana">1 mln</span><span class="k-opis">Milionowy robot w sieci ponad 300 obiektów.</span><span class="k-zrodlo"><a href="https://www.aboutamazon.com/news/operations/amazon-million-robots-ai-foundation-model">Amazon, 30.06.2025</a></span></div>
</div>
<span class="k-pyt" style="margin-top:22px">Skala wczesna i pilotaże</span>
<div class="karty-wiersz" style="margin-top:10px">
<div class="karta" data-dojrzalosc="4"><span class="k-pyt">Aurora · ciężarówka</span><span class="k-dana">500 tys.</span><span class="k-opis">Ponad tyle mil bez kierowcy do września 2026. Ponad 20 ciężarówek jest zbudowanych i wchodzi do floty. Cel 200 firma przesunęła z końca 2026 na koniec lutego 2027.</span><span class="k-zrodlo"><a href="https://ir.aurora.tech/sec-filings/all-sec-filings/content/0001828108-26-000092/aurora26q3shareholderlet.htm">Aurora, 28.10.2026</a></span></div>
<div class="karta" data-dojrzalosc="5"><span class="k-pyt">Digit · humanoid</span><span class="k-dana">100 tys.</span><span class="k-opis">Ponad tyle pojemników przeniósł Digit w magazynie GXO. To jedno wąskie zadanie; liczby robotów firma nie podaje.</span><span class="k-zrodlo"><a href="https://www.agilityrobotics.com/content/digit-moves-over-100k-totes">Agility, 20.11.2025</a></span></div>
<div class="karta" data-dojrzalosc="6"><span class="k-pyt">Humanoidy · ocena branży</span><span class="k-dana tekst">prototypy i pilotaże</span><span class="k-opis">Tak Międzynarodowa Federacja Robotyki opisuje dziś większość humanoidów.</span><span class="k-zrodlo"><a href="https://ifr.org/img/worldrobotics/Executive_Summary_WR_2026_-_Industrial_Robots.pdf">IFR, World Robotics 2026</a></span></div>
</div>
<figcaption>Liczby z komunikatów firm, bez niezależnego potwierdzenia. Ocena humanoidów: IFR.</figcaption>
</figure>

Prognozy dotyczące pracy są ostrożniejsze, niż sugerują nagłówki, i mierzą różne rzeczy. [Światowe Forum Ekonomiczne](https://www.weforum.org/press/2025/01/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces/) zapytało ponad tysiąc dużych firm między majem a wrześniem 2024 roku. Z ich odpowiedzi i danych Międzynarodowej Organizacji Pracy WEF szacuje, że do 2030 roku powstanie 170 mln miejsc pracy, a zniknie 92 mln. Bilans: 78 mln na plus.

W [rozdziale o perspektywach pracy](https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/2-jobs-outlook/) raport wskazuje robotykę i systemy autonomiczne jako trend, który zabierze netto najwięcej: około 5 mln miejsc w różnych zawodach. To szacunek dla całej gospodarki, a nie liczba etatów w branży robotycznej.

<figure class="karty" id="e12">
<div class="karty-wiersz">
<div class="karta" id="e12-nowe"><span class="k-pyt">Nowe miejsca pracy do 2030</span><span class="k-dana">170 mln</span>
<span class="pasek" style="display:block" role="img" aria-label="170 na 170 milionów"><span style="width:100%"></span></span>
<span class="pasek-skala"><span>0</span><span>170 mln</span></span></div>
<div class="karta" id="e12-zlikwidowane"><span class="k-pyt">Zlikwidowane</span><span class="k-dana">92 mln</span>
<span class="pasek" style="display:block" role="img" aria-label="92 na 170 milionów"><span style="width:54.1%;background:var(--muted)"></span></span>
<span class="pasek-skala"><span>0</span><span>170 mln</span></span></div>
<div class="karta" id="e12-netto"><span class="k-pyt">Netto</span><span class="k-dana">+78 mln</span>
<span class="pasek" style="display:block" role="img" aria-label="78 na 170 milionów"><span style="width:45.9%;background:var(--ink)"></span></span>
<span class="pasek-skala"><span>0</span><span>170 mln</span></span></div>
</div>
<figcaption>Szacunek WEF dla całej gospodarki do 2030 roku, na podstawie ankiety ponad tysiąca dużych firm (maj–wrzesień 2024). <a href="https://www.weforum.org/press/2025/01/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces/">World Economic Forum, styczeń 2025</a></figcaption>
</figure>
<figure class="karty jedna" id="e12-robotyka">
<div class="karty-wiersz">
<div class="karta"><span class="k-dana">5 mln</span><span class="k-opis">Około tylu miejsc pracy ubędzie netto do 2030 roku przez robotykę i systemy autonomiczne, w różnych zawodach. To największy ubytek wśród trendów w raporcie. <a href="https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/2-jobs-outlook/">World Economic Forum, „Jobs outlook”</a></span>
<span class="pasek" style="display:block" role="img" aria-label="około 5 na 170 milionów"><span style="width:2.9%"></span></span>
<span class="pasek-skala"><span>0</span><span>170 mln (ta sama skala)</span></span>
<span class="k-wniosek">szacunek dla całej gospodarki, nie liczba etatów w branży robotycznej</span></div>
</div>
</figure>

Dwie inne analizy mierzą co innego: [McKinsey](https://www.mckinsey.com/mgi/our-research/agents-robots-and-us-skill-partnerships-in-the-age-of-ai) i [Polski Instytut Ekonomiczny](https://pie.net.pl/polski-przemysl-potrzebuje-wiecej-robotow/).

<figure class="karty dwie" id="e13">
<div class="karty-wiersz">
<div class="karta" id="e13-mckinsey"><span class="k-pyt">McKinsey Global Institute · mierzy potencjał techniczny</span><span class="k-dana">57%</span><span class="k-opis">godzin pracy w USA dzisiejsza technologia mogłaby w teorii zautomatyzować. Na roboty przypada z tego 13%, na agentów programowych 44%. To potencjał, nie prognoza utraty pracy.</span><span class="k-zrodlo"><a href="https://www.mckinsey.com/mgi/our-research/agents-robots-and-us-skill-partnerships-in-the-age-of-ai">McKinsey, listopad 2025</a></span></div>
<div class="karta" id="e13-pie"><span class="k-pyt">Polski Instytut Ekonomiczny · 20 wywiadów z kadrą kierowniczą</span><span class="k-dana tekst">roboty zapełniają wakaty</span><span class="k-opis">Rozmówcy nie mówili o zwolnieniach. Opowiadali o nowych stanowiskach: operator robota, nadzorca ruchu, programista. Zajmowali je często dotychczasowi pracownicy po szkoleniu.</span><span class="k-zrodlo"><a href="https://pie.net.pl/polski-przemysl-potrzebuje-wiecej-robotow/">PIE, lipiec 2024</a></span></div>
</div>
<figcaption>Dwie liczby, które mierzą co innego.</figcaption>
</figure>

Nadzór to jeszcze nie uczenie maszyn. Analiza PIE opiera się na rozmowach z kadrą firm, a szacunek WEF dotyczy całej gospodarki, więc obie mogą być prawdziwe. Wniosek dla mojej tezy: żadna z trzech nie mierzy tego, o co pytam, czyli ilu ludzi nauczy maszyny i jak się tego nauczą.

Maszyna już przenosi pojemnik. Kto będzie umiał ją nauczyć następnego zadania i jak zdobędzie potrzebne doświadczenie? Z liczb wynikają trzy pytania: o skalę, o tempo i o szczebel wejścia. Żadne nie ma dziś odpowiedzi. Przy pierwszym mam tylko przypuszczenie, bez źródła: jeden operator może pilnować wielu maszyn, więc miejsc może być niewiele. Przy drugim opieram się na raporcie [Allianz Research](https://www.allianz.com/content/dam/onemarketing/azcom/Allianz_com/economic-research/publications/specials/en/2025/june/2025-06-11-Robotics-AZ.pdf).

<figure class="karty" id="e14">
<div class="karty-wiersz">
<div class="karta" id="e14-skala"><span class="k-pyt">Skala</span><span class="k-dana tekst">Ile będzie miejsc pracy?</span><span class="k-opis">Jeden operator może nadzorować wiele maszyn. Bilansu etatów nikt dziś nie ma.</span></div>
<div class="karta" id="e14-tempo"><span class="k-pyt">Tempo</span><span class="k-dana tekst">Czy zdążymy się przeszkolić?</span><span class="k-opis">Odsetek firm z co najmniej 10 pracownikami, które szkolą pracowników: 2015 (pasek szary) i 2020 (niebieski, czas pandemii).</span>
<span class="k-zrodlo">UE: 71% → 67%</span>
<span class="pasek" style="display:block" role="img" aria-label="UE: 71 procent w 2015, 67 procent w 2020"><span style="width:71%;background:var(--muted)"></span></span>
<span class="pasek" style="display:block;margin-top:4px"><span style="width:67%"></span></span>
<span class="k-zrodlo">Polska: 45% → 41%</span>
<span class="pasek" style="display:block" role="img" aria-label="Polska: 45 procent w 2015, 41 procent w 2020"><span style="width:45%;background:var(--muted)"></span></span>
<span class="pasek" style="display:block;margin-top:4px"><span style="width:41%"></span></span>
<span class="k-opis" style="margin-top:14px">Według Allianz 76% firm z UE uważa brak umiejętności za barierę inwestycji. Raport nie podaje roku badania.</span>
<span class="k-zrodlo"><a href="https://www.allianz.com/content/dam/onemarketing/azcom/Allianz_com/economic-research/publications/specials/en/2025/june/2025-06-11-Robotics-AZ.pdf">Eurostat za Allianz Research, czerwiec 2025</a></span></div>
<div class="karta" id="e14-szczebel"><span class="k-pyt">Szczebel wejścia</span><span class="k-dana tekst">Jak wejść do zawodu?</span><span class="k-opis">Gdy AI robi pierwsze analizy, początkujący traci drogę do doświadczenia. Ta sama groźba dotyczy młodego magazyniera.</span></div>
</div>
<figcaption>Trzy pytania, na które liczby jeszcze nie odpowiadają.</figcaption>
</figure>

## Kto przetrwa

Teraz prognoza, którą stawiam sam: przetrwają ci, którzy porzucą ambicję, by wykonywać swoją pracę samodzielnie. Zajmą się za to delegowaniem jej agentom i będą kształtować swoje tworzywo pośrednio, przez agentów, zarówno w świecie cyfrowym, jak i w rzeczywistym, czyli przez Embodied AI. Nie porzucamy przy tym rzemiosła, tylko ambicję robienia wszystkiego własnymi rękami. Rzemiosło jest potrzebne, żeby ocenić, czego uczyć i czy maszyna robi dobrze.

<figure class="os">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 360" width="100%" style="display:block;max-width:480px;margin:0 auto;height:auto" role="img" aria-labelledby="e15-t e15-d" class="ke" id="e15" data-awake="">
<title id="e15-t">Człowiek, agent i świat: tor cyfrowy i tor fizyczny</title>
<desc id="e15-d">Człowiek stoi na górze, świat na dole. Między nimi stoi agent. Od agenta do świata prowadzą dwa tory: cyfrowy i fizyczny. Linią przerywaną zaznaczono dawną drogę: bezpośrednio, przez narzędzie.</desc>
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
<text class="ke-m ke-f" x="352" y="92" text-anchor="end">bezpośrednio,</text>
<text class="ke-m ke-f" x="352" y="109" text-anchor="end">przez narzędzie</text>
<g id="e15-czlowiek"><rect class="ke-w" x="140" y="18" width="120" height="42" rx="21"/><text x="200" y="45" text-anchor="middle">człowiek</text></g>
<path id="e15-polecenie" class="ke-droga ke-d" style="--ke-d:900ms" pathLength="1" d="M200 60 L200 134" marker-end="url(#e15-gi)"/>
<g id="e15-agent" class="ke-f" style="--ke-d:1700ms"><rect class="ke-w-a" x="140" y="140" width="120" height="42" rx="21"/><text class="ke-a" x="200" y="167" text-anchor="middle">agent</text></g>
<path id="e15-tor-cyfrowy" class="ke-droga ke-d" style="--ke-d:2300ms" pathLength="1" d="M172 182 C 150 226 140 262 140 296" marker-end="url(#e15-gi)"/>
<path id="e15-tor-fizyczny" class="ke-droga-a ke-d" style="--ke-d:2800ms" pathLength="1" d="M228 182 C 250 226 260 262 260 296" marker-end="url(#e15-ga)"/>
<text class="ke-f" style="--ke-d:2700ms" x="126" y="240" text-anchor="end">tor cyfrowy</text>
<text class="ke-a ke-f" style="--ke-d:3200ms" x="274" y="240">tor fizyczny</text>
<g id="e15-swiat"><rect class="ke-w" x="90" y="302" width="220" height="42" rx="8"/><text x="200" y="329" text-anchor="middle">świat</text></g>
</svg>
</figure>

To jest zakład, nie ustalenie, i nie zamyka żadnego z trzech pytań. Trzecie z nich wraca do maszyny, która przenosi pojemnik w magazynie: kto będzie umiał nauczyć ją następnego zadania.

Ta zmiana dotknie także ludzi, którzy dziś niczego nie projektują ani nie programują. Magazynier, kierowca i pracownik linii będą musieli rozstrzygnąć, czy dalej wykonywać, czy uczyć się kierowania maszynami. Dlatego na te trzy pytania muszą odpowiedzieć ludzie, którzy decydują o szkołach, szkoleniach i zasadach zatrudnienia, a nie autor jednego bloga.

## Świat bez filmu

Wyobraźnia i odwaga to jeszcze nie wszystko. Kto ma uczyć maszynę, musi znać rzemiosło na tyle, żeby ocenić jej wynik i nauczyć następcę. Bez tego wyobraźnia nie ma czym sprawdzić, czy maszyna zrobiła to, co trzeba.

Wracam do początku. Musiałem wyobrazić sobie świat bez produkcji filmowej w dzisiejszej postaci, żeby w ogóle wiedzieć, do czego się przygotowywać. Z robotami będzie podobnie: będzie je uczył ten, kto wyobrazi sobie, co mają robić w świecie, którego jeszcze nie ma. Wyobraźnia i odwaga są więc kompetencjami nauczyciela maszyn.

<figure class="cytat-gosc" data-wstawka style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">„Projektant to jest bardzo piękny zawód. Wymyślanie wszystkiego od początku i życie w przyszłości.”</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">Janusz Kaniewski, projektant (<a href="https://www.designalive.pl/5-lat-temu-w-wieku-41-lat-odszedl-janusz-kaniewski-wspominamy-naszego-przyjaciela/">wywiad w „Design Alive”</a>, 2013)</div>
</div>
</figure>

<figure class="hero-ill">
<span class="only-light">{% img "src/assets/ill/light/ill-kto-uczy-roboty-2-1400.jpg", "Pusta hala, trzy kamery pod pokrowcami i pomarańczowe ramię robota, które czeka — ołówek i akwarela" %}</span>
<span class="only-dark">{% img "src/assets/ill/dark/dill-kto-uczy-roboty-2-1400.jpg", "Pusta hala, trzy kamery pod pokrowcami i pomarańczowe ramię robota, które czeka — kreda na ciemnym papierze" %}</span>
</figure>

Nie wiem, ile miejsc pracy z tego powstanie. Wiem, że o tym, kto na tej zmianie skorzysta, zadecyduje to, czego zaczniemy uczyć. Potrzebna jest odwaga, żeby oddać wykonanie maszynie i wziąć odpowiedzialność za to, czego ją uczymy, bez gubienia rzemiosła, które pozwala ocenić jej pracę.

<aside class="wyimek">Uczmy wyobraźni i odwagi.<span class="wyimek-autor">— Artur Paprocki</span></aside>
