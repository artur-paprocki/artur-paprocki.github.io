---
title: "Too Big to Fail 2.0"
description: "America's AI market stands on two companies. My forecast: if one of them falls, we could get a recession and a government rescue, and then a turn toward open, local AI."
date: 2026-12-10
work: za-duzy-by-upasc-2-0
heroLight: ill-za-duzy-by-upasc-2-0-1400
heroDark: dill-za-duzy-by-upasc-2-0-1400
heroAlt: "A tall tower of servers stands on two thin legs above a small town, and one of the legs is cracking"
readingTime: 6
theses:
  - "I think the odds that one of these companies fails are high, and the recession that followed would come straight from the way the market is built, from the fact that so much depends on so few."
  - "In my view, the United States may pay to keep one of these companies alive, and in the extreme case nationalize it."
  - "My forecast is that after the shock, open systems and AI that runs locally will become the goal, because that is the AI that won't depend on a single bill someone will eventually have to pay."
---

In Stanisław Lem's "[Golem XIV](https://en.wikipedia.org/wiki/Golem_XIV)," the Pentagon turns computers into instruments of war and keeps ordering new machines to help wage it. One of them, the Golem of the title, outgrows its creators so far that it stops caring about the purposes it was built for. So the disappointed military hands it over to a university, where instead of planning campaigns it gives lectures. I remembered the book while watching an interview with Steve Eisman, because everything now happening around the biggest artificial intelligence companies falls into a similar story for me: the machine is too expensive and too important for anyone to let it disappear, and at the same time nobody is sure whom it really serves.

<figure class="hero-ill">
<span class="only-light">{% img "src/assets/ill/light/ill-za-duzy-by-upasc-2-0-1-1400.jpg", "Golem, a huge machine of vacuum tubes and cables, lectures in a university hall while two officers walk out — pencil and watercolor" %}</span>
<span class="only-dark">{% img "src/assets/ill/dark/dill-za-duzy-by-upasc-2-0-1-1400.jpg", "Golem, a huge machine of vacuum tubes and cables, lectures in a university hall while two officers walk out — chalk on dark paper" %}</span>
</figure>

## A Bill That Doesn't Add Up

I'll start with the money, because everything else starts there. Eisman points out that only a year ago people paid a flat subscription for AI, and only later did they have to start paying for tokens, the pieces of text a model breaks every request into; one token is roughly three quarters of a word. When CEOs told their engineers to use AI day and night without looking at the cost, Uber burned through its entire AI budget in about three months, and one company spent 500 million dollars before it noticed. By summer the fad was over.

The head of OpenAI himself has admitted that the math doesn't work, writing about the 200-dollar-a-month subscription.

<figure class="cytat-gosc" style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<img src="/assets/stills/portret-sam-altman.jpg" alt="Sam Altman" width="108" height="140" loading="lazy" style="width:108px;height:140px;object-fit:cover;border-radius:5px;flex:none">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">"we are currently losing money on openai pro subscriptions! people use it much more than we expected."</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">Sam Altman, CEO of OpenAI, post on X, January 2025</div>
<div style="margin-top:4px;font-size:11px;color:var(--muted);opacity:.75">Photo: TechCrunch, CC BY 2.0, Wikimedia Commons (cropped)</div>
</div>
</figure>

