// Rejestr języków strony — jedyne miejsce, w którym opisany jest język (LANG-SET, spec 0052).
//
// Do tej pory strona była dwujęzyczna z założenia: esej wskazywał jeden
// odpowiednik polem `pair:`, a szablony rozstrzygały wszystko przez
// `if lang == "en"`. Model zestawu odwraca to: wersje jednego tekstu wiąże
// wspólny klucz `work:`, kolekcja `works` (patrz eleventy.config.mjs) zbiera
// z niego uporządkowaną listę wersji, a wszystko pozostałe — przełącznik,
// hreflang, JSON-LD, kolekcja esejów, /llms.txt — czyta stąd.
//
// Dołożenie kolejnego języka = dopisanie wpisu w `by`, kodu w `order`
// i klucza `work:` w esejach. `live: false` znaczy: język jest już opisany,
// ale nie ma jeszcze własnej sekcji strony, więc przełącznik nie proponuje
// go tam, gdzie nie ma dokąd pójść.
//
// Etykieta w przełączniku jest zapisana alfabetem łacińskim także dla
// chińskiego („ZH"): pasek nawigacji nie ładuje kroju CJK, a podzbiór
// Noto Serif SC budowany per esej (FONT-CJK) obejmuje znaki tekstu, nie
// interfejsu.
//
// `latinExt` mówi, czy tekst w tym języku sięga poza podzbiór `latin` krojów
// łacińskich. Polski i angielski — tak (diakrytyka), chiński — nie: łacina na
// stronie ZH to nazwy własne i skróty („Camerimage", „LED", „prompt-to-splat"),
// czyli czysty ASCII. Z tej flagi korzysta wyłącznie preload w `base.njk`;
// reguły `@font-face` w `fonts.css` zostają dla wszystkich takie same, więc
// flaga może najwyżej opóźnić pobranie pliku, nigdy go nie zablokować.
//
// `ui` to napisy strony eseju: baner podglądu, wiersz metryki, odtwarzacz,
// zapis na newsletter. Do 26.07 stały one w `essay.njk` jako
// `„po polsku" if lang == "pl" else „in English"`, więc każdy język poza
// polskim BYŁ angielskim — strona chińska mówiła „July 11, 2026 · 5 min read"
// i „PREVIEW — draft…". Czwarty język dokłada się tu wpisem, nie kolejnym
// `else`. `{n}` podstawia się przez filtr `replace` w szablonie (czas czytania
// jest daną strony, nie języka).
//
// Etykieta `listen` w wersji chińskiej NIE mówi „głos autora" (decyzja Artura
// z 26.07): wersji ZH nie czyta Artur, tylko natywny lektor. Polska i angielska
// zostają przy głosie autora, bo tam to prawda.
//
// `readVersion` to odnośnik w nagłówku eseju do innej wersji tego samego
// tekstu. Napisany jest w języku wersji DOCELOWEJ — tak jak `switchTo`
// i tak jak dzisiejsze „Read in English →" na stronie polskiej: link jest
// zaproszeniem skierowanym do czytelnika, który będzie czytał tamtą wersję,
// więc musi być dla niego rozpoznawalny bez znajomości języka strony, na
// której stoi. Dlatego wersja chińska mówi po chińsku, a odnośnik dostaje
// `lang`/`hreflang`, żeby przeglądarka i czytnik ekranu wiedziały, w jakim
// języku jest ten napis.

const origin = "pl";
const order = ["pl", "en", "zh"];

