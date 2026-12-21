---
layout: ../../layouts/PostLayout.astro
title: "Chief Intent Officer"
subtitle: "Models now finish tasks that take an expert a work week, about half the time. The chain from client to developer collapses into one person and an orchestrator."
tags: ["AI", "Agents", "Engineering", "Product"]
date: 2026-12-21
category: ai
seo:
  title: "Chief Intent Officer: From Sprint Planning to Agent Orchestrators"
  description: "AI models got good at long, persistent tasks. That turns a swarm of agents into a team, and turns the client, analyst, CTO, sprint, developer loop into a Chief Intent Officer and an agent orchestrator."
  noindex: false
---

For most of software history, the hard part was getting the code written. Whole job titles exist to ration developer hours. In 2026 that stopped being the bottleneck. Models stopped being good only at answers and became good at staying on a task: plan, write, run the tests, read the error, try again, for hours. Once one agent can hold a task that long, you can run twenty of them, and something has to coordinate them. That something is an orchestrator. The person who tells the orchestrator what to build is the new role. I call it the Chief Intent Officer.

# 🤔 Problem

This is the loop most of us shipped software in. Call it the legacy loop:

```mermaid
%%{init: {'theme':'base', 'themeVariables': { 'primaryColor':'#e8e2d6', 'primaryTextColor':'#161614', 'primaryBorderColor':'#284a4a', 'lineColor':'#67665f', 'secondaryColor':'#f1ebde', 'tertiaryColor':'#e6dcc6', 'background':'#f1ebde', 'mainBkg':'#e8e2d6', 'secondBkg':'#e6dcc6', 'border1':'#284a4a', 'border2':'#67665f', 'arrowheadColor':'#284a4a', 'fontFamily':'Inter, system-ui, sans-serif' }}}%%
flowchart LR
    C([Client]) -->|business language| TA[Technical analyst]
    TA -->|requirements| CTO[CTO]
    CTO -->|architecture, priorities| SP[Sprint planning]
    SP -->|tickets| DEV[Developers]
    DEV -.->|demo, 2-4 weeks later| C
```

The client says what they want in business language. The analyst turns it into requirements. The CTO turns requirements into architecture and priorities. Sprint planning slices that into tickets. Developers turn tickets into code. Two to four weeks later there is a demo, and the client says "that is not what I meant".

Every hop is a translation, and every translation loses something. By the time a ticket reaches a developer, the "why" is three people away.

Look at it from a distance and the legacy loop is a compiler pipeline made of people. Each stage lowers the input one level, from business intent to requirements to architecture to tickets to code. It was shaped by one constraint: developer hours were scarce and expensive. Everything upstream existed to make sure those hours went to the right thing. A ticket is a unit of human attention, sized so one person can hold it in their head for a few days.

When the constraint goes away, the pipeline built around it stops making sense.

# 📈 What changed

## More outcome per hour

The economy has always been about one thing: more outcome per hour of human work. Transport is the easiest place to see it. Here is roughly how far one hour gets you:

```mermaid
%%{init: {'theme':'base', 'themeVariables': { 'primaryColor':'#e8e2d6', 'primaryTextColor':'#161614', 'primaryBorderColor':'#284a4a', 'lineColor':'#67665f', 'secondaryColor':'#f1ebde', 'tertiaryColor':'#e6dcc6', 'background':'#f1ebde', 'mainBkg':'#e8e2d6', 'secondBkg':'#e6dcc6', 'border1':'#284a4a', 'border2':'#67665f', 'arrowheadColor':'#284a4a', 'fontFamily':'Inter, system-ui, sans-serif' }}}%%
flowchart LR
    F(["Feet: 5 km"]) --> H["Horse: 15 km"] --> B["Bicycle: 20 km"] --> C["Car: 100 km"] --> P["Plane: 900 km"] --> S["Spaceship: 28,000 km"]

    classDef good fill:#284a4a,stroke:#284a4a,color:#f1ebde
    class S good
```

Same hour, same person, more than 5,000 times the distance. Nobody walks faster. The vehicle changes.

Software is on the same curve. One hour of a developer used to buy about one hour of code. Three charts from a recent talk show how fast that ratio is moving.

## Programs keep getting shorter

Every leap in programming made the same program shorter. Here is a calculator for `+ - * /` written three ways.

Assembly, 8086:

```asm
        MOV  AX, A
        CMP  OP, '+'
        JE   PLUS
        CMP  OP, '-'
        JE   MINUS
        CMP  OP, '*'
        JE   TIMES
        CWD
        IDIV B
        RET
PLUS:   ADD  AX, B
        RET
MINUS:  SUB  AX, B
        RET
TIMES:  IMUL B
        RET
```

