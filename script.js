const PASS = "102420";
const GROUPS = [
  [[135, 115], [185, 88], [240, 112], [278, 156], [218, 178], [185, 88]],
  [[635, 92], [692, 74], [748, 108], [786, 162], [726, 186], [682, 144]],
  [[335, 76], [405, 58], [450, 96], [495, 58], [565, 76]]
];
let timers = [];

function clearStoryTimers() {
  timers.forEach((t) => clearTimeout(t));
  timers = [];
}

function schedule(fn, ms) {
  timers.push(setTimeout(fn, ms));
}

function setSeasonClass(season) {
  document.body.classList.remove("season-rain", "season-autumn", "season-winter");
  if (season) document.body.classList.add(season);
}

function tryUnlock() {
  const val = document.getElementById("passInput").value.replace(/\s+/g, "");
  if (val === PASS) {
    document.getElementById("lockScreen").style.display = "none";
    document.getElementById("skyScreen").style.display = "block";
    const audio = document.getElementById("bgMusic");
    audio.play().then(() => {
      document.getElementById("audioBtn").textContent = "Pause Paraluman";
    }).catch(() => {});
    startStory();
  } else {
    document.getElementById("passError").textContent = "Not quite—try our birthday.";
  }
}

document.getElementById("unlockBtn").addEventListener("click", tryUnlock);
document.getElementById("passInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") tryUnlock();
});

function pickTheme(cls, btn) {
  const seasons = [...document.body.classList].filter((c) => c.startsWith("season-"));
  document.body.className = [cls, ...seasons].filter(Boolean).join(" ");
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
}

function toggleAudio() {
  const audio = document.getElementById("bgMusic");
  const btn = document.getElementById("audioBtn");
  if (audio.paused) {
    audio.play().catch(() => {});
    btn.textContent = "Pause Paraluman";
  } else {
    audio.pause();
    btn.textContent = "Play Paraluman";
  }
}

function setNarrative(tag, text) {
  const box = document.getElementById("narrativeBox");
  box.classList.remove("show");
  setTimeout(() => {
    document.getElementById("seasonTag").textContent = tag;
    document.getElementById("narrativeText").textContent = text;
    box.classList.add("show");
  }, 300);
}

function buildScenery() {
  const stars = document.getElementById("starField");
  const lines = document.getElementById("constellationLines");
  const nodes = document.getElementById("constellationNodes");
  const grass = document.getElementById("grassTufts");
  const rain = document.getElementById("rainLayer");
  const leaves = document.getElementById("leafLayer");
  const snow = document.getElementById("snowLayer");
  stars.innerHTML = lines.innerHTML = nodes.innerHTML = grass.innerHTML = "";
  rain.innerHTML = leaves.innerHTML = snow.innerHTML = "";

  for (let i = 0; i < 110; i++) {
    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", (Math.random() * 900).toFixed(1));
    c.setAttribute("cy", (Math.random() * 340).toFixed(1));
    c.setAttribute("r", (Math.random() * 1.8 + 0.6).toFixed(1));
    c.setAttribute("fill", "#fff9e8");
    c.setAttribute("opacity", (Math.random() * 0.7 + 0.25).toFixed(2));
    stars.appendChild(c);
  }

  let delay = 200;
  GROUPS.forEach((pts) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
      const len = Math.hypot(x2 - x1, y2 - y1);
      const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
      l.setAttribute("x1", x1); l.setAttribute("y1", y1);
      l.setAttribute("x2", x2); l.setAttribute("y2", y2);
      l.setAttribute("stroke", "#fff3cc"); l.setAttribute("stroke-width", "2.2");
      l.setAttribute("stroke-dasharray", len); l.setAttribute("stroke-dashoffset", len);
      l.style.transition = "stroke-dashoffset 0.8s ease";
      lines.appendChild(l);
      schedule(() => { l.setAttribute("stroke-dashoffset", "0"); }, delay);
      delay += 260;
    }
    pts.forEach(([cx, cy]) => {
      const n = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      n.setAttribute("cx", cx); n.setAttribute("cy", cy); n.setAttribute("r", "4.8");
      n.setAttribute("fill", "#fff"); n.setAttribute("stroke", "var(--accent)"); n.setAttribute("stroke-width", "2");
      nodes.appendChild(n);
    });
  });

  for (let i = 0; i < 40; i++) {
    const x = 40 + Math.random() * 820, y = 415 + Math.random() * 110, h = 10 + Math.random() * 14;
    const b = document.createElementNS("http://www.w3.org/2000/svg", "path");
    b.setAttribute("d", `M${x} ${y} Q${x - 5} ${y - h * 0.6} ${x - 2} ${y - h}`);
    b.setAttribute("fill", "none"); b.setAttribute("stroke", "var(--accent)"); b.setAttribute("opacity", "0.35");
    grass.appendChild(b);
  }

  // Moving rain streaks
  for (let i = 0; i < 65; i++) {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("class", "rain-drop");
    g.style.animationDelay = `${(-Math.random() * 1.2).toFixed(2)}s`;
    g.style.animationDuration = `${(0.65 + Math.random() * 0.45).toFixed(2)}s`;
    const x = Math.random() * 960, y = Math.random() * 360;
    const r = document.createElementNS("http://www.w3.org/2000/svg", "line");
    r.setAttribute("x1", x); r.setAttribute("y1", y);
    r.setAttribute("x2", x - 9); r.setAttribute("y2", y + 30);
    r.setAttribute("stroke", "#b7d8ff"); r.setAttribute("stroke-width", "1.6");
    r.setAttribute("opacity", "0.62");
    g.appendChild(r);
    rain.appendChild(g);
  }

  // Drifting autumn leaves
  for (let i = 0; i < 34; i++) {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("class", "leaf-piece");
    g.style.animationDelay = `${(-Math.random() * 5.5).toFixed(2)}s`;
    g.style.animationDuration = `${(4.5 + Math.random() * 3).toFixed(2)}s`;
    const x = Math.random() * 900, y = Math.random() * 260;
    const lf = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    lf.setAttribute("cx", x); lf.setAttribute("cy", y);
    lf.setAttribute("rx", "7.5"); lf.setAttribute("ry", "3.8");
    lf.setAttribute("fill", i % 3 === 0 ? "#f4a261" : i % 3 === 1 ? "#e76f51" : "#e9c46a");
    lf.setAttribute("opacity", "0.88");
    g.appendChild(lf);
    leaves.appendChild(g);
  }

  // Falling winter snow
  for (let i = 0; i < 75; i++) {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("class", "snow-flake");
    g.style.animationDelay = `${(-Math.random() * 6.5).toFixed(2)}s`;
    g.style.animationDuration = `${(5 + Math.random() * 3.5).toFixed(2)}s`;
    const s = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    s.setAttribute("cx", (Math.random() * 900).toFixed(1));
    s.setAttribute("cy", (Math.random() * 260).toFixed(1));
    s.setAttribute("r", (Math.random() * 2.8 + 1.3).toFixed(1));
    s.setAttribute("fill", "#f4f9ff");
    s.setAttribute("opacity", "0.82");
    g.appendChild(s);
    snow.appendChild(g);
  }
}

