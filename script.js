/* Trevor Kkaaya · portfolio
   Everything about the projects and skills lives in the lists below: edit them there. */

const ICONS = {
  route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
  compass: '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z"/>',
  cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
  film: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18M3 7.5h4M3 12h18M3 16.5h4M17 3v18M17 7.5h4M17 16.5h4"/>',
  cap: '<path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>'
};

const PROJECTS = [
  {
    id: "crimeradar",
    title: "CrimeRadar",
    kind: "Data engineering · Team of 3",
    icon: "route", tint: ["#fdeeee", "#d64545"],
    line: "Time-aware safe walking routes for Seattle. I built the data pipeline behind it.",
    nums: [["1.58M", "records"], ["98.3%", "late reports caught"], ["30", "data checks"]],
    meta: ["Nov – Dec 2026", "Team of 3", "My part: pipeline, warehouse, data checks, analysis"],
    problem: "Most crime maps count every report the same way and ignore the time of day. Our team set out to suggest walking routes that consider when crimes happen, and which ones actually matter to someone on foot.",
    did: [
      "Built an incremental Python pipeline over 1.58 million Seattle crime records. A 90-day rolling window plus a weekly full refresh catches 98.3% of reports that are filed late.",
      "Shaped the data into a 9-model dbt and DuckDB warehouse (bronze, silver, gold) with 30 automated data-quality checks and 14 pytest tests running in GitHub Actions.",
      "Cut each refresh from about 2 minutes to seconds by processing only changed records and storing a compact 229,000-row, ~10 MB Parquet file.",
      "Analyzed 77,000 reports and found 84% weren't relevant to pedestrian safety, so the app scores risk by activity (\"lenses\") instead of counting every crime equally."
    ],
    results: [["38%", "more pedestrian-related crime on weekend nights"], ["57% / 91%", "of reports filed within 1 day / 2 weeks"], ["6", "Tableau charts for our showcase poster"]],
    note: "Team result: in a 1,000-trip simulation on historical data, our recommended routes passed 36% fewer past crime locations for about 1.6 extra minutes of walking. A teammate built the routing engine and the app; I supplied the validated data behind them.",
    widget: "clock",
    stack: ["Python", "SQL", "dbt", "DuckDB", "Parquet", "pytest", "GitHub Actions", "Tableau"],
    links: [["View code", "https://github.com/Trevorkaaya21/crimeradar"]]
  },
  {
    id: "smarttravel",
    title: "Smart Travel",
    kind: "Full-stack AI app",
    icon: "compass", tint: ["#e8f3fd", "#2a7dd1"],
    line: "An AI trip planner that turns scattered research into one personalized plan.",
    nums: [["200+", "users"], ["70%", "faster repeat requests"], ["15 → 2 min", "deploys"]],
    meta: ["Aug 2025 – present", "Web, mobile and backend"],
    video: ["assets/smart-travel-demo.mp4", "assets/smart-travel-demo.jpg", "A 90-second walkthrough of Smart Travel: searching for places, the map, sorting and filters"],
    more: "Watch the demo",
    problem: "Planning a trip means jumping between maps, reviews and notes. Smart Travel brings it into one place and uses AI to suggest plans that fit you.",
    did: [
      "Built Fastify REST APIs that connect PostgreSQL, location services (Foursquare, Google Maps) and an LLM to create personalized itineraries for 200+ users.",
      "Made repeated requests 70% faster with caching, pagination and PostgreSQL indexing.",
      "Set up GitHub Actions to build and ship 2 Dockerized services automatically, taking deployments from 15 minutes to 2."
    ],
    results: [["200+", "users planning trips"], ["70%", "faster repeated API responses"], ["87%", "less time per deploy (15 → 2 min)"]],
    stack: ["TypeScript", "Next.js", "React Native", "Fastify", "PostgreSQL", "Docker", "GitHub Actions", "LLM APIs (Groq)"],
    links: [["View code", "https://github.com/Trevorkaaya21/smart-travel"], ["Try it live", "https://smart-travel-brown.vercel.app"]]
  },
  {
    id: "cifar",
    title: "CIFARCloud",
    kind: "Machine learning · AWS",
    icon: "cloud", tint: ["#efeafd", "#6d4ee0"],
    line: "An image classifier taken from a notebook to a live, serverless AWS API.",
    nums: [["87.63%", "accuracy"], ["5", "models compared"], ["89.9 ms", "avg response"]],
    meta: ["Dec 2025 – present", "Python · TensorFlow · AWS"],
    problem: "Most machine-learning projects stop in a notebook. I wanted to treat deployment, access, monitoring and speed as part of the product.",
    did: [
      "Compared 5 neural-network architectures on the 60,000-image CIFAR-10 dataset and fine-tuned MobileNetV2 to 87.63% accuracy.",
      "Moved the 2.42M-parameter model to a serverless AWS setup: a FastAPI app on SageMaker Serverless with S3 and IAM, so it runs on demand with no always-on server.",
      "Tracked 7 CloudWatch metrics and measured 89.9 ms average and 94.8 ms p95 warm response time over 10 requests."
    ],
    results: [["87.63%", "classification accuracy"], ["89.9 ms", "average warm response"], ["7", "CloudWatch metrics watched"]],
    widget: "flow",
    stack: ["Python", "TensorFlow", "Keras", "FastAPI", "SageMaker Serverless", "S3", "IAM", "CloudWatch"],
    links: [["View code", "https://github.com/Trevorkaaya21/CIFAR-10-neural-networks-comparisons"]]
  },
  {
    id: "moviematch",
    title: "Movie Match",
    kind: "Full-stack web app · Team of 3",
    icon: "film", tint: ["#fdf3e3", "#c98314"],
    line: "A movie discovery app: browse, like or pass, all from your own account.",
    nums: [["~40%", "faster API"], ["JWT", "sign-in"]],
    meta: ["Team of 3", "React · Node.js · MongoDB"],
    problem: "Picking a movie can take longer than watching one. Movie Match makes discovery quick: see a movie, like it or pass.",
    did: [
      "Built the app with a three-person team using React, Node.js, Express and MongoDB, with a web interface and a backend API.",
      "Added JWT-based sign-in and profile management, so people can edit or delete their profile.",
      "Made API responses about 40% faster with MongoDB indexing and caching."
    ],
    results: [["~40%", "faster API responses"], ["3", "person team"]],
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "REST APIs"],
    links: []
  },
  {
    id: "university",
    title: "University Management System",
    kind: "Java desktop app",
    icon: "cap", tint: ["#e8f6ee", "#2f9461"],
    line: "A Java app for student records, course enrollment and schedules.",
    nums: [["Java", ""], ["Swing", ""], ["OOP", ""]],
    meta: ["Java · Swing", "Report included"],
    image: ["assets/university.jpg", "The app's login window and student management screen"],
    problem: "Universities juggle students, courses and schedules. This app puts registration and course management in one simple desktop interface.",
    did: [
      "Built student registration, course enrollment, schedules and admin workflows in Java.",
      "Used object-oriented design to keep responsibilities separate, hash maps for fast account lookups and priority queues to organize enrollment.",
      "Designed an interactive Java Swing interface for moving between student and course information."
    ],
    stack: ["Java", "Swing", "Object-oriented design", "Data structures"],
    links: [["View code", "https://github.com/Trevorkaaya21/SimpleUniversityManagementSystem"], ["Read the report", "assets/Project Report-Trevor.pdf"]]
  }
];