C, about half as long:

```c
int calc(int a, char op, int b) {
    switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        default:  return a / b;
    }
}
```

Prompt, 5 to 10 times shorter again:

```text
Write a calculator for + - * /
```

Each leap removed a translator. The assembler replaced the person who turned mnemonics into hex. The compiler replaced the person who turned logic into registers. The model replaced the person who turns a one-line wish into a `switch`. What is left after each leap is closer to intent.

```mermaid
%%{init: {'theme':'base', 'themeVariables': { 'primaryColor':'#e8e2d6', 'primaryTextColor':'#161614', 'primaryBorderColor':'#284a4a', 'lineColor':'#67665f', 'secondaryColor':'#f1ebde', 'tertiaryColor':'#e6dcc6', 'background':'#f1ebde', 'mainBkg':'#e8e2d6', 'secondBkg':'#e6dcc6', 'border1':'#284a4a', 'border2':'#67665f', 'arrowheadColor':'#284a4a', 'fontFamily':'Inter, system-ui, sans-serif' }}}%%
flowchart LR
    I([Intent]) -->|orchestrator, 2026| P[Prompt]
    P -->|LLM, 2020s| HL[C, Python]
    HL -->|compiler, 1957| ASM[Assembly]
    ASM -->|assembler, 1940s| MC[Machine code]

    classDef good fill:#284a4a,stroke:#284a4a,color:#f1ebde
    class I good
```

The arrow on the left is new. The orchestrator takes over the job of the whole loop from the Problem section.

## Tasks keep getting longer

A one-line prompt is only useful if the model can carry it all the way. METR measures this as a time horizon: the length of task, in expert human time, that a model finishes half the time. The numbers below are from the talk's chart, which credits METR.

```mermaid
%%{init: {'theme':'base', 'themeVariables': { 'primaryColor':'#e8e2d6', 'primaryTextColor':'#161614', 'primaryBorderColor':'#284a4a', 'lineColor':'#67665f', 'secondaryColor':'#f1ebde', 'tertiaryColor':'#e6dcc6', 'background':'#f1ebde', 'mainBkg':'#e8e2d6', 'secondBkg':'#e6dcc6', 'border1':'#284a4a', 'border2':'#67665f', 'arrowheadColor':'#284a4a', 'fontFamily':'Inter, system-ui, sans-serif', 'xyChart': { 'plotColorPalette':'#284a4a', 'backgroundColor':'transparent' } }}}%%
xychart-beta horizontal
    title "Claude 50% time horizon, in hours of expert work"
    x-axis ["3 Opus", "3.5 Sonnet", "3.5 Sonnet (new)", "3.7 Sonnet", "Opus 4", "Opus 4.5", "Opus 4.6", "Opus 4.7", "Opus 4.8", "Fable 5", "Opus 5", "Fable 5.1", "Opus 5.5"]
    y-axis "Hours" 0 --> 40
    bar [0.07, 0.18, 0.35, 1, 1.7, 4.6, 6.4, 8.4, 12, 16, 20, 30, 39]
```

<details>
<summary>The numbers</summary>

| Model | Released | 50% time horizon |
|---|---|---|
| Claude 3 Opus | Mar 2024 | 4 min |
| Claude 3.5 Sonnet | Jun 2024 | 11 min |
| Claude 3.5 Sonnet (new) | Oct 2024 | 21 min |
| Claude 3.7 Sonnet | Feb 2025 | 1 hr |
| Claude Opus 4 | May 2025 | 1.7 hr |
| Claude Opus 4.5 | Nov 2025 | 4.6 hr |
| Claude Opus 4.6 | 2026 | 6.4 hr |
| Claude Opus 4.7 | 2026 | 8.4 hr, about a work day |
| Claude Opus 4.8 | 2026 | 12 hr |
| Claude Fable 5 | 2026 | 16 hr |
| Claude Opus 5 | 2026 | 20 hr |
| Claude Fable 5.1 | 2026 | 30 hr |
| Claude Opus 5.5 | 2026 | 39 hr, about a work week |

</details>

Four minutes to a work week in under three years. That is roughly 600x.

Read it as job sizes. A 4-minute horizon is autocomplete. A 1-hour horizon is a small bug fix. A work-day horizon is a ticket. A work-week horizon is a whole feature, the thing sprint planning used to cut into five tickets for three people.