function startStory() {
  clearStoryTimers();
  const svg = document.getElementById("sceneSvg");
  const miguel = document.getElementById("miguelPos");
  const walkImg = document.getElementById("miguelWalkImg");
  const sitImg = document.getElementById("miguelSitImg");
  const bMicha = document.getElementById("bubbleMicha");
  const bMiguel = document.getElementById("bubbleMiguel");
  const box = document.getElementById("narrativeBox");
  const openBtn = document.getElementById("openLetterBtn");

  // Reset everything
  svg.classList.remove("is-elder");
  setSeasonClass("");
  document.getElementById("rainLayer").classList.remove("show");
  document.getElementById("leafLayer").classList.remove("show");
  document.getElementById("snowLayer").classList.remove("show");
  bMicha.classList.remove("show");
  bMiguel.classList.remove("show");
  box.classList.remove("show");
  openBtn.classList.remove("show");
  miguel.style.transition = "none";
  miguel.setAttribute("transform", "translate(120, 424)");
  walkImg.style.opacity = "1";
  sitImg.style.opacity = "0";

  buildScenery();

  // 1) Michaella asks
  schedule(() => { bMicha.classList.add("show"); }, 800);

  // 2) Miguel replies
  schedule(() => { bMiguel.classList.add("show"); }, 3400);

  // 3) Miguel walks over and sits down
  schedule(() => {
    bMicha.classList.remove("show");
    bMiguel.classList.remove("show");
    miguel.style.transition = "transform 4.6s cubic-bezier(0.22, 1, 0.36, 1)";
    miguel.setAttribute("transform", "translate(370, 424)");
  }, 6200);

  schedule(() => {
    walkImg.style.opacity = "0";
    sitImg.style.opacity = "1";
  }, 10600);

  // 4) Long October 24 Narrative
  schedule(() => {
    setNarrative(
      "October 24",
      "On October 24, you told me about the constellations—tracing invisible lines between distant lights as if the sky had been keeping secrets just for us. I sat there listening to every word, watching how bright your eyes looked when you talked about the stars. Somewhere between your laughter and the quiet glow of the night, I realized I didn't just want to learn the sky from you—I wanted to share every night beneath it with you. And when you finally said yes, it felt like every scattered star above us found its place and connected into our story."
    );
  }, 12200);

  // 5) Same spot promise
  schedule(() => {
    setNarrative(
      "Our Spot",
      "We promised we will sit right here in this exact same spot—the quiet patch of grass where we became official, where you became officially mine. Even if time rushes past us, even if the sky hides behind clouds or the nights turn heavy, this hill will always be where my heart comes home to you."
    );
  }, 25000);

  // 6) Seasons pass & they grow old together
  schedule(() => {
    setSeasonClass("season-rain");
    document.getElementById("rainLayer").classList.add("show");
    setNarrative("Through the Rain", "Even when the storms roll in and the stars disappear for a while, we stay.");
  }, 34500);

  schedule(() => {
    document.getElementById("rainLayer").classList.remove("show");
    setSeasonClass("season-autumn");
    document.getElementById("leafLayer").classList.add("show");
    svg.classList.add("is-elder");
    setNarrative("Through Every Season", "Years turn to silver, autumn leaves drift past, and we still sit side by side.");
  }, 41500);

  schedule(() => {
    document.getElementById("leafLayer").classList.remove("show");
    setSeasonClass("season-winter");
    document.getElementById("snowLayer").classList.add("show");
    setNarrative("Always Watching", "No matter how hard the season gets, we'll still be right here—waiting to see the constellations again.");
  }, 48500);

  // 7) Show button to open letter
  schedule(() => {
    document.getElementById("snowLayer").classList.remove("show");
    setSeasonClass("");
    openBtn.classList.add("show");
  }, 55500);
}

function openLetter() { document.getElementById("letterModal").classList.add("open"); }
function closeLetter() { document.getElementById("letterModal").classList.remove("open"); }