// "Hiring for" picker: the order of projects for each role, and what to say about it
const ROLES = {
  all: { order: ["crimeradar", "smarttravel", "cifar", "moviematch", "university"],
    note: "Five projects across cloud, data, software and AI. Tap any card for the full story." },
  solutions: { order: ["cifar", "smarttravel", "crimeradar"],
    note: "<strong>For solutions and cloud roles:</strong> start with CIFARCloud's serverless AWS setup, then Smart Travel. I've also spent 4+ years on the customer side of tech, in support at Domino's and customer discovery at TD Bank." },
  data: { order: ["crimeradar", "cifar", "smarttravel"],
    note: "<strong>For data roles:</strong> start with CrimeRadar, a tested pipeline and warehouse over 1.58M records, with real findings from the data." },
  software: { order: ["smarttravel", "crimeradar", "cifar", "moviematch", "university"],
    note: "<strong>For software roles:</strong> start with Smart Travel (APIs, databases, CI/CD), then CrimeRadar's tested, automated pipeline." },
  ai: { order: ["cifar", "smarttravel", "crimeradar"],
    note: "<strong>For AI / ML roles:</strong> start with CIFARCloud, a model I took all the way to a live AWS endpoint, then Smart Travel's LLM features." }
};

const SKILLS = [
  ["Languages", ["Python", "Java", "SQL", "TypeScript", "JavaScript"]],
  ["Cloud & DevOps", ["AWS SageMaker", "S3 & IAM", "CloudWatch", "Docker", "GitHub Actions"]],
  ["Data", ["PostgreSQL", "MongoDB", "dbt", "DuckDB", "Parquet", "Tableau"]],
  ["Web & APIs", ["FastAPI", "Fastify", "Next.js", "React", "Node.js", "Express"]],
  ["AI / ML", ["TensorFlow", "Keras", "MobileNetV2", "LLM APIs"]],
  ["Working with people", ["Incident response", "Customer discovery", "Technical writing", "ServiceNow"]]
];