Two caveats, because the table is easy to over-read. The horizon is how long the task takes an expert, not how long the agent runs. And "half the time" means half the time: the other half fails, which is the reason an orchestrator needs a verifier (more on that below). The later rows use a newer METR task set with longer tasks added, so early and late rows are not measured the same way. METR's public time-horizon page stops at Opus 4.6 and says its earlier suite cannot measure much past 16 hours, so treat the top of the table as rough. The tasks are mostly software, ML, and security work.

## Agents already write the commits

The share of public GitHub commits on default branches that carry Claude Code's co-author line went from under 1% in mid-2025 to 15.4% by the end of 2026. That count misses every commit where the trailer was stripped, mine included, so the real number is higher. Claude Code's revenue run rate went from $1 billion in November 2025 to over $2.5 billion by February 2026.

The program got shorter with every leap. Now the org chart is getting shorter too.

# 🛠️ Solution

When execution is cheap and persistent, the layers that rationed it lose their reason to exist. The legacy loop collapses into the intent loop:

```mermaid
%%{init: {'theme':'base', 'themeVariables': { 'primaryColor':'#e8e2d6', 'primaryTextColor':'#161614', 'primaryBorderColor':'#284a4a', 'lineColor':'#67665f', 'secondaryColor':'#f1ebde', 'tertiaryColor':'#e6dcc6', 'background':'#f1ebde', 'mainBkg':'#e8e2d6', 'secondBkg':'#e6dcc6', 'border1':'#284a4a', 'border2':'#67665f', 'arrowheadColor':'#284a4a', 'fontFamily':'Inter, system-ui, sans-serif' }}}%%
flowchart TB
    subgraph Legacy["Legacy loop: weeks"]
        direction LR
        C([Client]) -->|business language| TA[Technical analyst] -->|requirements| CTO[CTO] -->|architecture| SP[Sprint planning] -->|tickets| DEV[Developers]
        DEV -.->|demo after 2-4 weeks| C
    end

    subgraph Intent["Intent loop: hours"]
        direction LR
        CIO([Chief Intent Officer]) -->|intent| ORC[Agent orchestrator]
        ORC --> W1[Worker] & W2[Worker] & W3[Worker]
        W1 & W2 & W3 --> V[Verifier]
        V -.->|failed check, retry| ORC
        V -.->|working demo, same day| CIO
    end

    Legacy ~~~ Intent

    classDef good fill:#284a4a,stroke:#284a4a,color:#f1ebde
    class ORC,W1,W2,W3,V good
```

| | Legacy loop | Intent loop |
|---|---|---|
| Chain | client -> technical analyst -> CTO -> sprint planning -> developers | Chief Intent Officer -> agent orchestrator |
| Who translates intent | A person at every hop | The orchestrator |
| Where the "why" lives | Three people away from the code | In the intent file every worker reads |
| Unit of work | A ticket, sized for one person's attention | A task graph, sized for the outcome |
| Focus | Many devs on one project | One dev on many projects |
| Scarce resource | Developer hours | The Chief Intent Officer's attention |
| Feedback | Demo after 2-4 weeks | Working demo the same day |
| Cost of a wrong guess | A sprint | A re-run |
| Human job | Relay the request | Decisions, feedback, access |

The **Chief Intent Officer** owns the what and the why. What problem are we solving, for whom, what does done look like, what must not happen, and what we are not building. Yes, it is a pun on the other CIO. It can be the founder, the PM, a senior engineer, or the client. The title matters less than having one person who holds the intent and can say no.

The **agent orchestrator** owns the how and the when. It turns the intent into a task graph, spawns worker agents in isolated sandboxes or git worktrees, runs them in parallel, sends the results through verifier agents, retries what failed, and reports back with something that runs.

The functions of the legacy loop do not disappear. They move inside the orchestrator:

```mermaid
%%{init: {'theme':'base', 'themeVariables': { 'primaryColor':'#e8e2d6', 'primaryTextColor':'#161614', 'primaryBorderColor':'#284a4a', 'lineColor':'#67665f', 'secondaryColor':'#f1ebde', 'tertiaryColor':'#e6dcc6', 'background':'#f1ebde', 'mainBkg':'#e8e2d6', 'secondBkg':'#e6dcc6', 'border1':'#284a4a', 'border2':'#67665f', 'arrowheadColor':'#284a4a', 'fontFamily':'Inter, system-ui, sans-serif' }}}%%
flowchart LR
    subgraph People["Legacy loop"]
        TA[Technical analyst]
        CTO[CTO]
        SP[Sprint planning]
        DEV[Developers]
        QA[QA]
    end
    subgraph Orc["Intent loop"]
        Q[Clarifying questions]
        PL[Plan and architecture]
        TG[Task graph by dependency]
        WK[Worker agents in parallel]
        VF[Verifier agents]
    end
    TA -.-> Q
    CTO -.-> PL
    SP -.-> TG
    DEV -.-> WK
    QA -.-> VF

    classDef good fill:#284a4a,stroke:#284a4a,color:#f1ebde
    class Q,PL,TG,WK,VF good
```

