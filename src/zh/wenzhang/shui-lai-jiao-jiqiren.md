---
title: "谁来教机器人"
description: "这篇文章谈的是：具身智能，也就是有身体的人工智能，将像大型语言模型重新定义脑力劳动那样，重新定义体力劳动——以及为什么能够想象出一个尚不存在的世界的人，才会成为机器人的老师。"
date: 2026-11-30
work: kto-uczy-roboty
heroLight: ill-kto-uczy-roboty-1400
heroDark: dill-kto-uczy-roboty-1400
heroAlt: "俯视一张圆桌：拿着纸的设计师、抱着笔记本电脑的信息技术人员、拿着工程图纸的工程师，第四个座位上是一只橙色机械臂——带水彩的松散铅笔草图"
readingTime: 7
audio: /assets/audio/shui-lai-jiao-jiqiren-zh.mp3
theses:
  - "正如大型语言模型（简称 LLM）正在重新定义脑力劳动，具身智能（Embodied AI），也就是有身体的人工智能，将重新定义体力劳动。"
  - "于是，人的工作从亲手执行转向教导。"
  - "所以，想象力和勇气，正是机器的老师需要的能力。"
---

<aside class="essay-meta translation-note">本文译自 Artur Paprocki 的波兰语原文，译文由 AI 完成，作者本人未做校读。</aside>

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