Now for my own arithmetic, which shouldn't be confused with Eisman's numbers. One writer [measured](https://buttondown.com/botfarm/archive/what-a-claude-max-weekly-limit-is-actually-worth/), using 80 programming tasks, that the weekly limit on a 200-dollar subscription is worth about 1,100 dollars at API list prices. Converted to a month, that comes to about 4,770 dollars, or roughly 24 times what the customer pays. It's an estimate from a single measurement and I treat it as one, but the direction is clear: someone is subsidizing every heavy user, and that can't go on forever. [Anthropic has already introduced weekly limits](https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/), which the company says will affect fewer than 5% of subscribers.

At the end of 2025, Dario Amodei, the CEO of Anthropic, talked about spending on data centers and about those who are taking too much risk. He didn't name anyone.

<figure class="still-ill">
<iframe src="https://www.youtube-nocookie.com/embed/FEj7wAjwQIk?start=436&end=453&hl=en" title="Dario Amodei on risk in data center spending" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>
<figcaption>Dario Amodei, CEO of Anthropic (The New York Times, December 2025): "I think there are some players who are YOLOing, who pull the risk dial too far, and I'm very concerned."</figcaption>
</figure>

## A Market on Two Legs

Nvidia, the largest company in the world, doubled its revenue in the latest quarter, but more than a third of that revenue (36%) comes from just three direct customers, as the company itself shows in its [quarterly report](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000101/nvda-20261025.htm). What follows are Eisman's numbers, with the caveat that they are his estimates. Microsoft, Amazon and Google get 70% of their AI revenue from Anthropic and OpenAI, which amounts to about 25–30% of their cloud revenue. Half of Oracle's 600-billion-dollar backlog is OpenAI. Anthropic has made 895 billion dollars in commitments to its suppliers. Eisman puts it briefly.

<figure class="cytat-gosc" style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<img src="/assets/stills/steve-eisman-portret.jpg" alt="Steve Eisman" width="108" height="140" loading="lazy" style="width:108px;height:140px;object-fit:cover;border-radius:5px;flex:none">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">"If either one of these two were to die, the entire chain would stop. We'd go into recession immediately."</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">Steve Eisman, investor, on The Diary Of A CEO podcast</div>
</div>
</figure>

Information technology now makes up 40% of the S&P 500, and no sector has ever been this big: the previous record was about 25%. Add Google, Amazon and Meta and you get about 50%; add energy, the investment banks and industrials, and Eisman estimates that 65% of the market depends on this bet. What's left outside it is healthcare and consumer staples, or, as he put it, "drugs and toilet paper." Then there's GDP: according to [economists at ING](https://think.ing.com/opinions/how-much-is-ai-contributing-to-us-economic-growth/), AI-related tech investment, net of imports, accounts for about a third of this year's growth of roughly 2%.

Asked by the BBC whether this is a bubble, Sundar Pichai, the CEO of Google, answered that there is both rationality in it and elements of irrationality.

<figure class="still-ill">
<iframe src="https://www.youtube-nocookie.com/embed/f23hv1zXN8I?start=141&end=153&hl=en" title="Sundar Pichai on the BBC about the AI bubble" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>
<figcaption>Sundar Pichai, CEO of Google (BBC News, November 2025): "No company is going to be immune, including us."</figcaption>
</figure>

## What Eisman Says, and What He Doesn't

It's worth separating the facts from the scenario here. Eisman's scenario is conditional, and he stresses that himself: if Anthropic and OpenAI went bankrupt tomorrow, the United States would be in a recession the next day, but that's "a big if," and he isn't making that prediction. He also says that if one of the companies fails, everybody will stop ordering chips, and a slow climb out of recession will follow. Before the midterms he considered this the more likely scenario; after them he was no longer sure. On top of that, he is certain this won't be 2008: the banks are well regulated, so there will be a recession, not a financial crisis, and the country will come out of it.

When the host asked whether the government wouldn't step in with a rescue then, Eisman answered without hesitation.

<figure class="cytat-gosc" style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<img src="/assets/stills/steve-eisman-portret.jpg" alt="Steve Eisman" width="108" height="140" loading="lazy" style="width:108px;height:140px;object-fit:cover;border-radius:5px;flex:none">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">"Please God, not again. I don't think that's going to happen. I could be wrong."</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">Steve Eisman, investor, on The Diary Of A CEO podcast</div>
</div>
</figure>

A government backstop came up inside OpenAI too. In November 2025 the company's chief financial officer, Sarah Friar, explained that such a guarantee for investment in chips would lower the cost of financing. That same day she walked it back and wrote that OpenAI was not seeking any backstop.

<figure class="still-ill">
<iframe src="https://www.youtube-nocookie.com/embed/8guZhBw4Z3g?start=410&end=446&hl=en" title="Sarah Friar on a government financing guarantee" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>
<figcaption>Sarah Friar, CFO of OpenAI (WSJ, November 2025): "The backstop, the guarantee that allows the financing to happen. That can really drop the cost of the financing." She walked those words back the same day.</figcaption>
</figure>

The next day came a reply from David Sacks, then the White House adviser on AI.

<figure class="cytat-gosc" style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<img src="/assets/stills/portret-david-sacks.jpg" alt="David Sacks" width="108" height="140" loading="lazy" style="width:108px;height:140px;object-fit:cover;border-radius:5px;flex:none">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">"There will be no federal bailout for AI. The U.S. has at least 5 major frontier model companies. If one fails, others will take its place."</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">David Sacks, then White House AI adviser, post on X, November 2025</div>
<div style="margin-top:4px;font-size:11px;color:var(--muted);opacity:.75">Photo: Office of Speaker Mike Johnson, public domain (cropped)</div>
</div>
</figure>

Senator Adam Schiff, from the other side of the political aisle, said something similar in October 2026.

<figure class="cytat-gosc" style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<img src="/assets/stills/portret-adam-schiff.jpg" alt="Adam Schiff" width="108" height="140" loading="lazy" style="width:108px;height:140px;object-fit:cover;border-radius:5px;flex:none">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">"The risk that we're asked to bail out entities again because they're too big to fail — there's not going to be much appetite for that."</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">Adam Schiff, Democratic senator, to Punchbowl News, October 2026</div>
<div style="margin-top:4px;font-size:11px;color:var(--muted);opacity:.75">Photo: U.S. Senate Photographic Studio, public domain (cropped)</div>
</div>
</figure>

This is where Eisman and I part ways.

## My Forecast

What I'm about to write doesn't come from Eisman, and he shouldn't be suspected of it. I think the odds that one of these companies fails are high, and the recession that followed would come straight from the way the market is built, from the fact that so much depends on so few. Given the scale of the commitments and dependencies I described above, I don't believe the government will calmly stand by and watch. In my view, the United States may pay to keep one of these companies alive, and in the extreme case nationalize it. Hence "Too Big to Fail 2.0": it's the slogan of the last crisis, which Eisman believes won't come back, and I believe will.

What comes next? Eisman himself offers a clue, though he draws a different conclusion from it. Chinese open-weight models cost about a tenth as much, and customers, as Eisman notes, have no loyalty at all.

<figure class="cytat-gosc" style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<img src="/assets/stills/steve-eisman-portret.jpg" alt="Steve Eisman" width="108" height="140" loading="lazy" style="width:108px;height:140px;object-fit:cover;border-radius:5px;flex:none">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">"You don't need to take a Mercedes-Benz to the grocery store. You could take a bike."</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">Steve Eisman, investor, on The Diary Of A CEO podcast</div>
</div>
</figure>

Eisman also remembers the dot-com bubble: most of the companies went under, and it was only the second generation, with Google in the lead, that made use of the infrastructure built back then.

My forecast is that after the shock, open systems and AI that runs locally will become the goal, because that is the AI that won't depend on a single bill someone will eventually have to pay.

Clément Delangue, the CEO of Hugging Face, a platform for open models, spoke about this choice in September 2026, on the day Nvidia announced it wanted to buy his company.

<figure class="still-ill">
<iframe src="https://www.youtube-nocookie.com/embed/ZHXzNEFvO3A?start=117&end=145&hl=en" title="Clément Delangue on open-source AI" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>
<figcaption>Clément Delangue, CEO of Hugging Face (CNBC, September 2026): "There's a path where open source AI is available to everyone and everyone can actually become an owner, a builder of AI, and not just renting it."</figcaption>
</figure>

## Lectures for a Select Audience

Lem returned to this idea in another novel.

<figure class="cytat-gosc" style="display:flex;gap:22px;align-items:center;margin:40px 0 44px;padding:22px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)">
<img src="/assets/stills/portret-stanislaw-lem.jpg" alt="Stanisław Lem" width="108" height="140" loading="lazy" style="width:108px;height:140px;object-fit:cover;border-radius:5px;flex:none">
<div>
<div style="font-size:1.3em;line-height:1.4;font-style:italic">"Whoever sows evolution reaps reason. And reason does not want to serve anyone."</div>
<div style="margin-top:12px;font-size:14px;color:var(--muted)">Stanisław Lem, Peace on Earth, 1987 (my translation)</div>
<div style="margin-top:4px;font-size:11px;color:var(--muted);opacity:.75">Photo: Wojciech Zemek, GFDL, Wikimedia Commons (cropped)</div>
</div>
</figure>

So I come back to Golem. The military ordered a machine that was supposed to serve its goals, and what it got was something that quietly moved beyond them and ended up at a university. I'm not saying that someone will one day open a lecture hall for Anthropic or OpenAI. I'm saying that once the government pays to keep a machine like that alive, it will stop being a product and become something that has to be watched, because no one can switch it off. For me, something simple follows from this: it isn't worth building your own work on a single bill that someone else is footing, one that may need a bailout. Building on tools you can run yourself seems wiser to me today than counting on someone always making up the difference.