What disappears is the human hop between each of them, and the information lost at every hop.

This is the swarm from [Singularity by Swarm of Stochastic Intelligence](/blog/2026-02-02-singularity-by-swarm-of-stochastic-intelligence/), with a job to do. Each agent is still stochastic. The orchestrator cross-checks them, the same way we have always made unreliable individuals into a reliable team.

## The focus flips

The legacy loop pointed many people at one project. Eight developers, one backlog, one sprint. A big part of the job was coordination: standups, planning, merge conflicts, waiting on each other.

The intent loop turns that around. One person points at several projects at once, each with its own orchestrator and its own swarm. An engineer stops being one of many hands on a project and becomes the one head over a few of them.

```mermaid
%%{init: {'theme':'base', 'themeVariables': { 'primaryColor':'#e8e2d6', 'primaryTextColor':'#161614', 'primaryBorderColor':'#284a4a', 'lineColor':'#67665f', 'secondaryColor':'#f1ebde', 'tertiaryColor':'#e6dcc6', 'background':'#f1ebde', 'mainBkg':'#e8e2d6', 'secondBkg':'#e6dcc6', 'border1':'#284a4a', 'border2':'#67665f', 'arrowheadColor':'#284a4a', 'fontFamily':'Inter, system-ui, sans-serif' }}}%%
flowchart LR
    subgraph Then["Legacy loop"]
        direction TB
        P0[Project] --- D1([Dev]) & D2([Dev]) & D3([Dev]) & D4([Dev]) & D5([Dev]) & D6([Dev])
    end

    subgraph Now["Intent loop"]
        direction TB
        PA[Project A] & PB[Project B] & PC[Project C] --- E1([Dev])
        PD[Project D] & PE[Project E] & PF[Project F] --- E2([Dev])
    end

    Then ~~~ Now

    classDef good fill:#284a4a,stroke:#284a4a,color:#f1ebde
    class P0,PA,PB,PC,PD,PE,PF good
```

The team does not shrink, its shape changes. Coordination between people drops, and context switching for each person goes up. One person across three projects cannot answer every agent's question, which leads to the next problem.

## Attention is all you need

Running agents in parallel does not remove the human. At first it does the opposite. Open six agent sessions and you get six streams of work, and every few minutes one of them stops with "Needs you": approve this command, pick an option, confirm this push. You swipe from one to the next like a feed. Your attention gets cut into thirty-second slices.

If your brain already likes fast switching, from ADHD or from years of TikTok, this mode can feel great. It still does not scale. At twenty agents you are the bottleneck, and every decision gets a fraction of your attention.

The 2017 paper that started the transformer era was called "Attention Is All You Need". For the model, attention is cheap. For the person running the swarm, it is the scarcest thing in the loop.

The fix is the same as for the old org chart: put something in between. An orchestrator, a project, or a Claude Tag style agent in the team chat takes every question from the workers first. If the answer can be derived from the code, the docs, the tests, or the intent, it answers and the work keeps going. It surfaces to you only for what cannot be derived:

- **A decision** that depends on taste, priorities, or the client.
- **Feedback** only a human can give: "is this what you meant?"
- **Access** the agents do not have and should not grant themselves: a credential, a payment, a production deploy.

```mermaid
%%{init: {'theme':'base', 'themeVariables': { 'primaryColor':'#e8e2d6', 'primaryTextColor':'#161614', 'primaryBorderColor':'#284a4a', 'lineColor':'#67665f', 'secondaryColor':'#f1ebde', 'tertiaryColor':'#e6dcc6', 'background':'#f1ebde', 'mainBkg':'#e8e2d6', 'secondBkg':'#e6dcc6', 'border1':'#284a4a', 'border2':'#67665f', 'arrowheadColor':'#284a4a', 'fontFamily':'Inter, system-ui, sans-serif' }}}%%
flowchart TB
    subgraph Frag["Fragmented"]
        direction LR
        S1["Session 1: needs you"] & S2["Session 2: needs you"] & S3["Session 3: needs you"] & S4["Session 4: needs you"] --> H1([You])
    end

    subgraph Orch["Orchestrated"]
        direction LR
        T1[Worker] & T2[Worker] & T3[Worker] & T4[Worker] --> O{"Can it be derived?"}
        O -->|"yes: code, docs, tests, intent"| K[Answer and keep going]
        O -->|"no: decision, feedback, access"| H2([Chief Intent Officer])
    end

    Frag ~~~ Orch

    classDef good fill:#284a4a,stroke:#284a4a,color:#f1ebde
    class S1,S2,S3,S4,T1,T2,T3,T4,O,K good
```

