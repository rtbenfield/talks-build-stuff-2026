---
title: "Micro VMs and Unikernels: The Cloud’s Next Infrastructure Evolution"
info: |
  The cloud is always evolving. While some technologies dominate today, new innovations are shaping the next generation of cloud infrastructure. One breakthrough we’ll explore is unikernel-backed micro VMs, enabling stateful serverless workloads without cold starts.

  In this session, we’ll take a step back to examine how cloud infrastructure has transformed application development and where it’s headed next. With unikernels driving secure, serverless environments that scale to zero, even traditionally complex workloads like databases and networking are going serverless. Join us to prepare for this next wave of computing and unlock its potential when it arrives.

  This session is designed for an audience familiar with deploying to traditional cloud environments. While focused on infrastructure, there is valuable knowledge for application developers who desire to be on the forefront of new technology. You’ll see examples of this new model deployed in the real-world and learn about the shortcomings it addresses with current norms.

duration: 45min
comark: true
drawings:
  persist: false

theme: ./theme
class: text-center
transition: slide-left
layout: cover
---

# microVMs and Unikernels

## Infrastructure for the Age of Agency

<!--
- Thank the Build Stuff organisers. Honoured to be here.
- This year's theme: the Age of Agency.
- Anyone, or any agent, can build an app now.
- So where do all those apps live? That's this talk.
- Hardest talk I've put together. Years of research and building behind it.

Takeaways:
- How infra providers actually work.
- The trade-offs they make for you.
- How to pick the right provider for your needs.
-->

---
layout: quote
clickAnimation: fade-in right
hide: true
---

# The serverless dilemma

<div class="text-3xl">

<v-click>

The *big win* with serverless is paying only for what you use;

</v-click>

<v-click>

the *tradeoff* is accepting **cold starts**, **limited control**, and **vendor lock-in**.

</v-click>

</div>

<!--
- [click] The big win: you only pay for what you use.
- [click] The tradeoff: cold starts, limited control, and vendor lock-in.
-->

---
layout: two-cols-header
hide: true
---

# A fair trade

Serverless has generally been worth it

::left::

#### Benefits

- Better DX
- Reduced infra management
- Handles traffic spikes
- Usage pricing
- Scale-to-zero

::right::

#### Drawbacks

- Vendor lock-in
- Restrictive runtimes
- Limited control
- Cold start penalties

<!--
It depends on the application  
Some apps see more benefits, others aren't suitable
-->

---
layout: fact
clicks: 1
---

<div class="text-3xl opacity-70">Before the AI boom, the App Store got about</div>
<div class="text-7xl font-700 my-3">450,000</div>
<div class="text-3xl opacity-70">new apps in a year</div>

<div class="grid grid-flow-col grid-rows-7 gap-[3px] w-fit mx-auto mt-8">
  <div
    v-for="d in 365"
    :key="d"
    class="w-3 h-3 rounded-[2px] transition-all duration-1000"
    :class="$clicks >= 1 && d > 2 ? 'opacity-10' : 'opacity-35'"
    :style="{ background: $clicks >= 1 && d <= 2 ? 'var(--brand-blue)' : 'currentColor', opacity: $clicks >= 1 && d <= 2 ? 1 : undefined }"
  />
</div>

<v-click>

<div class="mt-6 text-3xl">Lovable now creates that many projects in <strong class="text-brand-blue-text">about two days</strong></div>

</v-click>

::citation::
Appfigures 2025 · TechCrunch, Mar 2026

<!--
Before the AI boom, the App Store got about 450,000 new apps in a year.
- The grid is that year. One square per day. It should look familiar: it's your GitHub contribution graph.

[click] Lovable now creates that many projects in about two days.
- 363 squares fade. Two stay lit. Let the room look at it.

Land: the number of apps being created has exploded.

Fine print:
- App Store 2024: about 449K new apps.
  - Appfigures counted 557K in 2025, up 24% on 2024.
  - 2025 was the biggest year since 2016.
  - The first half of 2026 nearly matched all of 2025.
- Lovable: ~200K new projects a day (TechCrunch, March 2026).
  - 449K ÷ 200K ≈ 2.2 days.
  - Projects, not apps. Many are prototypes.
-->

---
layout: statement
clicks: 1
---

# Where do all these apps live?

<v-click>

<div class="mt-10 text-3xl opacity-80">And what happens to them when nobody is using them?</div>

</v-click>

<!--
Where do all these apps live?

[click] And what happens to them when nobody is using them?

Show of hands:
- "Who has a side project, internal tool, or demo app deployed somewhere?"
- "Keep your hand up if it got a request in the last hour."
- Most hands drop. That's the talk.

- Most get used by a handful of people, a few minutes a week.
- They sit idle almost all the time.
- Every platform must decide what to do with an idle app.
- That decision sets:
  - what you pay
  - how fast your app answers
  - how safe it is from its neighbours
- Next 45 minutes: how platforms answer, what's under the hood, what's changing.

Land: idle apps are the normal case, and your platform's answer matters.
-->

---
layout: about-me
name: Tyler Benfield
role: Platform Architect
image: /me.webp
imageAlt: Tyler Benfield headshot in front of snow covered alps
---

<div class="flex items-center gap-2"><carbon:logo-x /> rtbenfield</div>
<div class="flex items-center gap-2"><carbon:logo-bluesky /> rtbenfield.dev</div>
<div class="flex items-center gap-2"><carbon:logo-linkedin /> tylerbenfield</div>

<a href="https://tylerbenfield.dev/links" class="flex flex-col items-center !border-none">
  <img alt="tylerbenfield.dev" class="w-50 rounded-lg" src="/qrcode_tylerbenfield.dev.png" />
  <span class="mt-2">tylerbenfield.dev</span>
</a>

<!--
- Platform Architect at Prisma.
- We host apps and databases in microVMs, on bare metal we run ourselves.
- Later, our platform is one reference example. It's the one I have real numbers for.
- Not a pitch. There are several ways to build this. I'll show others too.
-->

---
layout: two-cols
---

# The plan

How hosting platforms deal with idle apps

<div class="flex flex-col gap-3 mt-6">
  <div class="flex items-baseline gap-4"><span class="w-8 shrink-0 font-700 tabular-nums text-brand-blue-text">01</span><div><div class="font-700">The idle problem</div><div class="text-sm opacity-60">what an idle app really costs</div></div></div>
  <div class="flex items-baseline gap-4"><span class="w-8 shrink-0 font-700 tabular-nums text-brand-blue-text">02</span><div><div class="font-700">How we got here</div><div class="text-sm opacity-60">every era of hosting, scored</div></div></div>
  <div class="flex items-baseline gap-4"><span class="w-8 shrink-0 font-700 tabular-nums text-brand-blue-text">03</span><div><div class="font-700">microVMs & unikernels</div><div class="text-sm opacity-60">the building blocks that change the trade-offs</div></div></div>
  <div class="flex items-baseline gap-4"><span class="w-8 shrink-0 font-700 tabular-nums text-brand-blue-text">04</span><div><div class="font-700">Demo</div><div class="text-sm opacity-60">scale to zero without forgetting</div></div></div>
  <div class="flex items-baseline gap-4"><span class="w-8 shrink-0 font-700 tabular-nums text-brand-blue-text">05</span><div><div class="font-700">In production</div><div class="text-sm opacity-60">real numbers at scale</div></div></div>
  <div class="flex items-baseline gap-4"><span class="w-8 shrink-0 font-700 tabular-nums text-brand-blue-text">06</span><div><div class="font-700">Check your own bill</div><div class="text-sm opacity-60">what you're really paying for</div></div></div>
</div>

::right::

<div class="h-full flex flex-col items-center justify-center">
  <img src="/qrcode_github.png" class="h-64 rounded-lg" />

<div class="text-center mt-4">