// where each skill was used: a project id, or a job
const JOBS = { dominos: "Domino's", tdbank: "TD Bank" };
const USED = {
  "Python": ["crimeradar", "cifar"], "Java": ["university"], "SQL": ["crimeradar", "dominos"],
  "TypeScript": ["smarttravel"], "JavaScript": ["moviematch", "smarttravel"],
  "AWS SageMaker": ["cifar"], "S3 & IAM": ["cifar"], "CloudWatch": ["cifar"], "Docker": ["smarttravel"],
  "GitHub Actions": ["smarttravel", "crimeradar"],
  "PostgreSQL": ["smarttravel"], "MongoDB": ["moviematch"], "dbt": ["crimeradar"], "DuckDB": ["crimeradar"],
  "Parquet": ["crimeradar"], "Tableau": ["crimeradar"],
  "FastAPI": ["cifar"], "Fastify": ["smarttravel"], "Next.js": ["smarttravel"], "React": ["moviematch", "smarttravel"],
  "Node.js": ["moviematch"], "Express": ["moviematch"],
  "TensorFlow": ["cifar"], "Keras": ["cifar"], "MobileNetV2": ["cifar"], "LLM APIs": ["smarttravel"],
  "Incident response": ["dominos"], "Customer discovery": ["tdbank"], "Technical writing": ["dominos", "crimeradar"],
  "ServiceNow": ["dominos"]
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const byId = Object.fromEntries(PROJECTS.map(p => [p.id, p]));
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const icon = p => `<span class="card-icon" style="background:${p.tint[0]};color:${p.tint[1]}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[p.icon]}</svg></span>`;

/* ---------- project cards ---------- */
const grid = $("#projectGrid");
grid.innerHTML = PROJECTS.map(p => `
  <article class="card" data-id="${p.id}" style="--tint:${p.tint[0]}">
    <div class="card-top">${icon(p)}<span class="card-kind">${esc(p.kind)}</span></div>
    <h3><button class="card-link" aria-haspopup="dialog">${esc(p.title)}</button></h3>
    <p class="card-line">${esc(p.line)}</p>
    <ul class="card-nums">${p.nums.map(([n, l]) => `<li><strong>${esc(n)}</strong> ${esc(l)}</li>`).join("")}</ul>
    <span class="card-more" aria-hidden="true">${p.video ? '<b class="play">▶</b> ' : ""}${esc(p.more || "See how I built it")} <i>→</i></span>
  </article>`).join("");

function showRole(role) {
  const { order, note } = ROLES[role];
  $("#roleNote").innerHTML = note;
  $$(".role-picker .chip").forEach(c => {
    const on = c.dataset.role === role;
    c.classList.toggle("is-on", on);
    c.setAttribute("aria-checked", on);
  });
  const cards = $$(".card", grid);
  cards.forEach(c => c.classList.add("is-hidden"));
  order.forEach((id, i) => {
    const c = cards.find(x => x.dataset.id === id);
    grid.appendChild(c);  // moves it into this role's order
    c.classList.remove("is-hidden", "is-entering", "is-featured");
    c.classList.toggle("is-featured", i === 0 && order.length % 3 === 2);
    const kind = $(".card-kind", c);
    const start = role !== "all" && i === 0;
    kind.textContent = start ? "★ Start here" : byId[id].kind;
    kind.classList.toggle("is-start", start);
    void c.offsetWidth;
    c.style.animationDelay = `${i * 60}ms`;
    c.classList.add("is-entering");
  });
}
$$(".role-picker .chip").forEach(c => c.addEventListener("click", () => showRole(c.dataset.role)));
showRole("all");
grid.addEventListener("click", e => {
  const card = e.target.closest(".card");
  if (card) openProject(card.dataset.id);
});

/* ---------- project details ---------- */
const modal = $("#modal");
const modalBody = $("#modalBody");

function openProject(id) {
  const p = byId[id];
  modalBody.innerHTML = `
    <div class="m-head">${icon(p)}<div><p class="m-kind">${esc(p.kind)}</p><h2 id="modalTitle">${esc(p.title)}</h2></div></div>
    <p class="m-line">${esc(p.line)}</p>
    <ul class="m-meta">${p.meta.map(m => `<li>${esc(m)}</li>`).join("")}</ul>
    ${p.video ? `<figure class="m-shot"><video controls playsinline preload="none" poster="${p.video[1]}" aria-label="${esc(p.video[2])}"><source src="${p.video[0]}" type="video/mp4" /></video>
      <figcaption>A 90-second walkthrough of the live app (no sound)</figcaption></figure>`
      : p.image ? `<figure class="m-shot"><img src="${p.image[0]}" alt="${esc(p.image[1])}" /></figure>` : ""}
    <div class="m-section"><h3>The problem</h3><p>${esc(p.problem)}</p></div>
    <div class="m-section"><h3>What I did</h3><ul>${p.did.map(d => `<li>${esc(d)}</li>`).join("")}</ul></div>
    ${p.results ? `<div class="m-section"><h3>Results</h3><div class="m-results">${p.results.map(([n, l]) => `<div><strong>${esc(n)}</strong><span>${esc(l)}</span></div>`).join("")}</div>
      ${p.note ? `<p class="m-note">${esc(p.note)}</p>` : ""}</div>` : ""}
    ${p.widget === "clock" ? clockWidget() : ""}
    ${p.widget === "flow" ? flowWidget() : ""}
    <div class="m-section"><h3>Built with</h3><div class="tags">${p.stack.map(s => `<span>${esc(s)}</span>`).join("")}</div></div>
    ${p.links.length ? `<div class="m-links">${p.links.map(([t, u], i) => `<a class="btn btn-small ${i ? "btn-ghost" : ""}" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)} ↗</a>`).join("")}</div>` : ""}`;
  if (p.widget === "clock") wireClock();
  if (p.widget === "flow") wireFlow();
  document.documentElement.style.overflow = "hidden";
  modal.showModal();
  modalBody.scrollTop = 0;
  $("#modalClose").focus();
}
modal.addEventListener("close", () => {
  document.documentElement.style.overflow = "";
  $$("video", modalBody).forEach(v => v.pause());  // closing the details stops the demo
});
$("#modalClose").addEventListener("click", () => modal.close());
modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });  // click outside the card