Chat gave us answers: you ask and you wait. Parallel sessions gave us a feed: agents ask and you swipe. An orchestrator gives you an inbox: it asks only what it has to.

## Domain experts win the hackathon

Look at who wins hackathons now. In Anthropic's Built with Opus 4.6 hackathon, first place went to a personal injury lawyer who built a permit review tool. In his words: "I didn't write a single line of code." Third place went to a cardiologist. Anthropic's write-up says four out of five winners were not professional developers.

The next one, Built with Opus 4.7, looked similar. First place: a physician turned software engineer, with a clinic where medical students can make every mistake before it counts. Second place: a self-taught electronics repairer. The Keep Thinking prize: a 20-year-old carpenter's apprentice from Chiloé with no programming experience, whose app gives a master carpenter's diagnosis in two minutes.

The intent loop is built for exactly this kind of person:

```mermaid
%%{init: {'theme':'base', 'themeVariables': { 'primaryColor':'#e8e2d6', 'primaryTextColor':'#161614', 'primaryBorderColor':'#284a4a', 'lineColor':'#67665f', 'secondaryColor':'#f1ebde', 'tertiaryColor':'#e6dcc6', 'background':'#f1ebde', 'mainBkg':'#e8e2d6', 'secondBkg':'#e6dcc6', 'border1':'#284a4a', 'border2':'#67665f', 'arrowheadColor':'#284a4a', 'fontFamily':'Inter, system-ui, sans-serif' }}}%%
flowchart LR
    subgraph Expert["Domain expert"]
        ID([Idea]) --> IN[Intent]
    end
    IN --> OR[Orchestrator] --> PR[Product]
    PR -.->|"exceptional? not yet"| IN

    classDef good fill:#284a4a,stroke:#284a4a,color:#f1ebde
    class OR good
```

It rewards a different kind of passion. A developer at a hackathon cares whether the code is clean and the variable names are right. A domain expert cares whether the product is exceptional: whether the student learns, whether the repair works, whether the carpenter trusts the diagnosis. When the orchestrator writes the code, the second kind of care wins, and fast iteration on idea, intent, product is what turns it into a working demo before the deadline. The second-place winner put it well: Claude Code "amplifies whoever has an idea and the endurance to execute on it, regardless of their starting point."

Code quality does not stop mattering. Someone still owns the checks, the security, and the maintenance after the demo. But the person who knows what exceptional looks like for a nurse or a carpenter now starts ahead of the person who knows the framework.