波兰汽车设计师雅努什·卡涅夫斯基（Janusz Kaniewski）的一个想法，我一直记着。他参与设计了[法拉利 California 和 458 Italia](https://culture.pl/en/article/edgy-new-car-designs-from-poland)，还留下一本书[《设计：关于设计未来的讲座与对话》](https://thepolishbookstore.com/en/p/201072/design-wyklady-i-rozmowy-o-projektowaniu-przyszlosci)（波兰语原版）。我按记忆转述，这不是原话引用：如果你想为人们做出产品或服务，就先想象他们将生活在怎样的世界里。他举的法拉利例子留在了我脑子里：将来显示身份的会是那把车钥匙本身，而不是拥有那辆车。意思是，身份将不再来自占有物品，而想为这样的世界做设计的人，必须先把它想象出来。

<figure class="still-ill" data-wstawka>
<img src="/assets/stills/ferrari-458-italia.jpg" alt="一辆白色法拉利458 Italia的正面" loading="lazy" style="display:block;width:100%;height:auto">
<figcaption>法拉利458 Italia，卡涅夫斯基参与过的车型之一。摄影：Vauxford，Wikimedia Commons，CC BY-SA 4.0。</figcaption>
</figure>

我经营着华沙的创意制作公司 Veles Productions：电影、电视、虚拟制作、动作捕捉。我自己也不得不迈出类似的一步。我必须想象一个没有我们今天所见的产品和服务的世界，比如一个没有现在这种形态的影视制作的世界，而这种制作正是我在做的事。

<figure class="still-ill" data-wstawka>
<iframe src="https://www.youtube-nocookie.com/embed/ECIYtVGmYPY?start=289&end=302&hl=en" title="卡涅夫斯基在TEDxPoznań谈设计未来" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>
<figcaption>雅努什·卡涅夫斯基（TEDxPoznań，2014年，波兰语演讲）：“这座城市将会是什么样子？我现在做设计，就必须知道10到15年后，我的设计会处在什么样的环境里。”</figcaption>
</figure>

## 2022 年与 Veles Systems

2022 年我第一次和 ChatGPT 3.5 对话，我把那次经历叫作脑子里的一盘棋。只凭一步棋来评判整盘棋，并不明智：能看到后面五步的人，会看出整个领域正在改变，今天看似失利的一步，将来可能让人赢下整盘棋。今天在我看来，这一步就是放弃一部分自己的工作。

那时我明白，几年后人们需要什么能力，将很难判断。我的看法是：以知识为基础的能力正在退到后面。走到前面的是勇气和对未来的思考，也就是想象未来的能力。于是有了 Veles Systems，我的第二家公司，业务是供机器使用的动作数据、故事生产的自动化，以及机器人。

<figure class="os">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 290" width="100%" style="display:block;max-width:480px;margin:0 auto;height:auto" role="img" aria-labelledby="e3-t e3-d" class="ke" id="e3" data-awake="">
<title id="e3-t">知识下降，勇气和想象力上升</title>
<desc id="e3-d">两条随时间变化的曲线。知识从左到右下降。勇气和想象力上升。图中只表示方向，没有数字。</desc>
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
<text class="ke-m" x="382" y="277" text-anchor="end">时间</text>
<text class="ke-m" x="30" y="277">2022</text>
</g>
<g id="e3-wiedza">
<path id="e3-krzywa-wiedza" class="ke-lin-i ke-d" pathLength="1" d="M40 78 C 140 86 240 170 362 218" marker-end="url(#e3-gi)"/>
<circle id="e3-kropka-wiedza" class="ke-f" cx="40" cy="78" r="5" fill="var(--i)"/>
<text class="ke-f" style="--ke-d:900ms" x="362" y="242" text-anchor="end">知识下降</text>
</g>
<g id="e3-odwaga">
<path id="e3-krzywa-odwaga" class="ke-lin-a ke-d" style="--ke-d:1300ms" pathLength="1" d="M40 218 C 150 206 250 126 362 72" marker-end="url(#e3-ga)"/>
<circle id="e3-kropka-odwaga" class="ke-f" style="--ke-d:1300ms" cx="40" cy="218" r="5" fill="var(--a)"/>
<text class="ke-a ke-f" style="--ke-d:2200ms" x="362" y="50" text-anchor="end">勇气和想象力上升</text>
</g>
<text class="ke-m" x="40" y="132">表示方向，并非测量</text>
</svg>
</figure>

## 一支来自能力两极的团队

我在波兰电视台担任过图形工作室的负责人。出于自己的兴趣，我还接手了用 Vizrt 系统部署实时图形的项目，也就是节目播出时由计算机当场绘制的图形。

不过最让我乐在其中的，是打造一个工作场所，让设计师、信息技术人员和工程师这些能力上分处两极、性情也大不相同的人，变成一个整体。得教会他们彼此沟通。

如今，这张桌子旁来了新的团队成员。先是智能体，也就是可以把整项任务交给它的程序；现在又来了能在真实世界里行动的机器。安排它们的工作、教它们做事，和我熟悉多年的是同一份活，只是桌边多了一种新同事。和人打交道、和机器打交道，开头都一样：先要约定共同的语言，分好工。

<figure class="os">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 335" width="100%" style="display:block;max-width:480px;margin:0 auto;height:auto" role="img" aria-labelledby="e4-t e4-d" class="ke" id="e4" data-awake="">
<title id="e4-t">团队的圆桌：设计师、信息技术人员、工程师，智能体和机器也坐了过来</title>
<desc id="e4-d">一张有五个座位的圆桌。三个座位坐着人：设计师、信息技术人员和工程师。另外两个用虚线画出的座位，属于智能体和机器。</desc>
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
<text class="ke-f" style="--ke-d:700ms" x="200" y="14" text-anchor="middle">设计师</text>
<g id="e4-informatyk" class="ke-czlowiek ke-f" style="--ke-d:1000ms" transform="translate(322 132)"><circle class="ke-miejsce" r="22"/><circle class="ke-glowa" r="8"/></g>
<text class="ke-f" style="--ke-d:1000ms" x="322" y="171" text-anchor="middle">技术人员</text>
<g id="e4-inzynier" class="ke-czlowiek ke-f" style="--ke-d:1300ms" transform="translate(275 276)"><circle class="ke-miejsce" r="22"/><circle class="ke-glowa" r="8"/></g>
<text class="ke-f" style="--ke-d:1300ms" x="275" y="315" text-anchor="middle">工程师</text>
</g>
<g id="e4-nowi">
<g id="e4-agent" class="ke-nowy ke-f" style="--ke-d:2100ms" transform="translate(125 276)">
<circle class="ke-nowy-obrys" r="22"/>
<path class="ke-nowy-kreska ke-d" style="--ke-d:2300ms" pathLength="1" d="M-9 7 L0 -8 L9 7 Z"/>
<circle class="ke-nowy-wezel" cx="-9" cy="7" r="3.2"/><circle class="ke-nowy-wezel" cx="0" cy="-8" r="3.2"/><circle class="ke-nowy-wezel" cx="9" cy="7" r="3.2"/>
</g>
<text class="ke-a ke-f" style="--ke-d:2300ms" x="125" y="315" text-anchor="middle">智能体</text>
<g id="e4-maszyna" class="ke-nowy ke-f" style="--ke-d:2800ms" transform="translate(78 132)">
<rect class="ke-nowy-obrys" x="-22" y="-22" width="44" height="44" rx="8"/>
<path class="ke-nowy-kreska ke-d" style="--ke-d:3000ms" pathLength="1" d="M-12 11 L-12 2 L0 -6 L11 -1"/>
<circle class="ke-nowy-wezel" cx="-12" cy="11" r="3.2"/><circle class="ke-nowy-wezel" cx="0" cy="-6" r="3.2"/>
<path class="ke-nowy-kreska ke-d" style="--ke-d:3300ms" pathLength="1" d="M11 -1 L16 -6 M11 -1 L16 4"/>
</g>
<text class="ke-a ke-f" style="--ke-d:3000ms" x="78" y="171" text-anchor="middle">机器</text>
</g>
</svg>
</figure>

## 被程序顶替了位置的设计师

2023 年的一份管理报告里写着这样一句话：我们辞退了概念设计师，也就是画前期概念图的人，雇用了 Midjourney。艺术指导由我接手。

我理解那些说 Midjourney 在偷走他们才华的数字画师。另一方面，我也听游戏工作室的艺术总监说过，一个总监在项目里独自能做出的插图数量翻了很多倍，而且不用跟别人的自尊心较劲。这话听起来有争议，但别人就是这么跟我说的。在我看来，技术终将把执行本身，也就是画画这件事，挤出去。

也就是说，机器先是从一些人的作品里学习，后来又接手了这些人的工作。Midjourney 的创始人[在 2022 年承认](https://petapixel.com/2022/12/21/midjourny-founder-admits-to-using-a-hundred-million-images-without-consent/)，公司没有征求过艺术家的同意。2023 年，中国的游戏插画师[告诉记者](https://restofworld.org/2023/ai-china-video-game-layoffs-illustrators/)，工作室裁掉他们，原因之一就是图片改由程序生成。我在 2024 年的一篇文章里写过这件事。

<figure class="cytat-gosc" data-wstawka style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">“没有。要弄到一亿张图片，又知道它们从哪里来，其实没有什么办法。”</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">Midjourney创始人David Holz，回答是否征得过艺术家同意（《福布斯》专访，2022年，<a href="https://petapixel.com/2022/12/21/midjourny-founder-admits-to-using-a-hundred-million-images-without-consent/">转引自PetaPixel</a>）</div>
</div>
</figure>

<aside class="wyimek">人工智能让数百名概念设计师失去了工作，还在学习过程中利用了他们的风格。<span class="wyimek-autor">——Artur Paprocki，2024 年的文章</span></aside>

这个数字是我 2024 年的估计，不是统计结果。

<figure class="karty dwie" id="e6">
<div class="karty-wiersz">
<div class="karta" id="e6-wykonanie"><span class="k-pyt">执行</span><span class="k-dana">程序</span><span class="k-opis">Midjourney 取代了一个概念设计师岗位。</span><span class="k-zrodlo">Veles 管理报告，2023 年 3 月</span></div>
<div class="karta" id="e6-odpowiedzialnosc"><span class="k-pyt">责任</span><span class="k-dana">我</span><span class="k-opis">艺术指导，以及对创作方向的验收。</span><span class="k-zrodlo">Veles 管理报告，2023 年 3 月</span></div>
</div>
</figure>

程序接手了某项操作，并没有决定原来做这件事的人接下来做什么。那是这个人自己的选择。

<figure class="cytat-gosc" data-wstawka style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">“AI的发展速度远远超出了我们的想象。过去十个人做的工作，现在可能两个人就能完成。”</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">Xu Yingying，重庆的游戏插画师（<a href="https://restofworld.org/2023/ai-china-video-game-layoffs-illustrators/">Rest of World</a>，2023年4月）</div>
</div>
</figure>

## 用自己的办法完成任务的机械臂

在物理世界里，我们也遇到过类似的事：机器接手了执行，我们转向了教导。那不是大型工业机器人，只是一只非常简化的机械臂，运动链很简单，用普通的 3D 打印机打出来的。我们开始教它，它进步之快让我们吃惊。

一开始我们跟着芯片厂商 NVIDIA 的一份普通教程做，到最后则是通过摄像头观察人来学习。教它画画的是另一个语言模型，不是人。我们给那个模型布置任务，再评判结果。

<figure class="still-ill">
<video src="/assets/video/kto-uczy-roboty-ramie.mp4" poster="/assets/video/kto-uczy-roboty-ramie-poster.jpg" controls muted loop playsinline preload="metadata" width="1280" height="720" style="display:block;width:100%;height:auto" aria-label="一只 3D 打印的橙色机械臂在绿幕影棚里用铅笔在纸上画画"></video>
<figcaption>我们用 3D 打印机做的机械臂正在学习：用铅笔在纸上画画。Veles 影棚，未经剪辑的录像。</figcaption>
</figure>

<figure class="os">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" style="display:block;max-width:480px;margin:0 auto;height:auto" role="img" aria-labelledby="e8-t e8-d" class="ke" id="e8" data-awake="">
<title id="e8-t">机械臂的学习过程：四个步骤</title>
<desc id="e8-d">从上到下：NVIDIA 教程、编程和自己的想法、画画、通过摄像头观察人。最后一步被突出显示。</desc>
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
<g id="e8-stopien-1" class="ke-f"><circle cx="40" cy="48" r="8" fill="var(--i)"/><text class="ke-nr" x="72" y="34">第 1 步</text><text x="72" y="56">NVIDIA 教程</text></g>
<g id="e8-stopien-2" class="ke-f" style="--ke-d:900ms"><circle cx="40" cy="118" r="8" fill="var(--i)"/><text class="ke-nr" x="72" y="104">第 2 步</text><text x="72" y="126">编程和自己的想法</text></g>
<g id="e8-stopien-3" class="ke-f" style="--ke-d:1700ms"><circle cx="40" cy="188" r="8" fill="var(--i)"/><text class="ke-nr" x="72" y="174">第 3 步</text><text x="72" y="196">画画</text></g>
<g id="e8-stopien-4" class="ke-f" style="--ke-d:2500ms"><circle cx="40" cy="258" r="8" fill="var(--a)"/><text class="ke-nr" x="72" y="244">第 4 步</text><text class="ke-a" x="72" y="266">通过摄像头观察人</text></g>
</g>
<g id="e8-znacznik" class="ke-f" style="--ke-d:3200ms"><circle class="ke-znacznik" cx="40" cy="258" r="16"/></g>
</svg>
</figure>

就像大型语言模型的回答是流畅的，而不是“是”或“否”那样一跳一跳的，机械臂的动作也变得连续，像人一样。最震撼的时刻出现在后来。机械臂接到一个任务：做一个动作。它用自己的办法完成了，那方式是我没料到的。

下面是一个简化的小玩具：你在屏幕上给机械臂示范一个动作，它照着重复。这是第一步，也就是模仿。真正的机械臂后来做出了属于它自己的东西，那是这个玩具展示不了的。

{% include "components/gra-teleop.liquid" %}

我的假设就来自那个时刻。正如大型语言模型（简称 LLM）正在重新定义脑力劳动，具身智能（Embodied AI），也就是有身体的人工智能，将重新定义体力劳动。既然机器用自己的办法去执行，人就不再是执行者。人变成了布置任务、教导和评判的那一方。于是，人的工作从亲手执行转向教导。

<figure class="cytat-gosc" data-wstawka style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<img src="/assets/stills/portret-jensen-huang.jpg" alt="Jensen Huang" width="108" height="140" loading="lazy" style="width:108px;height:140px;object-fit:cover;border-radius:5px;flex:none">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">“通用机器人的ChatGPT时刻即将到来。”</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">NVIDIA首席执行官黄仁勋（CES展会，2025年1月，<a href="https://www.youtube.com/watch?v=k82RwXqZHY8&t=4598s">视频</a>）。摄影：Anders Eidesvik，CC BY-SA 4.0</div>
</div>
</figure>

<figure class="os">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 310" width="100%" style="display:block;max-width:480px;margin:0 auto;height:auto" role="img" aria-labelledby="e10-t e10-d" class="ke" id="e10">
<title id="e10-t">LLM 改变脑力劳动，具身智能改变体力劳动</title>
<desc id="e10-d">两个方框。LLM 指向脑力劳动。具身智能指向体力劳动，它有四种身体：机械臂、轮子、螺旋桨和腿。</desc>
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
<text x="100" y="98" text-anchor="middle">脑力劳动</text>
</g>
<g id="e10-embodied">
<rect class="ke-karta-a" x="210" y="12" width="180" height="104" rx="8"/>
<text class="ke-h ke-a" x="300" y="46" text-anchor="middle">具身智能</text>
<path class="ke-strz-a" d="M300 56 L300 74 M294 68 L300 75 L306 68"/>
<text class="ke-a" x="300" y="98" text-anchor="middle" font-weight="600">体力劳动</text>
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
<text x="65" y="246" text-anchor="middle">机械臂</text>
<text x="155" y="246" text-anchor="middle">轮子</text>
<text x="245" y="246" text-anchor="middle">螺旋桨</text>
<text x="335" y="246" text-anchor="middle">腿</text>
</g>
<text class="ke-m" x="200" y="285" text-anchor="middle">同一种思维的四种身体</text>
</svg>
</figure>

一只打印出来的机械臂在这里什么也证明不了，所以我用别人的实际部署来检验这个假设。我看这件事的立场并不中立，这一点我直说：Veles Systems 做的正是面向机器的动作数据。读者完全有理由带着这一点去看我的每一句话。

## 数字说了什么，没说什么

下面的卡片和数字只有一个任务：说明机器已经在接手执行。至于教机器的那些人，数据说得很少，而这个空白正是我在本文里追问的。

最直接的证据在仓库里。美国人形机器人制造商 Agility Robotics 的机器人 Digit，把料箱从移动机器人上搬到传送带上。它在美国佐治亚州的一座 GXO 仓库里工作。GXO 为其他公司运营仓库和配送中心。到 2025 年 11 月，Digit 在那里搬运了超过 10 万个料箱。也就是说，机器接手了一项具体的操作。这是一项很窄的任务，而且[公司公告](https://www.agilityrobotics.com/content/digit-moves-over-100k-totes)没有说那里有多少台 Digit 在工作。2026 年 10 月，两家公司宣布将在另外两个州部署。

对我的论点来说，另一件事更重要。Agility 写道，Digit 学习新操作时，先从人远程操控它的示范中学。之后才是训练和仿真。教 Digit 的仍然是人。

<figure class="still-ill" data-wstawka>
<iframe src="https://www.youtube-nocookie.com/embed/w-CGSQAO5-Q?start=90&end=107&hl=en" title="丰田研究院：教机器人学会新行为" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>
<figcaption>丰田研究院（2023年9月）：“首先由一位老师通过远程操控，向机器人演示几项技能。（……）我们常常下午教机器人，让它学一整夜，第二天早上过来，新的行为就已经能用了。”</figcaption>
</figure>

更大的图景取决于机器长着什么样的身体。车辆、无人机和仓储机器人已经大规模运行，无人驾驶卡车才刚起步。人形机器人，也就是长着人的轮廓的机器人，目前还只是范围很窄的部署。国际机器人联合会（IFR）在[2026 年的报告](https://ifr.org/img/worldrobotics/Executive_Summary_WR_2026_-_Industrial_Robots.pdf)中写道，其中大多数仍是原型或试点。下面卡片上的数字来自各公司自己的公告，我没有找到独立的证实。

<figure class="cytat-gosc" data-wstawka style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<img src="/assets/stills/portret-rodney-brooks.jpg" alt="Rodney Brooks" width="108" height="140" loading="lazy" style="width:108px;height:140px;object-fit:cover;border-radius:5px;flex:none">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">“在我看来，相信这会在几十年内发生，纯属幻想。”</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">机器人学家、iRobot联合创始人Rodney Brooks，谈让人形机器人取代人类体力劳动的设想（<a href="https://rodneybrooks.com/why-todays-humanoids-wont-learn-dexterity/">个人博客</a>，2025年9月）。摄影：Christopher Michel，CC BY-SA 4.0</div>
</div>
</figure>

<figure class="karty" id="e11">
<span class="k-pyt">规模化运营</span>
<div class="karty-wiersz" style="margin-top:10px">
<div class="karta" data-dojrzalosc="1"><span class="k-pyt">Waymo · 汽车</span><span class="k-dana">50 万</span><span class="k-opis">在美国 15 个以上城市，每周付费出行超过这个数。</span><span class="k-zrodlo"><a href="https://waymo.com/waymo-in-japan/">Waymo，截至 2026 年 12 月</a></span></div>
<div class="karta" data-dojrzalosc="2"><span class="k-pyt">Zipline · 无人机</span><span class="k-dana">250 万</span><span class="k-opis">累计商业配送超过这个数，其中最近一年完成 100 万次。</span><span class="k-zrodlo"><a href="https://www.zipline.com/newsroom/zipline-accelerates-u-s-growth-with-13x-marketplace-expansion-new-leadership-hires-and-launches-in-austin-and-cleveland">Zipline，2026 年 7 月 14 日</a></span></div>
<div class="karta" data-dojrzalosc="3"><span class="k-pyt">Amazon · 仓库</span><span class="k-dana">100 万</span><span class="k-opis">在超过 300 个设施组成的网络中投入了第 100 万台机器人。</span><span class="k-zrodlo"><a href="https://www.aboutamazon.com/news/operations/amazon-million-robots-ai-foundation-model">Amazon，2025 年 6 月 30 日</a></span></div>
</div>
<span class="k-pyt" style="margin-top:22px">早期规模与试点</span>
<div class="karty-wiersz" style="margin-top:10px">
<div class="karta" data-dojrzalosc="4"><span class="k-pyt">Aurora · 卡车</span><span class="k-dana">50 万</span><span class="k-opis">截至 2026 年 9 月，无人驾驶里程超过这个英里数。已造好 20 多辆卡车，正在编入车队。公司把达到 200 辆的目标从 2026 年底推迟到 2027 年 2 月底。</span><span class="k-zrodlo"><a href="https://ir.aurora.tech/sec-filings/all-sec-filings/content/0001828108-26-000092/aurora26q3shareholderlet.htm">Aurora，2026 年 10 月 28 日</a></span></div>
<div class="karta" data-dojrzalosc="5"><span class="k-pyt">Digit · 人形机器人</span><span class="k-dana">10 万</span><span class="k-opis">Digit 在 GXO 仓库搬运的料箱超过这个数。这是一项很窄的任务；公司没有公布机器人数量。</span><span class="k-zrodlo"><a href="https://www.agilityrobotics.com/content/digit-moves-over-100k-totes">Agility，2025 年 11 月 20 日</a></span></div>
<div class="karta" data-dojrzalosc="6"><span class="k-pyt">人形机器人 · 行业评价</span><span class="k-dana tekst">原型与试点</span><span class="k-opis">国际机器人联合会这样描述目前大多数人形机器人。</span><span class="k-zrodlo"><a href="https://ifr.org/img/worldrobotics/Executive_Summary_WR_2026_-_Industrial_Robots.pdf">IFR，World Robotics 2026</a></span></div>
</div>
<figcaption>数字来自各公司公告，未经独立证实。对人形机器人的评价来自 IFR。</figcaption>
</figure>

关于工作的各种预测，比新闻标题给人的印象要谨慎，而且衡量的是不同的东西。[世界经济论坛](https://www.weforum.org/press/2025/01/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces/)在 2024 年 5 月到 9 月间询问了一千多家大公司。根据这些回答和国际劳工组织的数据，论坛估计到 2030 年将新增 1.7 亿个工作岗位，同时有 9200 万个消失。两相抵消：净增 7800 万。

报告在[就业前景一章](https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/2-jobs-outlook/)中指出，机器人和自主系统是净减少岗位最多的趋势：在各种职业中减少约 500 万个。这是针对整个经济的估计，不是机器人行业的岗位数。

<figure class="karty" id="e12">
<div class="karty-wiersz">
<div class="karta" id="e12-nowe"><span class="k-pyt">到 2030 年新增岗位</span><span class="k-dana">1.7 亿</span>
<span class="pasek" style="display:block" role="img" aria-label="1.7 亿中的 1.7 亿"><span style="width:100%"></span></span>
<span class="pasek-skala"><span>0</span><span>1.7 亿</span></span></div>
<div class="karta" id="e12-zlikwidowane"><span class="k-pyt">消失的岗位</span><span class="k-dana">9200 万</span>
<span class="pasek" style="display:block" role="img" aria-label="1.7 亿中的 9200 万"><span style="width:54.1%;background:var(--muted)"></span></span>
<span class="pasek-skala"><span>0</span><span>1.7 亿</span></span></div>
<div class="karta" id="e12-netto"><span class="k-pyt">净增</span><span class="k-dana">+7800 万</span>
<span class="pasek" style="display:block" role="img" aria-label="1.7 亿中的 7800 万"><span style="width:45.9%;background:var(--ink)"></span></span>
<span class="pasek-skala"><span>0</span><span>1.7 亿</span></span></div>
</div>
<figcaption>世界经济论坛对整个经济到 2030 年的估计，依据对一千多家大公司的调查（2024 年 5 月至 9 月）。 <a href="https://www.weforum.org/press/2025/01/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces/">World Economic Forum，2025 年 1 月</a></figcaption>
</figure>
<figure class="karty jedna" id="e12-robotyka">
<div class="karty-wiersz">
<div class="karta"><span class="k-dana">500 万</span><span class="k-opis">到 2030 年，机器人和自主系统将使各种职业净减少大约这么多岗位。这是报告所列趋势中减少最多的一项。 <a href="https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/2-jobs-outlook/">World Economic Forum，“Jobs outlook”</a></span>
<span class="pasek" style="display:block" role="img" aria-label="1.7 亿中的约 500 万"><span style="width:2.9%"></span></span>
<span class="pasek-skala"><span>0</span><span>1.7 亿（同一比例尺）</span></span>
<span class="k-wniosek">针对整个经济的估计，不是机器人行业的岗位数</span></div>
</div>
</figure>

另外两项分析衡量的是别的东西：[麦肯锡](https://www.mckinsey.com/mgi/our-research/agents-robots-and-us-skill-partnerships-in-the-age-of-ai)和[波兰经济研究所](https://pie.net.pl/polski-przemysl-potrzebuje-wiecej-robotow/)。

<figure class="karty dwie" id="e13">
<div class="karty-wiersz">
<div class="karta" id="e13-mckinsey"><span class="k-pyt">麦肯锡全球研究院 · 衡量技术潜力</span><span class="k-dana">57%</span><span class="k-opis">的美国工作时间，理论上可以用现有技术自动化。其中机器人占 13%，软件智能体占 44%。这是潜力，不是对失业的预测。</span><span class="k-zrodlo"><a href="https://www.mckinsey.com/mgi/our-research/agents-robots-and-us-skill-partnerships-in-the-age-of-ai">McKinsey，2025 年 11 月</a></span></div>
<div class="karta" id="e13-pie"><span class="k-pyt">波兰经济研究所 · 对管理人员的 20 次访谈</span><span class="k-dana tekst">机器人填补空缺</span><span class="k-opis">受访者没有提到裁员。他们讲的是新岗位：机器人操作员、运行监督员、程序员。这些岗位常常由原有员工经过培训后担任。</span><span class="k-zrodlo"><a href="https://pie.net.pl/polski-przemysl-potrzebuje-wiecej-robotow/">PIE，2024 年 7 月</a></span></div>
</div>
<figcaption>两个数字，衡量的是不同的东西。</figcaption>
</figure>

监督还不等于教机器。波兰经济研究所的分析依据的是和企业管理人员的谈话，世界经济论坛的估计针对的是整个经济，所以两者可能都成立。对我的论点来说，结论是：这三项研究没有一项衡量我追问的事，也就是有多少人会去教机器，以及他们怎样学会这件事。

机器已经在搬料箱了。谁能教会它下一项任务？这个人又从哪里获得所需的经验？从这些数字里引出三个问题：规模、速度和入门台阶。今天没有一个有答案。关于第一个，我只有一个没有来源支持的猜测：一名操作员可以看管许多台机器，所以岗位可能不多。关于第二个，我依据的是 [Allianz Research](https://www.allianz.com/content/dam/onemarketing/azcom/Allianz_com/economic-research/publications/specials/en/2025/june/2025-06-11-Robotics-AZ.pdf) 的一份报告。

<figure class="karty" id="e14">
<div class="karty-wiersz">
<div class="karta" id="e14-skala"><span class="k-pyt">规模</span><span class="k-dana tekst">会有多少工作岗位？</span><span class="k-opis">一名操作员可以监督许多台机器。岗位增减的总账，今天谁也没有。</span></div>
<div class="karta" id="e14-tempo"><span class="k-pyt">速度</span><span class="k-dana tekst">我们来得及再培训吗？</span><span class="k-opis">员工 10 人以上、为员工提供培训的企业所占比例：2015 年（灰条）和 2020 年（蓝条，疫情期间）。</span>
<span class="k-zrodlo">欧盟： 71% → 67%</span>
<span class="pasek" style="display:block" role="img" aria-label="欧盟：2015 年 71%，2020 年 67%"><span style="width:71%;background:var(--muted)"></span></span>
<span class="pasek" style="display:block;margin-top:4px"><span style="width:67%"></span></span>
<span class="k-zrodlo">波兰： 45% → 41%</span>
<span class="pasek" style="display:block" role="img" aria-label="波兰：2015 年 45%，2020 年 41%"><span style="width:45%;background:var(--muted)"></span></span>
<span class="pasek" style="display:block;margin-top:4px"><span style="width:41%"></span></span>
<span class="k-opis" style="margin-top:14px">据 Allianz，76% 的欧盟企业认为技能短缺是投资的障碍。报告没有注明调查年份。</span>
<span class="k-zrodlo"><a href="https://www.allianz.com/content/dam/onemarketing/azcom/Allianz_com/economic-research/publications/specials/en/2025/june/2025-06-11-Robotics-AZ.pdf">Eurostat 数据，转引自 Allianz Research，2025 年 6 月</a></span></div>
<div class="karta" id="e14-szczebel"><span class="k-pyt">入门台阶</span><span class="k-dana tekst">怎样入行？</span><span class="k-opis">当 AI 做掉最初级的分析，新手就失去了积累经验的路。年轻的仓库工人面临同样的威胁。</span></div>
</div>
<figcaption>数字还回答不了的三个问题。</figcaption>
</figure>

## 谁能留下来

现在是我自己下的一个预测：能留下来的，是那些放下了“工作要亲自完成”这份执念的人。他们转而把工作交给智能体，间接地、通过智能体来塑造自己创作的材料，在数字世界里是这样，在现实世界里也是这样，也就是通过具身智能。我们放弃的不是手艺，只是凡事亲手去做的执念。手艺仍然需要，用来判断该教什么，以及机器做得好不好。

<figure class="os">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 360" width="100%" style="display:block;max-width:480px;margin:0 auto;height:auto" role="img" aria-labelledby="e15-t e15-d" class="ke" id="e15" data-awake="">
<title id="e15-t">人、智能体和世界：数字路径与物理路径</title>
<desc id="e15-d">人在上方，世界在下方。智能体在两者之间。从智能体到世界有两条路径：数字的和物理的。虚线表示过去的路：通过工具直接作用。</desc>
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
<text class="ke-m ke-f" x="352" y="92" text-anchor="end">直接地，</text>
<text class="ke-m ke-f" x="352" y="109" text-anchor="end">通过工具</text>
<g id="e15-czlowiek"><rect class="ke-w" x="140" y="18" width="120" height="42" rx="21"/><text x="200" y="45" text-anchor="middle">人</text></g>
<path id="e15-polecenie" class="ke-droga ke-d" style="--ke-d:900ms" pathLength="1" d="M200 60 L200 134" marker-end="url(#e15-gi)"/>
<g id="e15-agent" class="ke-f" style="--ke-d:1700ms"><rect class="ke-w-a" x="140" y="140" width="120" height="42" rx="21"/><text class="ke-a" x="200" y="167" text-anchor="middle">智能体</text></g>
<path id="e15-tor-cyfrowy" class="ke-droga ke-d" style="--ke-d:2300ms" pathLength="1" d="M172 182 C 150 226 140 262 140 296" marker-end="url(#e15-gi)"/>
<path id="e15-tor-fizyczny" class="ke-droga-a ke-d" style="--ke-d:2800ms" pathLength="1" d="M228 182 C 250 226 260 262 260 296" marker-end="url(#e15-ga)"/>
<text class="ke-f" style="--ke-d:2700ms" x="126" y="240" text-anchor="end">数字路径</text>
<text class="ke-a ke-f" style="--ke-d:3200ms" x="274" y="240">物理路径</text>
<g id="e15-swiat"><rect class="ke-w" x="90" y="302" width="220" height="42" rx="8"/><text x="200" y="329" text-anchor="middle">世界</text></g>
</svg>
</figure>

这是一个赌注，不是结论，它也没有解决那三个问题中的任何一个。第三个问题又回到那台在仓库里搬料箱的机器：谁能教会它下一项任务。

这场变化也会触及今天既不做设计也不写程序的人。仓库工人、司机和流水线工人都得决定：是继续亲手做，还是学着指挥机器。所以，回答这三个问题的应该是决定学校、培训和用工规则的人，而不是某一个博客的作者。

## 一个没有电影的世界

光有想象力和勇气还不够。要教机器的人，必须对手艺懂到能评判机器的成果、还能把手艺传给接班人的程度。否则，想象力就没有办法检验机器是不是做对了。

回到开头。我必须想象一个没有现在这种影视制作的世界，才知道自己到底该为什么做准备。机器人也会如此：能想象出它们在一个尚不存在的世界里该做什么的人，才会去教它们。所以，想象力和勇气，正是机器的老师需要的能力。

<figure class="cytat-gosc" data-wstawka style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">“设计师是一个非常美好的职业。从头发明一切，活在未来。”</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">设计师雅努什·卡涅夫斯基（<a href="https://www.designalive.pl/5-lat-temu-w-wieku-41-lat-odszedl-janusz-kaniewski-wspominamy-naszego-przyjaciela/">《Design Alive》专访</a>，2013年，译自波兰语）</div>
</div>
</figure>

<figure class="hero-ill">
<span class="only-light">{% img "src/assets/ill/light/ill-kto-uczy-roboty-2-1400.jpg", "空荡的厂房，三台罩着防尘布的摄影机，一只正在等待的橙色机械臂——铅笔与水彩" %}</span>
<span class="only-dark">{% img "src/assets/ill/dark/dill-kto-uczy-roboty-2-1400.jpg", "空荡的厂房，三台罩着防尘布的摄影机，一只正在等待的橙色机械臂——深色纸上的粉笔画" %}</span>
</figure>

我不知道这会带来多少工作岗位。我知道的是，谁能从这场变化中受益，将取决于我们开始教什么。需要勇气，才能把执行交给机器，并为我们教给它的东西负责，同时不丢掉让我们能够评判它工作的那门手艺。

<aside class="wyimek">让我们去培养想象力和勇气。<span class="wyimek-autor">——Artur Paprocki</span></aside>