// CrimeRadar: the peak hour for each kind of crime (from the analysis)
const PEAKS = { Pedestrian: [20, "8 PM"], Parking: [18, "6 PM"], Burglary: [4, "4 AM"] };
function clockWidget() {
  return `<div class="m-section"><h3>Try it: when does each kind of crime peak?</h3>
    <div class="seg" role="radiogroup" aria-label="Kind of crime">${Object.keys(PEAKS).map((k, i) =>
      `<button role="radio" aria-checked="${!i}" class="${i ? "" : "is-on"}" data-k="${k}">${k}</button>`).join("")}</div>
    <div class="clock" aria-hidden="true"><div class="clock-ticks">${"<i></i>".repeat(24)}</div></div>
    <div class="clock-labels" aria-hidden="true"><span>12 AM</span><span>6 AM</span><span>12 PM</span><span>6 PM</span><span>12 AM</span></div>
    <p class="clock-say" id="clockSay" aria-live="polite"></p></div>`;
}
function wireClock() {
  const set = k => {
    const [h, label] = PEAKS[k];
    $$(".clock-ticks i", modalBody).forEach((t, i) => t.classList.toggle("is-peak", i === h));
    $$(".seg button", modalBody).forEach(b => { b.classList.toggle("is-on", b.dataset.k === k); b.setAttribute("aria-checked", b.dataset.k === k); });
    $("#clockSay").innerHTML = `<strong>${k}</strong>-related incidents peak around <strong>${label}</strong>. That's why the routes change with the time of day.`;
  };
  $$(".seg button", modalBody).forEach(b => b.addEventListener("click", () => set(b.dataset.k)));
  set("Pedestrian");
}