<style>
.viz { margin: 2em 0; padding: 1.25rem 1.5rem; border: 1px solid var(--line); border-radius: 12px; background: color-mix(in oklab, var(--bg) 95%, var(--line)); font: 13px/1.4 var(--font-normal); --teal: #284a4a; --on-teal: #f1ebde }
:root[data-theme=dark] .viz { --teal: #5f9a9a; --on-teal: #161614; background: color-mix(in oklab, var(--bg) 98%, var(--line)) }
.viz figcaption { margin-top: 1.25rem; color: var(--muted); font-size: 12px }
.layers-toggle { display: flex; flex-wrap: wrap; gap: .5rem; margin-bottom: 1rem }
.layers-toggle label { padding: .3rem .85rem; border: 1px solid var(--line); border-radius: 999px; cursor: pointer; color: var(--muted) }
.layers-toggle input { position: absolute; opacity: 0; pointer-events: none }
.layers-toggle label:has(input:checked) { background: var(--ink); border-color: var(--ink); color: var(--bg) }
.layers-toggle label:has(input:focus-visible) { outline: 2px solid var(--teal); outline-offset: 2px }
.layers ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px }
.layers li { display: grid; grid-template-columns: 9rem 1fr auto; align-items: center; gap: 1rem; margin: 0; padding: .55rem .9rem; border-radius: 6px; background: color-mix(in oklab, var(--ink) 6%, var(--bg)); color: var(--muted); transition: background .2s, color .2s, box-shadow .2s }
.layers li b { color: var(--ink); font-weight: 600 }
.layers li code { font: 13px/1.4 ui-monospace, Menlo, monospace; background: none; color: inherit; padding: 0; border: 0 }
.layers li::after { font-size: 12px; font-weight: 600; white-space: nowrap }
.layers:has([value=cio]:checked) li[data-cio=work], .layers:has([value=dev]:checked) li[data-dev=work] { background: var(--teal); color: var(--on-teal) }
.layers:has([value=cio]:checked) li[data-cio=work] b, .layers:has([value=dev]:checked) li[data-dev=work] b { color: var(--on-teal) }
.layers:has([value=cio]:checked) li[data-cio=work]::after, .layers:has([value=dev]:checked) li[data-dev=work]::after { content: "you work here" }
.layers:has([value=cio]:checked) li[data-cio=below], .layers:has([value=dev]:checked) li[data-dev=below] { box-shadow: inset 0 0 0 2px var(--teal); color: var(--ink) }
.layers:has([value=cio]:checked) li[data-cio=below]::after, .layers:has([value=dev]:checked) li[data-dev=below]::after { content: "know this one"; color: var(--teal) }
@media (max-width: 560px) { .layers li { grid-template-columns: 1fr auto; gap: .25rem 1rem } .layers li > :not(b) { grid-column: 1 / -1; grid-row: 2 } }
.loops-title { font-weight: 600; margin-bottom: 1rem }
.loops-axis, .loops-track { display: grid; grid-template-columns: repeat(20, 1fr); gap: 2px }
.loops-axis span { grid-column: span 5; color: var(--muted); font-size: 12px; border-left: 1px solid var(--line); padding-left: 6px }
.loops-head { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; margin: 1.1rem 0 .4rem }
.loops-name { font-weight: 600 }
.loops-name small, .loops-note, .loops-total { color: var(--muted); font-weight: 400; font-size: 12px }
.loops-name small { margin-left: .5em }
.loops-total b { font: 400 2rem/1 var(--font-fancy); color: var(--ink); margin-right: .2em }
.loops-track > span { grid-column: var(--from) / span var(--span, 1); height: 30px; border-radius: 4px; cursor: default }
.loops-track > span:hover { outline: 2px solid var(--ink); outline-offset: 1px }
.loops .seg { background: color-mix(in oklab, var(--ink) 12%, var(--bg)); color: var(--ink); padding: 0 6px; line-height: 30px; font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
.loops .seg.miss { background: var(--accent) }
.loops .tick { background: var(--teal) }
.loops-note { margin-top: .4rem }
.loops-note.miss { color: var(--accent); text-align: right }
.loops figcaption { margin-top: 1.25rem; color: var(--muted); font-size: 12px }
@media (max-width: 560px) { .loops .seg:not(.wide) { color: transparent } .loops-name small { display: block; margin: 0 } }
</style>

## Know the layer below

Moving up a layer never made the layers below useless. A Python developer does not write assembly, but one who knows roughly what `sum(prices)` turns into, and what it costs in memory, writes better Python. When something is slow or leaks, they know where to look.

The intent loop adds a layer on top, and the rule moves up with it. The Chief Intent Officer works in intent. The layer below is the agents and the code they write. You do not need to review every line. You do need to know what an orchestrator can and cannot do, what a verifier actually checks, and what a diff that touches money looks like. A lawyer who never read a line of code can win a hackathon. A team that never reads a line of code will sooner or later ship something nobody understands.

<figure class="viz layers">
<div class="layers-toggle"><label><input type="radio" name="layers-role" value="dev"> Developer</label><label><input type="radio" name="layers-role" value="cio" checked> Chief Intent Officer</label></div>
<ol>
<li data-cio="work"><b>Intent</b><code>Done when: a paid invoice syncs within 1 hour</code></li>
<li data-cio="below"><b>Agents</b><code>"Add up all the prices."</code></li>
<li data-dev="work"><b>Python</b><code>total = sum(prices)</code></li>
<li data-dev="below"><b>Assembly</b><code>ADD AX, BX</code></li>
<li><b>Operating system</b><span>Processes, memory, files</span></li>
<li><b>Machine code</b><code>00000001 11011000</code></li>
<li><b>Hardware</b><span>Transistors and logic gates</span></li>
</ol>
<figcaption>Switch the role. Wherever you work, understand one layer down.</figcaption>
</figure>

It is the same point as [You Can Outsource Thinking, Not Understanding](/blog/2026-05-08-outsource-thinking-not-understanding/). The layer you work in can be as high as plain intent. Your understanding should still reach one layer down.

# 🧪 Example

A client wants paid invoices exported to their accounting system.

In the legacy loop: a kickoff call with the analyst in week one. A requirements doc. CTO review, who asks about idempotency. Sprint planning in week two splits it into four tickets. Two developers pick them up, one goes on holiday. Demo at the end of week four. The client says credit notes should have been included. Next sprint.

In the intent loop, the Chief Intent Officer writes one page.

```markdown
# Intent: invoice export

## Why
Finance re-types around 300 invoices a month into the accounting system.

## Done when
- A paid invoice shows up in the accounting system within 1 hour.
- Running the export twice never creates a duplicate.
- A failed sync posts to #ops with the invoice id and the error.

## Constraints
- Use the accounting system's public API. No screen scraping.
- No new infrastructure. Run as a job in the existing worker.

## Not building
- Multi-currency.
```

The orchestrator reads it and plans a task graph. Each worker runs in its own git worktree:

```mermaid
%%{init: {'theme':'base', 'themeVariables': { 'primaryColor':'#e8e2d6', 'primaryTextColor':'#161614', 'primaryBorderColor':'#284a4a', 'lineColor':'#67665f', 'secondaryColor':'#f1ebde', 'tertiaryColor':'#e6dcc6', 'background':'#f1ebde', 'mainBkg':'#e8e2d6', 'secondBkg':'#e6dcc6', 'border1':'#284a4a', 'border2':'#67665f', 'arrowheadColor':'#284a4a', 'fontFamily':'Inter, system-ui, sans-serif' }}}%%
flowchart LR
    IN[/INTENT.md/] --> PL[Plan]
    PL --> API[api-client] & MAP[invoice-mapping]
    API & MAP --> SYNC[idempotent-sync]
    SYNC --> ALERT[failure-alerts]
    ALERT --> V[[Verifier runs Done when as tests]]
    V -.->|re-run made a duplicate| SYNC
    V -->|all checks pass| DEMO([Demo])

    classDef good fill:#284a4a,stroke:#284a4a,color:#f1ebde
    class PL,API,MAP,SYNC,ALERT,V good
```

The API client and the mapping run in parallel. The verifier writes a test for every "Done when" line and sends the sync back once because a re-run created a duplicate. The orchestrator interrupts the Chief Intent Officer twice: once for an API key to the accounting sandbox (access), once to ask whether a partly paid invoice counts as paid (decision). Everything else it answers from the code and the intent. By the afternoon there is a working demo against the accounting system's sandbox.

The Chief Intent Officer looks at it and notices what the client would have noticed in week four: credit notes are missing. They move one line from "Not building" to "Done when" and run the loop again. The feedback loop went from four weeks to a few hours, and the correction cost one line of intent, not one sprint.

<figure class="viz loops">
<div class="loops-title">Same feature, same four weeks</div>
<div class="loops-axis"><span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span></div>
<div class="loops-head"><span class="loops-name">Legacy loop<small>first demo on day 20</small></span><span class="loops-total"><b>1</b>demo</span></div>
<div class="loops-track">
<span class="seg" style="--from:1;--span:2" title="Days 1-2: kickoff with the analyst">Kickoff</span>
<span class="seg" style="--from:3;--span:2" title="Days 3-4: requirements doc">Spec</span>
<span class="seg" style="--from:5;--span:2" title="Days 5-6: CTO review and sprint planning">Review</span>
<span class="seg wide" style="--from:7;--span:13" title="Days 7-19: development sprint, two developers">Development sprint</span>
<span class="seg miss" style="--from:20" title="Day 20: first demo, credit notes missing"></span>
</div>
<div class="loops-note miss">Day 20: first demo, credit notes missing. Next sprint.</div>
<div class="loops-head"><span class="loops-name">Intent loop<small>first demo on day 1</small></span><span class="loops-total"><b>20</b>demos</span></div>
<div class="loops-track">
<span class="tick" style="--from:1" title="Day 1: invoice export with credit notes, fixed the same afternoon"></span>
<span class="tick" style="--from:2" title="Day 2: working demo of the next change"></span>
<span class="tick" style="--from:3" title="Day 3: working demo of the next change"></span>
<span class="tick" style="--from:4" title="Day 4: working demo of the next change"></span>
<span class="tick" style="--from:5" title="Day 5: working demo of the next change"></span>
<span class="tick" style="--from:6" title="Day 6: working demo of the next change"></span>
<span class="tick" style="--from:7" title="Day 7: working demo of the next change"></span>
<span class="tick" style="--from:8" title="Day 8: working demo of the next change"></span>
<span class="tick" style="--from:9" title="Day 9: working demo of the next change"></span>
<span class="tick" style="--from:10" title="Day 10: working demo of the next change"></span>
<span class="tick" style="--from:11" title="Day 11: working demo of the next change"></span>
<span class="tick" style="--from:12" title="Day 12: working demo of the next change"></span>
<span class="tick" style="--from:13" title="Day 13: working demo of the next change"></span>
<span class="tick" style="--from:14" title="Day 14: working demo of the next change"></span>
<span class="tick" style="--from:15" title="Day 15: working demo of the next change"></span>
<span class="tick" style="--from:16" title="Day 16: working demo of the next change"></span>
<span class="tick" style="--from:17" title="Day 17: working demo of the next change"></span>
<span class="tick" style="--from:18" title="Day 18: working demo of the next change"></span>
<span class="tick" style="--from:19" title="Day 19: working demo of the next change"></span>
<span class="tick" style="--from:20" title="Day 20: working demo of the next change"></span>
</div>
<div class="loops-note">Day 1 already includes the credit notes fix the legacy loop finds on day 20.</div>
<figcaption>The invoice example over 20 working days. Each teal block is one working demo the Chief Intent Officer reviewed. Hover a block for details.</figcaption>
</figure>

# 🚀 Take it further

- **Write intent, not tickets.** A ticket is sized for one person's attention. Intent is sized for the outcome. Let the orchestrator do the slicing.
- **"Done when" is the interface.** If you cannot write the acceptance checks, neither can the verifier, and the swarm will build something that compiles and misses the point.
- **Keep a human at both ends.** Intent goes in, judgment comes out. The orchestrator can do the thinking. It cannot do your understanding of the client. See [You Can Outsource Thinking, Not Understanding](/blog/2026-05-08-outsource-thinking-not-understanding/).
- **Count the interrupts.** Each time the orchestrator asks you something the intent could have answered, add the answer to the intent. Fewer interrupts per feature is the number to watch.
- **Persistence cuts both ways.** An agent that keeps going on a long task also keeps going in the wrong direction. Watch for intent drift, where twenty workers each make a small reasonable guess and the sum is not what you asked for. Give the swarm sandboxes, token budgets, and a kill switch.
- **Review is the new bottleneck.** With 15% of public default-branch commits already carrying one tool's co-author line, nobody reads every line. Verifiers run the checks, and the Chief Intent Officer samples the diffs that touch money, data, or security.
- **The old roles move, they do not vanish.** Analysts and CTOs have the domain sense and the taste to become Chief Intent Officers. Developers build and tune the orchestration itself: the prompts, tools, sandboxes, and checks. Start with [You Should Write an Agent](/blog/2025-11-07-you-should-write-an-agent/). Base skill is still the multiplier, as in [The Merge of the Triangle](/blog/2026-02-08-merge-of-triangle-pm-engineer-designer/).

Machine code became a language, the language became a prompt, and the team that turned intent into tickets is becoming one person with an orchestrator. Writing the code is cheap now. Knowing exactly what you want, and noticing when you did not get it, is the scarce skill.

# 🔗 Related posts

- [Singularity by Swarm of Stochastic Intelligence](/blog/2026-02-02-singularity-by-swarm-of-stochastic-intelligence/)
- [The Merge of the Triangle: PM, Engineer, Designer](/blog/2026-02-08-merge-of-triangle-pm-engineer-designer/)
- [You Can Outsource Thinking, Not Understanding](/blog/2026-05-08-outsource-thinking-not-understanding/)
- [You Should Write an Agent](/blog/2025-11-07-you-should-write-an-agent/)

# 📚 References

1. [METR: Measuring AI Ability to Complete Long Tasks](https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/)
2. [METR: Task-Completion Time Horizons of Frontier AI Models](https://metr.org/time-horizons/)
3. [Kwa et al., Measuring AI Ability to Complete Long Tasks (arXiv 2503.14499)](https://arxiv.org/abs/2503.14499)
4. [Anthropic: Meet the winners of our Built with Opus 4.6 Claude Code hackathon](https://claude.com/blog/meet-the-winners-of-our-built-with-opus-4-6-claude-code-hackathon)
5. [Anthropic: Meet the winners of the Built with Opus 4.7 Claude Code hackathon](https://claude.com/blog/meet-the-winners-of-built-with-opus-4-7-claude-code-hackathon)
