const SECRET_PASSWORD = "102420";

const CONSTELLATIONS = [
  { points: [[135, 115], [185, 88], [240, 112], [278, 156], [218, 178], [185, 88]] },
  { points: [[635, 92], [692, 74], [748, 108], [786, 162], [726, 186], [682, 144]] },
  { points: [[335, 76], [405, 58], [450, 96], [495, 58], [565, 76]] }
];

let drawnSegments = [];

function getEls() {
  return {
    passInput: document.getElementById("passInput"),
    passError: document.getElementById("passError"),
    lockScreen: document.getElementById("lockScreen"),
    skyScreen: document.getElementById("skyScreen"),
    bgMusic: document.getElementById("bgMusic"),
    audioBtn: document.getElementById("audioBtn"),
    letterModal: document.getElementById("letterModal")
  };
}

function unlock() {
  const { passInput, passError, lockScreen, skyScreen, bgMusic, audioBtn } = getEls();
  if (!passInput || !lockScreen || !skyScreen) return;

  const entered = passInput.value.replace(/\s+/g, "");
  if (entered === SECRET_PASSWORD) {
    if (passError) passError.textContent = "";
    lockScreen.classList.remove("active");
    lockScreen.style.display = "none";
    skyScreen.classList.add("active");
    skyScreen.style.display = "flex";

    buildScene();
    playConstellationSequence();

    if (bgMusic) {
      bgMusic.play().then(() => {
        if (audioBtn) audioBtn.textContent = "Pause Paraluman";
      }).catch(() => {});
    }
  } else if (passError) {
    passError.textContent = "Not quite—try our passkey again.";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const { passInput, bgMusic, audioBtn, letterModal } = getEls();
  const unlockBtn = document.getElementById("unlockBtn");
  const replayBtn = document.getElementById("replayBtn");
  const letterTrigger = document.getElementById("letterTrigger");
  const closeLetter = document.getElementById("closeLetter");

  if (unlockBtn) unlockBtn.addEventListener("click", unlock);
  if (passInput) {
    passInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") unlock();
    });
  }

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.body.className = chip.dataset.theme;
      document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
    });
  });

  if (audioBtn && bgMusic) {
    audioBtn.addEventListener("click", () => {
      if (bgMusic.paused) {
        bgMusic.play().catch(() => {});
        audioBtn.textContent = "Pause Paraluman";
      } else {
        bgMusic.pause();
        audioBtn.textContent = "Play Paraluman";
      }
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      buildScene();
      playConstellationSequence();
    });
  }

  const openLetter = () => {
    if (!letterModal) return;
    letterModal.classList.add("open");
    letterModal.setAttribute("aria-hidden", "false");
  };
  const hideLetter = () => {
    if (!letterModal) return;
    letterModal.classList.remove("open");
    letterModal.setAttribute("aria-hidden", "true");
  };

  if (letterTrigger) {
    letterTrigger.addEventListener("click", openLetter);
    letterTrigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") openLetter();
    });
  }
  if (closeLetter) closeLetter.addEventListener("click", hideLetter);
  if (letterModal) {
    letterModal.addEventListener("click", (e) => {
      if (e.target === letterModal) hideLetter();
    });
  }
});

function buildScene() {
  const starField = document.getElementById("starField");
  const linesGroup = document.getElementById("constellationLines");
  const nodesGroup = document.getElementById("constellationNodes");
  const grassTufts = document.getElementById("grassTufts");
  if (!starField || !linesGroup || !nodesGroup || !grassTufts) return;

  starField.innerHTML = "";
  linesGroup.innerHTML = "";
  nodesGroup.innerHTML = "";
  grassTufts.innerHTML = "";
  drawnSegments = [];

  for (let i = 0; i < 110; i++) {
    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", (Math.random() * 900).toFixed(1));
    c.setAttribute("cy", (Math.random() * 340).toFixed(1));
    c.setAttribute("r", (Math.random() * 1.9 + 0.6).toFixed(1));
    c.setAttribute("fill", "#fff9e8");
    c.setAttribute("opacity", (Math.random() * 0.7 + 0.25).toFixed(2));
    starField.appendChild(c);
  }

  CONSTELLATIONS.forEach((group) => {
    for (let i = 0; i < group.points.length - 1; i++) {
      const [x1, y1] = group.points[i];
      const [x2, y2] = group.points[i + 1];
      const len = Math.hypot(x2 - x1, y2 - y1);

      const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", x1);
      line.setAttribute("y1", y1);
      line.setAttribute("x2", x2);
      line.setAttribute("y2", y2);
      line.setAttribute("stroke", "#fff3cc");
      line.setAttribute("stroke-width", "2.2");
      line.setAttribute("stroke-dasharray", len.toFixed(1));
      line.setAttribute("stroke-dashoffset", len.toFixed(1));
      line.style.transition = "stroke-dashoffset 0.7s ease";
      linesGroup.appendChild(line);
      drawnSegments.push({ line, len });
    }

    group.points.forEach(([cx, cy]) => {
      const star = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      star.setAttribute("cx", cx);
      star.setAttribute("cy", cy);
      star.setAttribute("r", "4.8");
      star.setAttribute("fill", "#ffffff");
      star.setAttribute("stroke", "var(--accent)");
      star.setAttribute("stroke-width", "2");
      nodesGroup.appendChild(star);
    });
  });

  for (let i = 0; i < 42; i++) {
    const x = 35 + Math.random() * 830;
    const y = 415 + Math.random() * 115;
    const h = 10 + Math.random() * 14;
    const blade = document.createElementNS("http://www.w3.org/2000/svg", "path");
    blade.setAttribute("d", `M${x} ${y} Q${x - 5} ${y - h * 0.6} ${x - 2} ${y - h}`);
    blade.setAttribute("fill", "none");
    blade.setAttribute("stroke", "var(--accent)");
    blade.setAttribute("stroke-width", "1.4");
    blade.setAttribute("opacity", "0.35");
    grassTufts.appendChild(blade);
  }
}

function playConstellationSequence() {
  drawnSegments.forEach(({ line, len }, idx) => {
    setTimeout(() => {
      line.setAttribute("stroke-dashoffset", "0");
    }, 260 + idx * 240);
  });

  const streak = document.getElementById("shootingStar");
  if (streak && streak.animate) {
    streak.animate(
      [
        { opacity: 0, transform: "translate(0,0)" },
        { opacity: 1, offset: 0.25 },
        { opacity: 0, transform: "translate(260px,130px)" }
      ],
      { duration: 1500, delay: 1400, easing: "ease-out" }
    );
  }
}