// CIFARCloud: how one request travels through the system
const FLOW = [
  ["Your image", "You send a photo to the API."],
  ["FastAPI app", "A small Python web app receives the image and gets it ready for the model."],
  ["SageMaker Serverless", "AWS starts the model only when a request arrives, so there's no server running all day."],
  ["Prediction", "The model answers with one of the 10 CIFAR-10 classes, like cat, ship or truck, in about 90 ms."],
  ["S3 + IAM", "Behind the scenes: the trained model lives in S3, and IAM controls who can reach it."],
  ["CloudWatch", "Behind the scenes: 7 metrics show speed, errors and usage, so problems are easy to spot."]
];
function flowWidget() {
  const step = (i) => `<button data-i="${i}">${FLOW[i][0]}</button>`;
  return `<div class="m-section"><h3>Try it: follow one request</h3>
    <div class="flow">${step(0)}<span class="flow-arrow">→</span>${step(1)}<span class="flow-arrow">→</span>${step(2)}<span class="flow-arrow">→</span>${step(3)}</div>
    <div class="flow" style="margin-top:8px"><span class="flow-arrow">+</span>${step(4)}${step(5)}</div>
    <p class="flow-say" id="flowSay" aria-live="polite"></p></div>`;
}
function wireFlow() {
  const set = i => {
    $$(".flow button", modalBody).forEach(b => b.classList.toggle("is-on", +b.dataset.i === i));
    $("#flowSay").textContent = FLOW[i][1];
  };
  $$(".flow button", modalBody).forEach(b => {
    b.addEventListener("click", () => set(+b.dataset.i));
    b.addEventListener("mouseenter", () => set(+b.dataset.i));
  });
  set(0);
}

/* ---------- skills: where did I use it? ---------- */
$("#skillGroups").innerHTML = SKILLS.map(([g, items]) => `
  <div class="skill-group reveal"><h3>${esc(g)}</h3><div>${items.map(s => `<button class="chip" data-skill="${esc(s)}">${esc(s)}</button>`).join("")}</div></div>`).join("");