[github.com/rtbenfield/talks-build-stuff-2026](https://github.com/rtbenfield/talks-build-stuff-2026)

</div>
</div>

<!--
- 01 The idle problem: what idle costs. The three trade-offs.
- 02 How we got here: each hosting era through those trade-offs.
- 03 microVMs and unikernels: the building blocks that change them.
- 04 Demo: snapshot and resume, recorded.
- 05 In production: real numbers at scale.
- 06 Check your own bill: how to measure what you pay for idle.

QR code: the repo. Slides and demo are both there.
-->

---
layout: section
---

# The idle problem

What does an app cost when nobody is using it?

---
layout: fact
clicks: 1
---

# €5 of every €6

you spend on containers pays for capacity nobody uses

<div class="flex justify-center gap-5 mt-12">
  <div
    v-for="i in 6"
    :key="i"
    class="w-18 h-18 rounded-full flex items-center justify-center text-3xl font-700 border-3 transition-opacity duration-700"
    :class="i > 1 && $clicks >= 1 ? 'opacity-15' : ''"
    :style="{ borderColor: i === 1 ? 'var(--brand-blue)' : 'currentColor' }"
  >€</div>
</div>

::citation::
Datadog, State of Cloud Costs 2024: 83% of container costs were associated with idle resources

<!--
Of every €6 you spend on containers, €5 buys nothing.

[click] Five of the six coins fade. Only one does work.

Land: most container spend pays for idle capacity.

Breakdown, if asked:
- 54% is cluster idle: nodes that are provisioned but not used.
- 29% is workload idle: pods that request more than they use.

Math: 83% × €6 = €4.98, so about €5.

Source: Datadog State of Cloud Costs 2024.
- No newer container idle figure has been published.
-->

---
clicks: 4
---

# Three dials

Every hosting platform trades these off against each other

<div class="grid grid-cols-3 gap-6 mt-12">
<v-clicks>

<div class="rounded-lg border border-current/20 p-6">
  <div class="text-5xl"><twemoji:locked /></div>
  <div class="text-3xl font-700 mt-4">Isolation</div>
  <div class="mt-2 opacity-70">How well am I walled off from my neighbours?</div>
</div>

<div class="rounded-lg border border-current/20 p-6">
  <div class="text-5xl"><twemoji:package /></div>
  <div class="text-3xl font-700 mt-4">Density</div>
  <div class="mt-2 opacity-70">How many apps fit on one machine?</div>
</div>

<div class="rounded-lg border border-current/20 p-6">
  <div class="text-5xl"><twemoji:stopwatch /></div>
  <div class="text-3xl font-700 mt-4">Wake time</div>
  <div class="mt-2 opacity-70">How fast does a sleeping app answer?</div>
</div>

</v-clicks>
</div>

<v-click>

<div class="mt-10 text-2xl text-center">Every era of hosting turned these dials differently. <strong>Keep score.</strong></div>

</v-click>

<!--
Every hosting platform is balancing three dials.

- [click] Isolation: how well am I walled off from my neighbours?
  - A shared kernel, a language sandbox, or a whole VM.
- [click] Density: how many apps fit on one machine?
  - This sets the price of an idle app.
- [click] Wake time: how long until a sleeping app answers?
- [click] Every era turned these dials differently. Keep score as we go.

Land: the three dials are the lens for the rest of the talk.

Idle cost is where density and wake time meet:
- Keep the app running: you pay in density.
- Put it to sleep: you pay in wake time.
- The real question: can you avoid paying both?
-->

---
layout: section
---

# History

How every era of hosting turned the dials

---

# History ⸱ servers to orchestration

<div class="flex flex-col gap-5 mt-8">
<v-clicks>

<div class="flex items-start gap-5 border-l-2 pl-5" style="border-color: var(--brand-blue)">
  <div class="text-sm font-600 opacity-60 w-32 shrink-0 pt-0.5">Manual</div>
  <div>
    <div><strong>scp / rsync / ftp</strong> straight to the server</div>
    <div class="opacity-70">simple on the surface, no repeatability, no rollback</div>
  </div>
</div>

<div class="flex items-start gap-5 border-l-2 pl-5" style="border-color: var(--brand-blue)">
  <div class="text-sm font-600 opacity-60 w-32 shrink-0 pt-0.5">2005 ⸱ VMs</div>
  <div>
    <div>Isolate workloads with VMs and template deployments</div>
    <div class="opacity-70">isolation and multi-tenancy, but slow boots and manual orchestration</div>
    <div class="text-sm opacity-60 mt-1"><twemoji:locked /> own kernel · <twemoji:package /> a few per host · <twemoji:stopwatch /> minutes to boot</div>
  </div>
</div>

<div class="flex items-start gap-5 border-l-2 pl-5" style="border-color: var(--brand-blue)">
  <div class="text-sm font-600 opacity-60 w-32 shrink-0 pt-0.5">2009 ⸱ Heroku</div>
  <div>
    <div><code>git push heroku main</code> and it's live</div>
    <div class="opacity-70">the first pass at PaaS, but no portability and premium pricing</div>
  </div>
</div>

</v-clicks>
</div>

<!--
- [click] Manual: simple on the surface.
  - No repeatability, no isolation, no rollback.
  - Sequencing was on you.
- [click] VMs (2005): the first score on the dials.
  - Strong isolation. Low density. Minutes to boot.
  - Solved: isolation, multi-tenancy, some repeatability.
  - Cost: resource overhead, slow boots, manual orchestration.
- [click] Heroku (2009): git push and it's live.
  - Solved: simple deploys and add-ons.
  - Cost: no portability, limited runtime, pricing.
  - Ahead of its time. Docker brought portable competition. Underinvestment did the rest.
-->

---

# History ⸱ the cloud-native era

<div class="flex flex-col gap-5 mt-8">
<v-clicks>

<div class="flex items-start gap-5 border-l-2 pl-5" style="border-color: var(--brand-blue)">
  <div class="text-sm font-600 opacity-60 w-32 shrink-0 pt-0.5">2013 ⸱ Containers + k8s</div>
  <div>
    <div>Repeatable deployment units that run anywhere</div>
    <div class="opacity-70">density and portability, but YAML sprawl and full-time cluster ops</div>
    <div class="text-sm opacity-60 mt-1"><twemoji:locked /> shared kernel · <twemoji:package /> up to 110 per node · <twemoji:stopwatch /> seconds, idle means deleted</div>
  </div>
</div>

<div class="flex items-start gap-5 border-l-2 pl-5" style="border-color: var(--brand-blue)">
  <div class="text-sm font-600 opacity-60 w-32 shrink-0 pt-0.5">2015 ⸱ FaaS</div>
  <div>
    <div>Deploy code, not infra</div>
    <div class="opacity-70">scale-to-zero simplicity, but cold starts, stateless, and vendor lock-in</div>
    <div class="text-sm opacity-60 mt-1"><twemoji:locked /> microVMs under Lambda · <twemoji:package /> high · <twemoji:stopwatch /> cold starts, nothing remembered</div>
  </div>
</div>

<div class="flex items-start gap-5 border-l-2 pl-5" style="border-color: var(--brand-blue)">
  <div class="text-sm font-600 opacity-60 w-32 shrink-0 pt-0.5">2018 ⸱ PaaS</div>
  <div>
    <div>Intelligent deployments at a premium</div>
    <div class="opacity-70">modern DX, but still cold starts, lock-in, and abstraction layers</div>
    <div class="text-sm opacity-60 mt-1">inherits the dials of whatever it runs on</div>
  </div>
</div>

</v-clicks>
</div>

<!--
- [click] Containers + Kubernetes (2013)
  - Dials: shared kernel. Up to 110 pods per node. Scale to zero means deleting the pod.
  - We'll feel that last one in a moment.
  - Solved: density, portability, declarative deploys.
  - Cost: YAML sprawl, full-time cluster ops, weaker isolation.
  - First big step off bespoke platforms. Runs locally, moves between vendors, still dominant.
- [click] FaaS (2015)
  - Dials: strong isolation, high density.
  - Lambda runs on Firecracker microVMs. We'll come back to that.
  - But cold starts, and nothing survives between invocations.
  - Solved: simple operation, scale to zero.
  - Cost: statelessness, lock-in, runtime limits.
  - Traded too much for too little. But it started the serverless category.
- [click] PaaS (2018)
  - Inherits the dials of whatever it resells. Usually Kubernetes or Lambda.
  - Solved: modern deploys, developer focus.
  - Cost: cold starts, lock-in, abstraction layers, premium price.
  - Heroku's comeback, without Heroku.
-->

---
layout: fact
---

# 5 seconds

is Kubernetes' target to start an empty pod

<div class="flex flex-col items-center gap-3 mt-10 text-2xl">
<v-clicks>

<div class="flex items-center gap-3"><twemoji:racing-car /> <span>McLaren could change all four tyres <strong>nearly 3 times</strong></span></div>
<div class="flex items-center gap-3"><twemoji:light-bulb /> <span>Light could reach the Moon and come back <strong>almost twice</strong></span></div>
<div class="flex items-center gap-3"><twemoji:mobile-phone /> <span><strong>Over half</strong> your mobile visitors would already be gone</span></div>
<div class="flex items-center gap-3"><twemoji:bear /> <span>A hibernating bear's heart might not beat <strong>even once</strong></span></div>

</v-clicks>
</div>

<v-click>

<div class="mt-8 text-xl opacity-70">…and Postgres hasn't even started yet.</div>

</v-click>

::citation::
Kubernetes SIG Scalability pod startup SLO · Guinness World Records · NASA · Google (2016) · Laske et al., BMC Physiology (2011)

<!--
- Zoom in on the container era's wake-time dial.
- On Kubernetes, scaling to zero means deleting the pod.
- Coming back means starting from scratch.
- Kubernetes' own target: 99% of pods start within five seconds.

In five seconds:

- [click] McLaren could change all four tyres nearly three times.
- [click] Light could fly to the Moon and back almost twice.
- [click] More than half your mobile visitors would have left.
- [click] And a hibernating bear's heart might not have beaten even once.
- [click] And that pod still hasn't started Postgres.

Land: Kubernetes scale-to-zero costs seconds, before the app even starts.

Transition: "Five seconds doesn't sound like much. Let's sit through one."

Fine print:
- The SLO covers stateless pods only.
  - It excludes image pulls and init containers.
  - A database with a volume isn't covered at all.
- The SLO is a ceiling.
  - Healthy clusters often start pods faster.
  - Postgres still has to boot. The cache still starts cold.

Math and sources:
- McLaren: 1.80 s pit stop record (Qatar 2023, Guinness). 5 ÷ 1.80 ≈ 2.8.
- Moon: 384,400 km mean distance. Light round trip ≈ 2.56 s. 5 ÷ 2.56 ≈ 1.95.
- Mobile: 53% of visits abandoned after 3 s (Google/DoubleClick 2016).
- Bears: hibernating black bears drop to 8–10 beats a minute.
  - That's one beat every 6–7.5 s.
  - Some pauses last up to 20 s.
-->

---
layout: statement
clicks: 1
---

<script setup>
import { ref, watch } from 'vue'
import { onSlideLeave } from '@slidev/client'

/** Kubernetes' pod startup target. */
const START_MS = 5000

/** Creates the pod on the first click and flips it to Running after the startup target. */
const started = ref(false)
let timer

watch($clicks, (clicks) => {
  clearTimeout(timer)
  started.value = false
  if (clicks >= 1) timer = setTimeout(() => { started.value = true }, START_MS)
})

onSlideLeave(() => {
  clearTimeout(timer)
  started.value = false
})
</script>

<div v-if="$clicks < 1" class="font-mono text-2xl opacity-60">No resources found in default namespace.</div>
<div v-else class="inline-grid grid-cols-[auto_20ch] gap-x-16 gap-y-3 font-mono text-2xl text-left opacity-60">
  <span>NAME</span>
  <span>STATUS</span>
  <span>my-app-6c9f7</span>
  <span v-if="started">Running</span>
  <span v-else class="flex items-center gap-3"><svg-spinners:180-ring class="text-xl" /> ContainerCreating</span>
</div>

<!--
"Five seconds doesn't sound like much. Let's sit through one."

"This app is scaled to zero. On Kubernetes, there's no pod at all. A user just showed up."

[click] The pod is created.
- Stand still. Say nothing. Don't look at the screen.
- It flips to Running exactly 5 s after the click. That's your cue.

Then:
- "That was one empty pod, inside Kubernetes' target."
- "Now imagine your customer sitting through that every time your app wakes up."

Land: five seconds is a long time when someone is waiting.

Notes:
- Deliberately dull. It's the screen you stare at during a rollout.
- Nothing should compete with the silence.
- Back a click, or leaving the slide, resets it.
-->

---
layout: statement
---

# Kubernetes is the most expensive way ever invented to do nothing.

<!--
Kubernetes is the most expensive way ever invented to do nothing.

Say it flat. Don't smile. Pause.

Then earn it:
- You pay for idle capacity. €5 of every €6.
- When you stop paying, scaling to zero deletes the pod.
- You just watched what coming back costs.

Land: Kubernetes pays twice for idle. It pays to keep apps around. It forgets them when it stops.

Then move on:
- Kubernetes is brilliant at what it was built for.
- Running a billion mostly idle apps isn't it.

"Ever invented" is rhetorical. The evidence is the 83% idle figure and the 5-second pod.
-->

---
clicks: 3
---

<script setup>
import { computed } from 'vue'

/** Seeded PRNG so the slide always shows the same day, and the notes match it. */
function mulberry32(a) {
  return () => {
    a |= 0; a = a + 0x6d2b79f5 | 0
    let t = Math.imul(a ^ a >>> 15, 1 | a)
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}

/**
 * One day of requests for a small internal tool, in seconds since midnight.
 * Office hours: sessions of a few page loads, seconds to ~5 minutes apart.
 * Mornings and evenings: a visit every 10–60 minutes. Overnight: hours apart.
 */
function simulateDay(seed) {
  const rand = mulberry32(seed)
  const HOUR = 3600
  const requests = []
  let t = 0
  while (t < 24 * HOUR) {
    const h = t / HOUR
    const officeHours = h >= 8 && h < 18
    const pageLoads = officeHours ? 2 + Math.floor(rand() * 6) : 1 + Math.floor(rand() * 3)
    for (let i = 0; i < pageLoads; i++) { requests.push(t); t += 2 + rand() * 20 }
    t += officeHours ? 20 + rand() * rand() * 300
      : (h >= 18 && h < 23) || (h >= 6 && h < 8) ? 600 + rand() * 3000
      : HOUR + rand() * 2 * HOUR
  }
  return requests.filter((x) => x < 24 * HOUR)
}

/** Assumptions, also listed in the speaker notes. */
const WORK_S = 0.15   // CPU time per request
const IDLE_TIMEOUT_S = 60
const COLD_START_S = 5

const requests = simulateDay(2)
const busyMinutes = Math.ceil(requests.length * WORK_S / 60)
const coldStarts = requests.filter((x, i) => i === 0 || x - requests[i - 1] > IDLE_TIMEOUT_S).length
const waitMinutes = Math.round(coldStarts * COLD_START_S / 60)
const requestCount = computed(() => (Math.round(requests.length / 100) * 100).toLocaleString('en-GB'))
</script>

# A day in the life of an app

A small internal tool. About {{ requestCount }} requests today.

<div class="mt-10">
  <svg viewBox="0 0 1000 60" class="w-full h-16" preserveAspectRatio="none">
    <rect x="0" y="0" width="1000" height="60" rx="4" fill="currentColor" opacity="0.06" />
    <rect
      v-for="(s, i) in requests"
      :key="i"
      x="0" y="6" width="1" height="48"
      fill="var(--brand-blue)"
      :style="{ transform: `translateX(${($clicks >= 1 ? i * WORK_S : s) / 86.4}px)`, transition: 'transform 1.6s ease-in-out' }"
    />
  </svg>
  <div class="flex justify-between text-sm opacity-60 mt-1">
    <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span>
  </div>
</div>

<div v-click="1" class="mt-6 text-2xl text-center">Squeeze out the idle time: <strong>under {{ busyMinutes }} minutes</strong> of actual work</div>

<div v-click="2" class="grid grid-cols-2 gap-6 mt-6">
  <div class="rounded-lg border-2 p-5" style="border-color: var(--brand-red)">
    <div class="text-sm uppercase tracking-wider opacity-60">Keep it running</div>
    <div class="text-xl mt-2">Pay for <strong>24 hours</strong> to get <strong>{{ busyMinutes }} minutes</strong> of work</div>
  </div>
  <div class="rounded-lg border-2 p-5" style="border-color: var(--brand-red)">
    <div class="text-sm uppercase tracking-wider opacity-60">Scale to zero</div>
    <div class="text-xl mt-2"><strong>{{ coldStarts }} cold starts</strong>: {{ waitMinutes }} minutes of someone waiting</div>
  </div>
</div>

<div v-click="3" class="mt-6 text-2xl text-center">What if you didn't have to choose?</div>

<!--
Meet a very normal app. A small internal tool: a booking system, a dashboard, an admin panel.
- Every blue line is a request. About 1,100 today.
- Busy in office hours. A visit now and then in the evening. Hours of nothing overnight.
- Your side project from the show of hands looks like this. Probably quieter.

- [click] Now squeeze out the idle time. Every request slides left.
  - That sliver is the whole day's work: under 3 minutes. Everything else was idle.
- [click] So every platform has to pick:
  - Keep it running: you pay for 24 hours to get 3 minutes of work. That's the €5 of every €6.
  - Scale it to zero: about 170 times today, someone opens it and waits for a cold start. 14 minutes of people staring at a spinner.
- [click] What if you didn't have to choose?

Land: idle is the normal case, and both classic answers are bad.

Transition: "That's what microVMs and snapshots are for."

Assumptions (all in the slide's script, seed 2):
- 1,104 requests, 150 ms of CPU each: 166 s of work, so "under 3 minutes". 99.8% idle.
- Scales to zero after 60 s with no traffic, a typical serverless default.
- 5 s per cold start: the Kubernetes empty-pod target from earlier. Real cold starts with app boot are often longer.
- 172 gaps longer than 60 s → 172 cold starts × 5 s ≈ 14 minutes.
- If asked, with a snapshot restore at ~0.2 s: 172 × 0.2 s ≈ 34 seconds for the whole day.

Carry-over from the old Reflections slide:
- Every hosting category sits somewhere on these trade-offs. You inherit them.
- Trade-offs are fine. Opinionated is good. Lock-in is bad.
-->

---
layout: section
---

# microVMs & unikernels

Where we are headed

---
layout: two-cols-header
---

# microVMs

The better half of Lambda

A microVM is a highly optimized VM that boots in milliseconds.

::left::

<v-click>

#### Pros

- <twemoji-check-mark-button /> minimal device model
- <twemoji-check-mark-button /> no bootloader overhead
- <twemoji-check-mark-button /> low memory footprint <5MiB
- <twemoji-check-mark-button /> optimized for **high density**

</v-click>

::right::

<v-click>

#### Cons

- <twemoji-cross-mark /> no shared kernel
- <twemoji-cross-mark /> no standard image format
- <twemoji-cross-mark /> not as user-friendly as Docker
- <twemoji-cross-mark /> requires host virtualization support

</v-click>

<!--
[click] Pros
- Minimal device model.
- No bootloader overhead.
- Under 5 MiB of memory overhead.
- Built for high density. That's the key takeaway.

[click] Cons
- No shared kernel. This is really a security feature.
  - Every container on a Kubernetes node shares one Linux kernel.
  - CVE-2024-21626 "Leaky Vessels" (Jan 2024): a container escape to the host through runc.
- No standard image format.
  - It boots from filesystem images.
  - Several projects package Firecracker VMs as OCI images.
- Not as friendly as Docker.
- Needs host virtualization support.
  - Docker on Linux doesn't, because it shares the kernel.

Transition: "The best-known microVM is Firecracker."
-->

---

# Firecracker

The open-source microVM monitor from AWS

<div class="flex flex-col gap-4 mt-8 text-xl">
  <div class="flex items-center gap-3"><carbon:chip class="text-brand-blue-text" /> Each VM is one Linux process, isolated in hardware by KVM</div>
  <div class="flex items-center gap-3"><carbon:cloud class="text-brand-blue-text" /> Runs AWS Lambda and Fargate</div>
  <div class="flex items-center gap-3"><carbon:code class="text-brand-blue-text" /> Written in Rust. Emulates only a handful of devices</div>
</div>

<v-click>

<div class="grid grid-cols-[10rem_1fr] items-center gap-x-4 gap-y-3 mt-12 max-w-3xl">
  <div class="text-sm leading-tight">QEMU<br><span class="opacity-60">general-purpose VMM</span></div>
  <div class="flex items-center gap-3">
    <div class="h-6 rounded" style="width: 75%; background: var(--brand-red)"></div>
    <span class="font-700 whitespace-nowrap">~1.4M lines</span>
  </div>

  <div class="text-sm leading-tight">Firecracker</div>
  <div class="flex items-center gap-3">
    <div class="h-6 rounded" style="width: 2.7%; background: var(--brand-blue)"></div>
    <span class="font-700 whitespace-nowrap">~50K lines</span>
  </div>
</div>

<div class="mt-6 text-sm opacity-60">Agache et al., "Firecracker: Lightweight Virtualization for Serverless Applications", NSDI 2020</div>

</v-click>

<!--
The best-known microVM monitor is Firecracker.

- It's a virtual machine monitor, or VMM.
  - The program that creates a VM and pretends to be its hardware.
- Each VM is one ordinary Linux process.
  - KVM, the hypervisor built into Linux, enforces isolation in hardware.
- Why AWS built it:
  - Containers weren't isolated enough for strangers' code on one machine.
  - Full VMs were too slow and too heavy.
- Lambda and Fargate run on it. Open-sourced in 2018.
- "A handful of devices": no BIOS, no PCI, no legacy hardware. You'll see the list in a minute.

[click] The usual way to run a VM is QEMU.
- It can emulate almost any PC ever built.
- That takes about 1.4 million lines of code.
- Firecracker emulates almost nothing, in about 50,000 lines of Rust.
- Under 4% of the size.
- Less code: less to boot, less to attack.

Land: Firecracker is a VM monitor stripped down to what serverless needs.

Transition: "Small is only half of it. Here's what it gives a platform."

Sources:
- Agache et al., NSDI 2020: ~50K lines of Rust vs. >1.4M for QEMU.
  - Counts are from the paper. Firecracker has grown since.
- AWS open-sourced Firecracker in November 2018.

Math: 50,000 ÷ 1,400,000 ≈ 3.6%. Bar widths: 75% × 3.6% ≈ 2.7%.
-->

---

# Firecracker added benefits

But wait! There's more!

Firecracker actually has many properties needed by an orchestrator

<v-clicks>

- memory snapshot and restore
  - resume a VM with memory intact
- resource oversubscription
  - selectively grant memory to overcommit a host
- fairness and rate limiting
  - control VM network capacity and bandwidth
- API driven lifecycle
  - orchestrate Firecracker over HTTP

</v-clicks>

<!--
- [click] Memory snapshot and restore — resume a VM with memory intact.
  - The feature that changes the trade-offs. The demo shows it.
  - Kubernetes has no built-in equivalent.
  - Container checkpointing: beta since v1.30, built for forensics.
  - Pod-level checkpoint/restore (KEP-5823): still targeting alpha in v1.38.
  - That's why Kubernetes scales to zero by forgetting.
- [click] Resource oversubscription — selectively grant memory to overcommit a host.
- [click] Fairness and rate limiting — control VM network capacity and bandwidth.
- [click] API driven lifecycle — orchestrate Firecracker over HTTP.

Transition: "Let's open it up."
-->

---

# Anatomy of a Firecracker VM

A handful of devices, one API socket, one process

<div class="stack-diagram stack-rows">
  <div class="stack-col">
    <div class="stack-title">Host<br><span class="font-400 opacity-60">one Linux process</span></div>
    <div class="stack-layer">API socket<span class="text-sm opacity-60">HTTP over a Unix socket</span></div>
    <carbon:arrow-right class="stack-arrow" />
    <div class="stack-layer">Firecracker VMM<span class="text-sm opacity-60">vCPUs · guest memory</span></div>
  </div>
  <div class="stack-col">
    <div class="stack-title">Devices<br><span class="font-400 opacity-60">virtio, nothing else</span></div>
    <div class="stack-layer">virtio-block<span class="text-sm opacity-60">disk image</span></div>
    <div class="stack-layer">virtio-pmem<span class="text-sm opacity-60">mapped as RAM</span></div>
    <div class="stack-layer">virtio-net<span class="text-sm opacity-60">TAP device</span></div>
    <div class="stack-layer">virtio-vsock<span class="text-sm opacity-60">host ↔ guest</span></div>
  </div>
  <div class="stack-col">
    <div class="stack-title">Guest<br><span class="font-400 opacity-60">straight to your app</span></div>
    <div class="stack-layer">Linux kernel<span class="text-sm opacity-60">no bootloader</span></div>
    <carbon:arrow-right class="stack-arrow" />
    <div class="stack-layer">/init<span class="text-sm opacity-60">PID 1</span></div>
    <carbon:arrow-right class="stack-arrow" />
    <div class="stack-layer">Your app</div>
  </div>
</div>

<!--
Everything inside one Firecracker VM. A short list on purpose.

Host
- API socket: configures everything before boot.
  - Plain HTTP over a Unix socket. Any language can drive it.
  - The single control plane.
- VMM: one ordinary Linux process.
  - Owns the vCPUs and the guest's memory.
  - Kill the process and the VM is gone.

Devices
- No BIOS, no PCI bus, no legacy emulation.
  - No floppy, VGA or sound card like QEMU carries.
  - Devices sit at fixed memory addresses.
- virtio-block: a plain disk image as the root filesystem.
- virtio-pmem: newer, added in Firecracker 1.14.
  - The host maps an image file straight into guest memory.
  - The guest reads it like RAM.
  - With DAX, it skips the guest's page cache.
  - Many VMs share one read-only image. The host keeps one copy.
  - A density trick: a hundred VMs, one cached base image.
- virtio-net: a virtual NIC, backed by a TAP device on the host.
  - Networking is the orchestrator's job. You'll see ours in the demo.
- virtio-vsock: a private line between host and guest.
  - A socket, not a network. No IP, no routing, no firewall rules.
  - Host side is a Unix socket.
  - For agents, health checks and control messages.
  - Snapshots close open vsock connections. Listeners survive.
- Plus a serial console, just enough for boot logs.

Guest
- Firecracker loads the kernel directly. No bootloader, no firmware.
- The kernel starts whatever you name as init.
  - Demo /init: mount /proc and /sys, then exec Bun.
  - No systemd, no services, no login.
  - PID 1 is basically your app.
- Once init is "start my app", most of the OS is dead weight.

Land: a few devices and one process. That's why it's fast and dense.

Transition: "So how much of that guest do you really need?"

Sources:
- Firecracker docs: pmem.md, vsock.md, snapshotting/snapshot-support.md.
- CHANGELOG v1.14.0 (#5463): virtio-pmem.
- The demo pins Firecracker v1.18.0. Guest init is demo/guest/init.
-->

---

# Unikernels

Cleaning out the syscall junk drawer

A typical Linux kernel is general purpose

A microVM trims the hardware, but the guest kernel keeps its core

<v-click>

...but what if it was built for your app?

<div class="flex flex-col gap-1">
  <div class="flex items-center gap-2"><twemoji:wastebasket /> scheduler</div>
  <div class="flex items-center gap-2"><twemoji:wastebasket /> user/kernel boundary</div>
  <div class="flex items-center gap-2"><twemoji:wastebasket /> multi-process machinery</div>
  <div class="flex items-center gap-2"><twemoji:wastebasket /> device drivers</div>
  <div class="flex items-center gap-2"><twemoji:wastebasket /> network stack</div>
</div>

</v-click>

<!--
Zoom in on that guest row. microVM guest kernels are usually trimmed already.
- No PCI, ACPI, SCSI, USB, GPU or BIOS.
- Less disk. Faster startup.

[click] What if it was built for your app?
- Trim the scheduler.
- Trim the user/kernel boundary.
- Trim multi-process machinery.
- Trim device drivers.
- Trim the network stack.
-->

---

# Unikernels ⸱ collapsing the stack

Trimming shrinks the layers. A unikernel removes them.

<div class="stack-diagram stack-cols-3">
  <div class="stack-col">
    <div class="stack-title">Traditional VM</div>
    <div class="stack-layer">App</div>
    <div class="stack-layer">Shell, packages, services</div>
    <div class="stack-layer">Syscall boundary</div>
    <div class="stack-layer">General-purpose kernel</div>
    <div class="stack-layer">Hardware / vCPU</div>
  </div>
  <div class="stack-col">
    <div class="stack-title">Trimmed microVM</div>
    <div class="stack-layer">App</div>
    <div class="stack-layer">/init only</div>
    <div class="stack-layer">Syscall boundary</div>
    <div class="stack-layer">Trimmed kernel, virtio only</div>
    <div class="stack-layer">Hardware / vCPU</div>
  </div>
  <div class="stack-col">
    <div class="stack-title">Unikernel VM</div>
    <div class="stack-layer">App + the libraries it links</div>
    <div class="stack-layer">Hardware / vCPU</div>
  </div>
</div>

<!--
Left: a traditional VM.
- The app runs in userspace.
- It crosses a syscall boundary into a general-purpose kernel.
- Only then does it reach the hardware.

Middle: a trimmed microVM. What Firecracker guests usually run.
- Same layers, much thinner.
- /init starts the app. No shell, no package manager, no services.
- The kernel keeps only virtio drivers. No modules.
- The syscall boundary is still there.

Right: a unikernel.
- The app links only the libraries it needs.
- One image. One address space.
- No syscall boundary to cross.

Fewer layers isn't just tidier. Every removed boundary is a removed context switch.

A unikernel is the extreme. You don't have to go all the way.
- Trimming an ordinary Linux kernel already buys a lot.

Transition: "Here's what trimming is worth across 1,000 VMs."
-->

---

# 1,000 VMs means 1,000 kernels

RAM just to load the kernel, across 1,000 VMs

<div class="flex flex-col gap-5 mt-10 max-w-4xl">
<v-clicks>

<div class="grid grid-cols-[12rem_1fr] items-center gap-x-4">
  <div class="text-sm leading-tight">Ubuntu<br><span class="opacity-60">general purpose</span></div>
  <div class="flex items-center gap-3">
    <div class="h-7 rounded" style="width: 75%; background: var(--brand-red)"></div>
    <span class="whitespace-nowrap"><span class="font-700">59 GB</span> <span class="text-sm opacity-60">· 59 MB per VM</span></span>
  </div>
</div>

<div class="grid grid-cols-[12rem_1fr] items-center gap-x-4">
  <div class="text-sm leading-tight">Alpine<br><span class="opacity-60">tuned for VMs</span></div>
  <div class="flex items-center gap-3">
    <div class="h-7 rounded" style="width: 45.7%; background: var(--brand-yellow)"></div>
    <span class="whitespace-nowrap"><span class="font-700">36 GB</span> <span class="text-sm opacity-60">· 36 MB per VM</span></span>
  </div>
</div>

<div class="grid grid-cols-[12rem_1fr] items-center gap-x-4">
  <div class="text-sm leading-tight">Firecracker<br><span class="opacity-60">default guest kernel</span></div>
  <div class="flex items-center gap-3">
    <div class="h-7 rounded" style="width: 31.6%; background: color-mix(in srgb, currentColor 35%, transparent)"></div>
    <span class="whitespace-nowrap"><span class="font-700">25 GB</span> <span class="text-sm opacity-60">· 25 MB per VM</span></span>
  </div>
</div>

<div class="grid grid-cols-[12rem_1fr] items-center gap-x-4">
  <div class="text-sm leading-tight font-700">Prisma<br><span class="font-400 opacity-60">our guest kernel</span></div>
  <div class="flex items-center gap-3">
    <div class="h-7 rounded" style="width: 20.5%; background: var(--brand-blue)"></div>
    <span class="whitespace-nowrap"><span class="font-700">16 GB</span> <span class="text-sm opacity-60">· 16 MB per VM</span></span>
  </div>
</div>

</v-clicks>
</div>

<div class="mt-8 text-sm opacity-60">Ubuntu 6.17 generic · Alpine 6.18 linux-virt · Firecracker CI 6.18 · Prisma 6.18</div>

<!--
Every VM boots its own kernel into its own memory.
- The kernel file sits on disk once. Its memory is paid once per VM.
- Take 1,000 VMs on one host.

- [click] Ubuntu's general-purpose kernel.
  - 59 MB of RAM per VM, before it does anything.
  - 59 GB across 1,000 VMs.
- [click] Alpine's kernel, already tuned for VMs.
  - 36 MB per VM. 36 GB across 1,000.
- [click] Firecracker's default guest kernel. No modules at all.
  - 25 MB per VM. 25 GB across 1,000.
- [click] Ours, at Prisma. Firecracker's config, trimmed further.
  - 945 options built in, a third fewer than Firecracker's default.
  - 16 MB per VM. 16 GB across 1,000.
  - 3.7× less memory than Ubuntu. 43 GB back for every 1,000 VMs.

Land: every kernel feature you don't need costs RAM, once per VM.

That's what we run: trimmed Linux, not a unikernel.
- Everything from here on works with a normal Linux guest.
- The demo uses one.

Transition: "Let's see it running."

Caveats, if asked:
- An upper bound. Some platforms share identical kernel pages between VMs.
  - KSM deduplicates them. Restoring many VMs from one snapshot file shares them too.
- Ubuntu is conservative: it counts the core kernel only, before any modules load.
- Disk isn't the story: hosts keep one kernel file for every VM.

Per-VM measurements (x86_64, 3 Dec 2026). In memory = text + data + bss.
- Prisma `full` guest kernel 6.18.66 (prisma/habanero, `guest-kernel` flake package)
  - vmlinux: 19,030,360 bytes (18.1 MiB). Uncompressed.
  - text 10,785,175 + data 3,319,776 + bss 2,035,712 = 16,140,663 bytes (15.4 MiB).
  - 945 options built in, 1 as a module.
  - Config: Firecracker's microVM config + kernel/full.config + kernel/platform.config.
- Firecracker CI guest kernel 6.18.62 (build 20261125-454a9e84e707-0)
  - vmlinux: 27,942,928 bytes. Uncompressed, because Firecracker boots it directly.
  - text 16.9 + data 4.0 + bss 2.8 = 23.7 MiB.
  - Modules: none built. 1,391 options built in.
- Alpine linux-virt 6.18.66-r0
  - vmlinuz-virt: 12,669,952 bytes.
  - text 26.8 + data 6.0 + bss 1.5 = 34.3 MiB.
  - Modules: ~34 MiB on disk, 892 files. 1,675 options built in, 899 as modules.
- Ubuntu linux-image-unsigned 6.17.0-41-generic
  - vmlinuz: 17,002,688 bytes.
  - text 37.0 + data 14.9 + bss 4.4 = 56.3 MiB, before any module loads.
  - linux-modules: ~161 MiB on disk, 6,769 files. 3,299 options built in, 6,570 as modules.

Method:
- Memory = text + data + bss from `size`, after decompressing vmlinuz.
- Reference only: ELF PT_LOAD memsz runs 1–6% higher. Firecracker 23.9, Alpine 35.8, Ubuntu 59.9 MiB.
- Reference only: disk = kernel image + modules directory (du).
- Linux frees startup-only code after boot, so resident memory is somewhat lower. Not measured.

Math (decimal MB and GB, × 1,000 VMs):
- Prisma: 16,140,663 bytes = 16.1 MB → 16 GB.
- Firecracker: 23.7 MiB = 24.9 MB → 25 GB.
- Alpine: 34.3 MiB = 36.0 MB → 36 GB.
- Ubuntu: 56.3 MiB = 59.0 MB → 59 GB.
- Ratio: 59.0 ÷ 16.1 ≈ 3.7. Saving vs Ubuntu: 42.9 MB per VM → 43 GB.
- Prisma vs Firecracker: 1 − 16.1 ÷ 24.9 ≈ 35% less. 945 ÷ 1,391 ≈ 68% of the options.
- Bar widths: Ubuntu at 75%. Alpine 36.0 ÷ 59.0 × 75 ≈ 45.7%. Firecracker ≈ 31.6%. Prisma ≈ 20.5%.
-->

---
layout: section
---

# Demo

<img src="/qrcode_github.png" class="mx-auto h-48 rounded-lg" />

<div class="text-center mt-4">

[github.com/rtbenfield/talks-build-stuff-2026](https://github.com/rtbenfield/talks-build-stuff-2026)

</div>

---
clicks: 3
---

# What if scaling to zero didn't mean forgetting?

Snapshot the whole VM, memory and all

<div class="grid grid-cols-3 gap-12 mt-12">
<v-clicks>

<div class="flex flex-col rounded-lg border border-current/20 p-5">
  <div class="text-4xl"><twemoji:high-voltage /></div>
  <div class="text-2xl font-700 mt-3">Serve</div>
  <div class="text-lg mt-1">Memory lives in RAM</div>
  <div class="text-base opacity-60 mt-auto pt-4">like any process</div>
</div>

<div class="relative flex flex-col rounded-lg border border-current/20 p-5">
  <carbon:arrow-right class="absolute -left-10 top-1/2 -translate-y-1/2 text-2xl opacity-60" />
  <div class="text-4xl"><twemoji:zzz /></div>
  <div class="text-2xl font-700 mt-3">Sleep</div>
  <div class="text-lg mt-1">Memory saved to disk, process stopped</div>
  <div class="text-base opacity-60 mt-auto pt-4"><twemoji:package /> idle costs disk, not RAM</div>
</div>

<div class="relative flex flex-col rounded-lg border-2 p-5" style="border-color: var(--brand-blue)">
  <carbon:arrow-right class="absolute -left-10 top-1/2 -translate-y-1/2 text-2xl opacity-60" />
  <div class="text-4xl"><twemoji:alarm-clock /></div>
  <div class="text-2xl font-700 mt-3">Wake</div>
  <div class="text-lg mt-1">Memory restored from disk</div>
  <div class="text-base opacity-60 mt-auto pt-4"><twemoji:stopwatch /> no cold boot</div>
</div>

</v-clicks>
</div>

<!--
The idea the rest of the talk hangs on. Watch for these three steps in the demo.

- Containers scale to zero by deleting the workload.
- Its memory is gone. Coming back means starting from scratch.

- [click] Serve: memory lives in RAM, like any process.
- [click] Sleep: pause, write memory to a file, stop the process.
  - Nothing is left running.
  - An idle app costs disk, not RAM. The density dial.
- [click] Wake: start a new Firecracker process from that file.
  - No kernel boot. No app startup.
  - It continues from the exact instruction it paused at. The wake-time dial.

Land: snapshots improve density and wake time at once, without giving up isolation.

Transition: "Enough slides. Let's watch it happen."
- The recording plays on "A working orchestrator", two slides on.
-->

---
zoom: 1
---

# The app inside the VM

An ordinary server with in-memory state

<<< @/demo/guest/server.ts ts {all|4-5|15|16}

<!--
The entire workload inside the demo microVM. Nothing special about it.

- [click] Watch two things: a counter and a boot timestamp.
  - Both live in plain process memory. No database, no disk.
- [click] Each request increments the counter.
- [click] Each response reports both.
  - Remember what they did across kill and resume.
-->

---

# A working orchestrator

An HTTP proxy that routes to a scale-to-zero Firecracker microVM

<SlidevVideo autoplay autoreset="slide" muted playsinline aria-label="Terminal recording: cold boot, idle snapshot kills the firecracker process, resume restores memory in a fraction of the time with the request counter intact" class="dark:hidden h-90 mx-auto mt-4 rounded-lg shadow-lg">
  <source src="/firecracker-demo-light.webm" type="video/webm" />
</SlidevVideo>
<SlidevVideo autoplay autoreset="slide" muted playsinline aria-label="Terminal recording: cold boot, idle snapshot kills the firecracker process, resume restores memory in a fraction of the time with the request counter intact" class="hidden dark:block h-90 mx-auto mt-4 rounded-lg shadow-lg">
  <source src="/firecracker-demo-dark.webm" type="video/webm" />
</SlidevVideo>

<!--
The arc:
- Cold boot.
- Warm request.
- Idle: snapshot, then kill the VM process.
- pgrep proves it's gone.
- Resume from the memory snapshot, 15× faster.
- Counter and bootedAt intact.

Re-record from demo/:
- `vhs demo-light.tape` and `vhs demo-dark.tape`.
- Shared steps live in demo-steps.tape.
-->

---
zoom: 0.9
---

# A VM is just a process

No daemon, just a process per VM

<<< @/demo/src/firecracker.ts#spawn ts {all|6-9|10-11|13-22}

<!--
This is how every VM in the demo came to exist.

- [click] Bun.spawn on a plain binary. One firecracker process per VM.
- [click] The guest's serial console is just the process's stdout.
- [click] Poll until the API socket answers.
  - Firecracker is now running, but empty. No VM defined yet.
-->

---

# The control plane is just HTTP

Firecracker is orchestrated over a unix socket

<<< @/demo/src/firecracker.ts#fc-api ts {all|5}

<!--
- Boot, pause, snapshot, resume: all through this one function.
- No SDK. No client library.
- A REST API over a Unix socket.

- [click] The only unusual part: fetch pointed at a unix socket instead of a TCP port.
-->

---
zoom: 0.9
---

# Cold boot: a VM from five API calls

<<< @/demo/src/vm.ts#cold-boot ts {all|3|4-5|6-16|17|18|20-22}

<!--
This is the entire cold-boot path from the demo.

- [click] Spawn the firecracker process. It starts empty, no VM yet.
- [click] Tell it the shape: 1 vCPU, 256 MiB, and which kernel to boot.
- [click] Attach a root disk and a network interface.
- [click] InstanceStart boots the guest kernel.
- [click] Poll the guest's HTTP server until it answers.
- [click] That whole span is the cold-boot number you saw.
  - Kernel boot plus app startup.
-->

---
zoom: 0.9
---

# Scale to zero: pause, snapshot, kill

<<< @/demo/src/vm.ts#snapshot-and-stop ts {all|12|13-17|19-21}

<!--
After the idle timeout, the proxy retires the VM.

- [click] Pause the guest so memory stops changing.
- [click] One API call writes VM state and memory to two files on disk.
- [click] kill -9 the Firecracker process.
  - Nothing is left running.
  - Only the files on disk remain.
-->

---

# Resume: memory comes back from disk

The guest never knew it was gone

<<< @/demo/src/vm.ts#resume ts {all|3-11|9-10|12}

<!--
The next request takes this path instead of the cold boot.

- [click] Spawn a fresh Firecracker process. Load the snapshot.
  - No kernel boot. No app startup.
- [click] resume_vm: true — the guest continues from the exact instruction it paused at.
- [click] Same readiness poll as cold boot. Just much faster.

Why the counter kept counting and bootedAt never changed:
- The process didn't restart.
- Its memory came back from a file.
-->

---
layout: statement
clicks: 1
---

# Containers scale to zero by <span class="opacity-60">forgetting</span>.

<v-click>

# MicroVMs scale to zero by <span class="text-brand-blue-text">remembering</span>.

</v-click>

<!--
So here's the whole difference in one line.

Containers scale to zero by forgetting.

[click] MicroVMs scale to zero by remembering.

(Pause. Let it land.)

Transition: "That's one VM. What does it look like across a whole fleet?"
-->

---
layout: section
---

# In production

What this looks like at scale

---
---

# Who runs on this today

Not just functions anymore

<div class="grid grid-cols-2 gap-5 mt-8">
<v-clicks>

<div class="rounded-lg border border-current/20 p-5">
  <div class="text-xl font-700">AWS Lambda</div>
  <div class="opacity-70">Firecracker microVMs, built for exactly this. 15 trillion+ invocations a month.</div>
</div>

<div class="rounded-lg border border-current/20 p-5">
  <div class="text-xl font-700">Fly.io Machines</div>
  <div class="opacity-70">Firecracker microVMs you start, stop, and suspend through an API.</div>
</div>

<div class="rounded-lg border border-current/20 p-5">
  <div class="text-xl font-700">E2B</div>
  <div class="opacity-70">Sandboxes for AI agents. One Firecracker microVM each, paused with memory intact.</div>
</div>

<div class="rounded-lg border-2 p-5" style="border-color: var(--brand-blue)">
  <div class="text-xl font-700">Prisma Postgres + Compute</div>
  <div class="opacity-70">Databases and apps in microVMs on bare metal, snapshotted to standby when idle.</div>
</div>

</v-clicks>
</div>

<!--
Not hypothetical. In production at several platforms, each with its own take.

- [click] AWS Lambda: Firecracker was built for it.
  - 15 trillion+ invocations a month on microVMs.
- [click] Fly.io Machines: general-purpose Firecracker microVMs.
  - Start, stop and suspend through an API.
  - The closest thing to "VMs that scale to zero".
- [click] E2B: sandboxes where AI agents run code.
  - One Firecracker microVM per sandbox.
  - Pause saves memory as well as disk, by default.
  - On resume, the agent's processes carry on.
  - The Age of Agency, on this exact architecture.
- [click] Prisma Postgres and Prisma Compute: I work on these.
  - Databases and app servers, each in its own microVM.
  - Our own bare metal. Snapshotted to standby when idle.
  - Databases keep their cache through standby.
  - Client connections survive the snapshot and resume.

Functions, full apps, agent sandboxes, databases. All on the same building block.

Next few slides: the Prisma Postgres fleet.
- One reference example. Not the only way to build it.

Sources:
- AWS Lambda product page: 15T+ monthly invocations (June 2026).
- E2B docs, "Sandbox persistence": pause saves filesystem and memory by default.
- e2b-dev/infra README: Firecracker.
-->

---
layout: fact
---

# 250,000+

databases on about 20 servers

<div v-click="1" class="mt-8 text-2xl">A database for every resident of Europe's five smallest countries</div>

<div class="flex flex-wrap justify-center gap-3 mt-6 text-lg">
<v-clicks>

<div class="flex items-center gap-3 px-4 py-2 rounded-lg border border-current/20"><twemoji:flag-monaco /><div class="flex flex-col items-start leading-tight">Monaco<span class="text-sm opacity-60">39K people</span></div></div>
<div class="flex items-center gap-3 px-4 py-2 rounded-lg border border-current/20"><twemoji:flag-liechtenstein /><div class="flex flex-col items-start leading-tight">Liechtenstein<span class="text-sm opacity-60">40K people</span></div></div>
<div class="flex items-center gap-3 px-4 py-2 rounded-lg border border-current/20"><twemoji:flag-san-marino /><div class="flex flex-col items-start leading-tight">San Marino<span class="text-sm opacity-60">34K people</span></div></div>
<div class="flex items-center gap-3 px-4 py-2 rounded-lg border border-current/20"><twemoji:flag-andorra /><div class="flex flex-col items-start leading-tight">Andorra<span class="text-sm opacity-60">83K people</span></div></div>
<div class="flex items-center gap-3 px-4 py-2 rounded-lg border border-current/20"><twemoji:flag-vatican-city /><div class="flex flex-col items-start leading-tight">Vatican City<span class="text-sm opacity-60">&lt;1K people</span></div></div>
<div class="flex items-center gap-3 px-4 py-2 rounded-lg border-2" style="border-color: var(--brand-blue)"><twemoji:artist-palette /><div class="flex flex-col items-start leading-tight">Republic of Užupis<span class="text-sm opacity-60">~7K people</span></div></div>

</v-clicks>
</div>

<v-click>

<div class="mt-8 text-2xl">…and still <strong>dozens each</strong> for every person at Build Stuff</div>

</v-click>

::citation::
Prisma data · Populations: 2025 estimates

<!--
- One microVM fleet in production. Ours, so real numbers, rounded.
- Over a quarter of a million databases on about 20 servers.

- [click] A private database for every resident of Europe's five smallest countries. Monaco,
- [click] Liechtenstein,
- [click] San Marino,
- [click] Andorra,
- [click] and the Vatican.
- [click] Throw in the Republic of Užupis while you're at it.
- [click] And still dozens each for everyone at this conference.

Land: extreme density is possible today, in production.

"Smallest" means by population:
- Vatican City, San Marino, Monaco, Liechtenstein, Andorra.
- Malta is often called a microstate. At ~550k, it alone needs twice the fleet.
- Iceland (~390k) would be next.

Math:
- ~39k + 40k + 34k + 83k + 1k + 7k ≈ 204k.
- 250k leaves ~46k.
- ~40 per attendee at ~1,100 attendees.
-->

---
layout: fact
---

# 100×

more machines to keep every database ready on Kubernetes

<div class="flex items-end justify-center gap-20 mt-6 h-36">
  <div class="flex flex-col items-center justify-end h-full w-60">
    <div class="text-xl font-700 mb-2">2,200+ nodes</div>
    <div class="w-full flex-1 rounded-t-lg" style="background: var(--brand-red)"></div>
  </div>
  <div class="flex flex-col items-center justify-end h-full w-60">
    <div class="text-xl font-700 mb-2">~20 servers</div>
    <div class="w-full h-1 rounded-t-lg" style="background: var(--brand-blue)"></div>
  </div>
</div>
<div class="flex justify-center gap-20 mt-2 text-sm opacity-70">
  <div class="w-60">Kubernetes · 110 pods per node</div>
  <div class="w-60">Prisma Postgres · microVMs</div>
</div>

<div class="flex flex-col gap-1 mt-6 text-xl">
<v-clicks>

<div>More than one cluster: Kubernetes is tested up to <strong>150,000 pods</strong></div>
<div>Stacked up: <strong>over 100 m</strong>, most of the way up Europa Tower</div>

</v-clicks>
</div>

::citation::
Kubernetes docs, "Considerations for large clusters": tested limits, not hard caps

<!--
What would the same fleet take on Kubernetes?

- Kubernetes is tested and supported at up to 110 pods per node. That's the default.
- These are tested limits, not hard caps. Say so if anyone pushes; the steelman below covers it.
- Every database ready to answer means every database is a running pod.
- That's over 2,200 nodes. We use about 20 servers.

- [click] It's more than one cluster.
  - Kubernetes is tested up to 150,000 pods per cluster. Past that, you're running a fleet.
- [click] Stack 2,200 servers and you're over 100 metres up Europa Tower.
  - A few hundred metres down Konstitucijos Avenue from here.

Land: on Kubernetes, "always ready" means every idle database holds a pod and its memory. That gets expensive fast.

Steelman, if challenged:
- "The 110 limit is configurable."
  - Even at GKE's hard cap of 256 pods per node, it's nearly 1,000 nodes.
  - Still about 50×.
- "Why not scale idle databases to zero?"
  - Exactly. That's the next slide.
- "Big operators run much larger clusters."
  - True. GKE and EKS have announced clusters of tens of thousands of nodes, and most companies run fleets of clusters.
  - The limit that matters isn't the pod count. It's that an idle pod still holds its memory.
- "Just raise max-pods and buy huge machines."
  - Then RAM becomes the limit. 250,000 idle Postgres instances at even 64 MB each is about 16 TB of RAM.
  - That's around 30 machines of 512 GB, all spent on databases nobody is using.
  - With snapshots, an idle database's memory sits on disk. RAM only holds what's actually running: fewer than 1 in 50.
  - And 250+ tenants still share one kernel per node, which is a different isolation story from one VM each.
  - Turn it around: "That's exactly the point. On Kubernetes, idle costs RAM. Snapshots make idle cost disk."

Math:
- 250,000 ÷ 110 ≈ 2,273 nodes.
- 2,273 ÷ 20 ≈ 114. "100×" is conservative.
- 250,000 ÷ 256 ≈ 977 nodes ≈ 49×.
- Assumes 1U rack servers. 1U is 44.45 mm.
- 2,273 × 44.45 mm ≈ 101 m.
- Europa Tower: 129 m roof (CTBUH), so 78%.
- Wikipedia lists 148 m, so 68%. Both are "most of the way".
- Memory steelman: 250,000 × 64 MB = 16 TB. 16 TB ÷ 512 GB ≈ 31 machines. 64 MB is a conservative idle Postgres footprint (shared buffers plus a few backends).
-->

---
layout: fact
---

# 5× faster

our slowest wake-ups vs. Kubernetes' target for an empty pod

<div class="grid grid-cols-[13rem_1fr] items-center gap-x-4 gap-y-4 mx-auto mt-10 max-w-3xl text-left">
  <div class="text-sm leading-tight">Kubernetes target<br><span class="opacity-60">empty pod · 99th percentile</span></div>
  <div class="flex items-center gap-3">
    <div class="h-7 rounded" style="width: 85%; background: var(--brand-red)"></div>
    <span class="font-700">5 s</span>
  </div>

  <div class="text-sm leading-tight">Prisma Postgres, slowest<br><span class="opacity-60">memory intact · 99th percentile</span></div>
  <div class="flex items-center gap-3">
    <div class="h-7 rounded" style="width: 17%; background: var(--brand-blue)"></div>
    <span class="font-700">~1 s</span>
  </div>

  <div class="text-sm leading-tight">Prisma Postgres, typical<br><span class="opacity-60">memory intact · median</span></div>
  <div class="flex items-center gap-3">
    <div class="h-7 rounded" style="width: 3.4%; background: var(--brand-blue)"></div>
    <span class="font-700">&lt;0.2 s</span>
  </div>
</div>

<v-click>

<div class="flex items-center justify-center gap-3 mt-10 text-2xl"><twemoji:globe-showing-asia-australia /> <span>Back before a ping from Vilnius reaches <strong>Tokyo and returns</strong></span></div>

</v-click>

::citation::
Prisma data · Vilnius–Tokyo ping: WonderNetwork

<!--
What it looks like when scale-to-zero remembers.

- Our databases wake from standby with memory intact.
- Slowest one in a hundred: about a second.
- That's 5× faster than Kubernetes' target for an empty pod.
- A typical wake-up: under a fifth of a second.

[click] Everyone here has waited on a ping.
- A sleeping database wakes before a ping from this room to Tokyo comes back.

Land: scale-to-zero doesn't have to cost a cold start.

Transition: "We sat through one of theirs. Let's sit through one of ours."

Sources and caveats:
- Production canary: wake from standby, direct TCP, 7 days to Dec 2026.
  - Rounded: median under 200 ms, p99 about 1 s.
- The 5× compares p99 with p99.
- WonderNetwork, Vilnius to Tokyo: about 275 ms average round trip on 2 Dec 2026.
-->

---
layout: statement
clicks: 1
---

<script setup>
import { ref, watch } from 'vue'
import { onSlideLeave } from '@slidev/client'

/**
 * One row per startup path, all started by the same click.
 * Delays match the rounded figures on the "5× faster" slide.
 */
const rows = [
  { name: 'kubernetes · p99 target', idle: 'Scaled to zero', starting: 'ContainerCreating', ms: 5000, took: '5 s' },
  { name: 'prisma postgres · p99', idle: 'Standby', starting: 'Waking', ms: 1000, took: '~1 s' },
  { name: 'prisma postgres · median', idle: 'Standby', starting: 'Waking', ms: 200, took: '<0.2 s' },
]

const running = ref(rows.map(() => false))
let timers = []

function reset() {
  timers.forEach(clearTimeout)
  timers = []
  running.value = rows.map(() => false)
}

watch($clicks, (clicks) => {
  reset()
  if (clicks < 1) return
  timers = rows.map((row, i) => setTimeout(() => { running.value[i] = true }, row.ms))
})

onSlideLeave(reset)
</script>

<div class="inline-grid grid-cols-[auto_20ch_6ch] gap-x-12 gap-y-3 font-mono text-2xl text-left opacity-60">
  <span>NAME</span>
  <span>STATUS</span>
  <span>TOOK</span>
  <template v-for="(row, i) in rows" :key="row.name">
    <span>{{ row.name }}</span>
    <span v-if="running[i]">Running</span>
    <span v-else-if="$clicks >= 1" class="flex items-center gap-3"><svg-spinners:180-ring class="text-xl" /> {{ row.starting }}</span>
    <span v-else>{{ row.idle }}</span>
    <span>{{ running[i] ? row.took : '' }}</span>
  </template>
</div>

<!--
"We sat through one of theirs. Let's race them."

Set it up:
- Top row: an app on Kubernetes, scaled to zero. No pod left.
- Bottom two: Prisma Postgres on standby. Memory saved to disk.
- Middle row: our slowest one in a hundred.
- Bottom row: a typical wake-up.

[click] All three start together.
- Bottom row: Running before you finish blinking.
- Middle row: a second later.
- Kubernetes keeps spinning. Say nothing until it flips.

Then:
- "Both of ours were done. Memory intact, Postgres already running."
- "Kubernetes was still creating a container."
- "That's the snapshot-and-resume from the demo, across a quarter of a million databases."

Land: scale-to-zero can be instant. Kubernetes' version isn't.

Notes:
- Delays match the previous slide: 5 s, about 1 s, 0.2 s.
- Our median is under 0.2 s. The bottom row is slightly conservative.
- Back a click resets all three rows.
-->

---
layout: statement
clicks: 2
---

# What are you <br/> really paying for?

<div class="mt-10 text-3xl leading-relaxed">Pick one app. Compare the time it spent <strong class="text-brand-blue-text">working</strong><br/>with the time you <strong class="text-brand-red">paid</strong> for.</div>

<div v-click="1" class="flex items-center justify-center gap-6 mt-10 text-xl">
  <div class="rounded-lg border border-current/20 px-5 py-3"><twemoji:stopwatch /> requests × average response time</div>
  <span class="opacity-60">vs.</span>
  <div class="rounded-lg border border-current/20 px-5 py-3"><twemoji:coin /> hours on the bill</div>
</div>

<div v-click="2" class="mt-8 text-xl opacity-70">Keep-warm pings? Minimum instances? That's you paying for idle.</div>

<!--
What are you really paying for?
- Don't take my word for it. Check.

Pick one app. Compare the time it spent working with the time you paid for.
- You saw the squeeze on the made-up app. Do it on yours.

- [click] How to measure it, with metrics you already have:
  - Working time: requests per day × average response time.
  - Paid time: the instance-hours, or always-on hours, on your bill.
  - Divide one by the other.
- [click] Then count the workarounds:
  - Cron jobs that ping the app so it never sleeps.
  - Minimum instances set to 1. Provisioned concurrency.
  - Each one is you paying for idle so your users don't hit a cold start.

Land: most of you will find your app works a few minutes a day and you pay for all 24 hours.
- Now you know why, and what to ask your provider about.

Carry-over from the old questions slide, if there's time:
- Isolation: a shared kernel, a language sandbox, or a VM?
- Idle: kept running, deleted, or snapshotted?
- Choosing a provider is an architecture decision, not just a pricing one.
-->

---
layout: statement
clicks: 4
---

# Infrastructure for <br/> the Age of Agency

<div class="flex flex-col gap-4 mt-10 text-2xl">
<v-clicks>

<div>450,000 apps a year became <strong>450,000 projects every two days</strong></div>
<div>The next billion apps will be <strong>personal software</strong></div>
<div>Real apps with real data, used when their people need them</div>
<div>Idle should cost <strong>almost nothing</strong>. Waking up should go <strong>unnoticed</strong>.</div>

</v-clicks>
</div>

<!--
- We started with this year's theme: the Age of Agency.
- When anyone, or any agent, can build an app, where do those apps live?

- [click] Remember the opening: 450,000 apps a year became 450,000 projects every two days.
- [click] The next billion apps won't chase a billion users.
  - They'll be personal software, built for exactly the people who need them.
  - The booking system for your football club.
  - The tool that runs one small business.
  - The app a teacher builds for one classroom.
  - Software used to be too expensive for a small audience. Not anymore.
- [click] Real apps with real data. They deserve real isolation.
  - But they're used when their people need them.
  - So they're idle most of the time.
- [click] That world can't afford idle at €5 of every €6.
  - Idle should cost almost nothing.
  - Waking up should go unnoticed: no spinner, no timeout, no lost state.

That's the bet we've made with Prisma Postgres and Prisma Compute.

(Pause. Let it land. Then thank the audience.)

If asked:
- Scale: about 6 billion people online (ITU 2025). About 48 million developers (SlashData 2025).
- "Unnoticed": our median wake-up is under 200 ms.
  - A person takes 150–300 ms to react to something they see.
-->

---
layout: cover
---

# That's a wrap

<img src="/qrcode_github.png" class="mx-auto h-48 rounded-lg" />

<div class="text-center mt-4">

[github.com/rtbenfield/talks-build-stuff-2026](https://github.com/rtbenfield/talks-build-stuff-2026)

</div>