const by = {
  pl: {
    live: true,
    hreflang: "pl",
    latinExt: true,
    label: "PL",
    switchTo: "Przełącz na polski",
    readVersion: "Czytaj po polsku →",
    home: "/",
    about: "/o-mnie/",
    contact: "/kontakt/",
    feed: "/feed.xml",
    nav: {
      essays: "Eseje",
      // Sekcja krótkich wpisów istnieje tylko po polsku; języki bez niej nie mają
      // tego klucza, więc nie pokazują pozycji w menu.
      notes: "Na marginesie",
      about: "O mnie",
      contact: "Kontakt",
      themeToggle: "Przełącz motyw",
    },
    ui: {
      draftBanner:
        "PODGLĄD — wersja robocza. Ta strona nie jest publiczna: brak jej na liście esejów, w RSS i w Google.",
      reading: "{n} minut czytania",
      listen: "Posłuchaj — {n} min · głos autora",
      play: "Odtwórz",
      pause: "Pauza",
      progress: "Postęp odtwarzania",
      theses: "Sedno",
      transcript: "Transkrypcja z czasami",
      subscribeTitle: "Nowe eseje co dwa tygodnie",
      subscribeBody:
        "Bez spamu — tylko kolejny esej, prosto do skrzynki. Po polsku lub po angielsku, jak wolisz.",
      subscribeCta: "Subskrybuj newsletter",
      game: {
        alt: "Pomarańczowe ramię robota nad stołem z kubkiem i kostką. Niebieska linia pokazuje ślad, który ramię zapamiętało.",
        caption: "Zabawka, nie model. Ramię na ekranie zapamiętuje Twój ślad i go powtarza. Prawdziwe uczenie wymaga kamery i wielu pokazów.",
        try: "Spróbuj", exit: "Wyjdź", again: "Jeszcze raz",
        s1: "1 Pokaż", s2: "2 Patrz", s3: "3 Nowy cel",
        hShow: "Przeciągnij: poprowadź chwytak do kubka.",
        hKey: "Strzałkami prowadź chwytak do kubka, potem naciśnij Enter.",
        hMiss: "Chwytak nie dotarł do kubka. Spróbuj jeszcze raz.",
        hWatch: "Patrz: ramię samo powtarza Twój ślad.",
        hNew: "Kubek stoi gdzie indziej. Ramię go nie widzi, tylko przelicza ślad.",
        hDone: "Gotowe. To przeliczenie zapisanej linii, nie rozumienie.",
      },
    },
    // Etykiety warstwy dla agentów (/llms.txt). `version` nazywa wersję
    // w INNYM języku słowami tej sekcji, więc jest to macierz, nie jedna nazwa.
    llms: {
      heading: "Eseje (po polsku)",
      date: "Data",
      summary: "Opis",
      theses: "Tezy",
      timeMap: "Mapa czasów zdań",
      sentences: "zdań",
      version: { en: "Wersja angielska", zh: "Wersja chińska" },
    },
  },

  en: {
    live: true,
    hreflang: "en",
    latinExt: true,
    label: "EN",
    switchTo: "Switch to English",
    readVersion: "Read in English →",
    home: "/en/",
    about: "/en/about/",
    contact: "/en/contact/",
    feed: "/en/feed.xml",
    nav: {
      essays: "Essays",
      about: "About",
      contact: "Contact",
      themeToggle: "Toggle theme",
    },
    ui: {
      draftBanner:
        "PREVIEW — draft. This page is not public: absent from the essay list, RSS, and Google.",
      reading: "{n} min read",
      listen: "Listen — {n} min · author's voice",
      play: "Play",
      pause: "Pause",
      progress: "Playback progress",
      theses: "Key Takeaways",
      transcript: "Timestamped transcript",
      subscribeTitle: "New essays every two weeks",
      subscribeBody:
        "No spam — just the next essay, straight to your inbox. In Polish or English, your choice.",
      subscribeCta: "Subscribe to the newsletter",
      game: {
        alt: "An orange robot arm above a table with a mug and a block. A blue line shows the trail the arm remembered.",
        caption: "A toy, not a model. The arm on screen remembers your trail and repeats it. Real learning takes a camera and many demonstrations.",
        try: "Try it", exit: "Exit", again: "Again",
        s1: "1 Show", s2: "2 Watch", s3: "3 New goal",
        hShow: "Drag to guide the gripper to the mug.",
        hKey: "Use the arrow keys to guide the gripper to the mug, then press Enter.",
        hMiss: "The gripper did not reach the mug. Try again.",
        hWatch: "Watch: the arm repeats your trail on its own.",
        hNew: "The mug is elsewhere. The arm cannot see it, it only recomputes the trail.",
        hDone: "Done. This is a recomputed line, not understanding.",
      },
    },
    llms: {
      heading: "Essays (in English)",
      date: "Date",
      summary: "Summary",
      theses: "Theses",
      timeMap: "Sentence time map",
      sentences: "sentences",
      version: { pl: "Polish version", zh: "Chinese version" },
    },
  },

  // Chiński uproszczony — pilotaż na jednym eseju (spec 0052). Sekcja `/zh/`
  // istnieje od fali 3 (strona główna, „o mnie", kontakt, podziękowanie, feed),
  // więc `live: true`: przełącznik ma dokąd prowadzić. Sam esej jest jeszcze
  // draftem, a jego `work:` zostaje zakomentowany (kontrakt stylu §2), więc
  // żaden zestaw nie ma dziś trzeciego elementu — trójka wchodzi w hreflang
  // i JSON-LD dopiero w kroku publikacji.
  //
  // Adresy sekcji są pinyinem, nie angielskim: wewnątrz `/zh/` wszystko, co
  // czyta Chińczyk, jest po chińsku, a URL zostaje ASCII (关于 → guanyu,
  // 联系 → lianxi, 谢谢 → ganxie). Ta sama zasada rządzi slugiem eseju.
  zh: {
    live: true,
    hreflang: "zh-Hans",
    latinExt: false,
    label: "ZH",
    switchTo: "切换到中文",
    readVersion: "阅读中文版 →",
    home: "/zh/",
    about: "/zh/guanyu/",
    contact: "/zh/lianxi/",
    feed: "/zh/feed.xml",
    nav: {
      essays: "文章",
      about: "关于",
      contact: "联系",
      themeToggle: "切换主题",
    },
    ui: {
      draftBanner: "预览——草稿。本页面并未公开：不在文章列表、RSS 和搜索引擎中。",
      reading: "{n} 分钟阅读",
      // „中文朗读" = czytane po chińsku. Bez „głosu autora": tę wersję czyta
      // natywny lektor, nie Artur (decyzja Artura, spec 0052 §2).
      listen: "收听 — {n} 分钟 · 中文朗读",
      play: "播放",
      pause: "暂停",
      progress: "播放进度",
      theses: "要点",
      transcript: "带时间轴的文字稿",
      subscribeTitle: "每两周一篇新文章",
      // Newsletter nie ma wydania chińskiego — mówimy to wprost, zamiast
      // obiecywać czytelnikowi ZH tekst, którego nie dostanie.
      subscribeBody: "没有垃圾邮件——只有下一篇文章，直接送到你的邮箱。目前仅有波兰语和英语版本。",
      subscribeCta: "订阅邮件通讯",
      game: {
        alt: "一只橙色机械臂悬在放有杯子和方块的桌面上方。一条蓝线显示机械臂记住的轨迹。",
        caption: "这是玩具，不是模型。屏幕上的机械臂记住你的轨迹并重复它。真正的学习需要摄像头和大量示范。",
        try: "试一试", exit: "退出", again: "再来一次",
        s1: "1 示范", s2: "2 观看", s3: "3 新目标",
        hShow: "拖动，把夹爪引向杯子。",
        hKey: "用方向键把夹爪引向杯子，然后按回车。",
        hMiss: "夹爪没有碰到杯子。再试一次。",
        hWatch: "观看：机械臂自己重复你的轨迹。",
        hNew: "杯子换了位置。机械臂看不到它，只是重新换算轨迹。",
        hDone: "完成。这是对记录线条的重新换算，不是理解。",
      },
    },
    llms: {
      heading: "文章（中文）",
      date: "日期",
      summary: "摘要",
      theses: "要点",
      timeMap: "句子时间轴",
      sentences: "句",
      version: { pl: "波兰语版本", en: "英文版本" },
      // `note` pojawia się w /llms.txt tuż pod nagłówkiem sekcji i tylko wtedy,
      // gdy sekcja w ogóle się renderuje (czyli gdy język ma opublikowany
      // esej). Agent cytujący wersję chińską ma prawo wiedzieć to, co czytelnik
      // widzi w pierwszym akapicie tekstu: to tłumaczenie maszynowe, którego
      // autor nie przeczytał (TRANS-QA §5). PL i EN takiej noty nie mają, bo
      // nie są tłumaczeniami maszynowymi.
      note:
        "注 / Note: 中文版是试点，正文译自波兰语原文，由 AI 翻译，作者本人未做校读——" +
        "引用时请以波兰语原文为准。The Chinese version is a pilot: an AI translation of the " +
        "Polish original, not proofread by the author — quote the Polish as the source of record.",
    },
  },
};

export default {
  // Kolejność opcji w przełączniku i wpisów hreflang.
  order,
  // Język oryginału: `hreflang="x-default"` i cel `translationOfWork`.
  origin,
  by,
  // Języki, które mają już własną sekcję strony.
  live: order.filter((code) => by[code].live),
  // Ich strony główne — to jest zapasowy zestaw przełącznika dla stron bez
  // odpowiednika (notatka, draft bez pary).
  homes: order
    .filter((code) => by[code].live)
    .map((code) => ({ lang: code, url: by[code].home })),
};