const evidence = $("#evidence");
$("#skillGroups").addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  const skill = chip.dataset.skill;
  $$("#skillGroups .chip").forEach(c => c.classList.toggle("is-on", c === chip));
  const where = (USED[skill] || []).map(id => byId[id]
    ? `<button class="ev-link" data-project="${id}">${esc(byId[id].title)}</button>`
    : `<a class="ev-link" href="#experience" data-job="${id}">${esc(JOBS[id])}</a>`).join("");
  evidence.innerHTML = `<strong>${esc(skill)}</strong><span class="evidence-hint">used in</span>${where}`;
  evidence.classList.remove("flash"); void evidence.offsetWidth; evidence.classList.add("flash");
});
evidence.addEventListener("click", e => {
  const p = e.target.closest("[data-project]");
  if (p) openProject(p.dataset.project);
  const j = e.target.closest("[data-job]");
  if (j) {  // open that job's details
    const job = $$(".job").find(x => x.textContent.includes(JOBS[j.dataset.job]));
    if (job) $("details", job).open = true;
  }
});

/* ---------- counting numbers ---------- */
function countUp(el) {
  const to = +el.dataset.count, dec = +(el.dataset.decimals || 0);
  const pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
  if (reduceMotion) return;
  const t0 = performance.now(), dur = 1200;
  const tick = now => {
    const k = Math.min((now - t0) / dur, 1), eased = 1 - Math.pow(1 - k, 3);
    el.textContent = pre + (to * eased).toFixed(dec) + suf;
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---------- reveal on scroll ---------- */
const seen = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  en.target.classList.add("is-in");
  const n = $("[data-count]", en.target);
  if (n) countUp(n);
  seen.unobserve(en.target);
}), { threshold: .15, rootMargin: "0px 0px -6% 0px" });
$$(".reveal").forEach(el => seen.observe(el));

/* ---------- nav ---------- */
const nav = $("#nav");
const links = $$(".nav-links a");
const spied = ["projects", "experience", "skills", "education", "about", "contact"].map(id => document.getElementById(id));
function onScroll() {
  nav.classList.toggle("is-scrolled", scrollY > 8);
  // the section that crosses the upper third of the screen (the last one at the very bottom of the page)
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const current = atEnd ? spied.at(-1) : spied.filter(s => s.getBoundingClientRect().top < innerHeight * .35).at(-1);
  links.forEach(a => a.classList.toggle("is-active", !!current && a.hash === "#" + current.id));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

const menuBtn = $("#menuBtn"), navLinks = $("#navLinks");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
links.forEach(a => a.addEventListener("click", () => {
  navLinks.classList.remove("is-open");
  menuBtn.setAttribute("aria-expanded", false);
}));

/* ---------- little things ---------- */
const toast = $("#toast");
function say(text) {
  toast.textContent = text;
  toast.classList.add("is-on");
  clearTimeout(say.t);
  say.t = setTimeout(() => toast.classList.remove("is-on"), 2200);
}

$("#copyEmail").addEventListener("click", async e => {
  const email = e.currentTarget.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    $("#copyLabel").textContent = "Copied ✓";
    say(`Copied ${email}`);
    setTimeout(() => { $("#copyLabel").textContent = "Copy my email"; }, 2200);
  } catch {
    location.href = `mailto:${email}`;
  }
});

$("#photoStack").addEventListener("click", e => e.currentTarget.classList.toggle("is-swapped"));

// Manchester United title model. Scientific. Peer-reviewed by nobody.
const meterBtn = $("#meterBtn"), fill = $("#meterFill"), meterText = $("#meterText");
const verdicts = ["Title confidence: irrationally high 🔴", "Recalculated. Still irrationally high.", "The model refuses to go any lower. Glory, glory."];
let runs = 0;
meterBtn.addEventListener("click", () => {
  meterBtn.disabled = true;
  fill.style.transition = "none"; fill.style.width = "0"; void fill.offsetWidth; fill.style.transition = "";
  const steps = [["Checking the fixtures…", "30%"], ["Loading the GTA release date…", "72%"], [verdicts[runs++ % verdicts.length], "100%"]];
  steps.forEach(([text, w], i) => setTimeout(() => {
    meterText.textContent = text;
    fill.style.width = w;
    if (i === steps.length - 1) { meterBtn.disabled = false; meterBtn.textContent = "Run it again"; }
  }, reduceMotion ? 0 : i * 900));
});
