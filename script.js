"use strict";

const $ = id => document.getElementById(id);

/* ============================================
   MUSIC
   ============================================ */
const music = $("bgMusic");
let musicStarted = false;

function startMusic() {
  if (musicStarted || !music) return;
  music.volume = 0.4;
  const p = music.play();
  if (p !== undefined) {
    p.then(() => { musicStarted = true; }).catch(() => {});
  } else {
    musicStarted = true;
  }
}

/* ============================================
   LETTERS
   ============================================ */
const firstLetter = `Meri Jaan,
Meri Kuchu Puchu,
Meri Dil Ki Dharkan,
Meri Zindagi,
Meri Jannat,
Meri Rooh,
Meri Muskan,
Meri Duniya,
Meri Sukoon,
Meri Khushi,
Mera Sab Kuch...

Aaj tumhara din hai. Main chahta hoon ke ye din tumhari zindagi ka sab se khoobsurat din bane.

Tumhari muskurahat, tumhari baatein, tumhari udaasi... sab kuch mujhe bohat pyaara hai.

Dil se Happy Birthday, meri jaan! 🎂

Allah tumhein hamesha khush rakhe, tumhari har dua qubool ho, aur tumhari zindagi mein kabhi koi kami na aaye.

Ab cake ki bari hai... chalo cake katein!`;

const endingLetter = `Meri Mafia,

Ye aakhri baat hai... dil se.

Main tumhein dekhta hoon, tumhari baatein sunta hoon, tumhari hansi dekhta hoon. Tumhari har choti si baat mujhe yaad rehti hai.

Tumhein shayad andaza nahi ke tum mere liye kya ho. Tum sirf ek naam nahi ho — tum meri aadat ho, meri zaroorat ho, meri khushi ho, mera sukoon ho.

Bas itna kehna hai: Hamesha khush raho. Allah tumhein duniya ki saari khushiyan de, tumhari muskan kabhi kam na ho.

Happy 19th Birthday, Meri Mafia! 🎂

Tumhara,
Apka piyara Faraz...`;

/* ============================================
   SCREEN + CONFETTI
   ============================================ */
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.add("hidden"));
  $(id).classList.remove("hidden");
  $(id).scrollTop = 0;
}

function confettiBurst(amount = 70) {
  const colors = ["#e0709a", "#e8c98a", "#ffffff", "#f2a3c0", "#c04a7a"];
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (2 + Math.random() * 2) + "s";
    piece.style.animationDelay = Math.random() * 0.5 + "s";
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
  }
}

/* ============================================
   BG CANVAS — stars + sparkles
   ============================================ */
const bgCanvas = $("bgCanvas");
const bgCtx = bgCanvas.getContext("2d", { alpha: true });
let bgStars = [];
let bgSparkles = [];
function resizeBg() {
  bgCanvas.width = innerWidth * devicePixelRatio;
  bgCanvas.height = innerHeight * devicePixelRatio;
  bgCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  bgStars = Array.from({ length: 70 }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 1.5 + 0.4,
    alpha: Math.random() * 0.5 + 0.2,
    speed: Math.random() * 0.02 + 0.008,
    phase: Math.random() * Math.PI * 2
  }));
  bgSparkles = Array.from({ length: 30 }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 2 + 0.8,
    speed: Math.random() * 0.4 + 0.15,
    sway: Math.random() * 1.2,
    phase: Math.random() * Math.PI * 2,
    color: ["#f2a3c0", "#e8c98a", "#ffffff"][Math.floor(Math.random() * 3)]
  }));
}
function animateBg() {
  bgCtx.clearRect(0, 0, innerWidth, innerHeight);
  /* Stars */
  bgStars.forEach(s => {
    s.phase += s.speed;
    const tw = 0.5 + Math.sin(s.phase) * 0.5;
    bgCtx.beginPath();
    bgCtx.fillStyle = `rgba(255, 230, 210, ${s.alpha * tw})`;
    bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    bgCtx.fill();
  });
  /* Sparkles */
  bgSparkles.forEach(p => {
    p.y -= p.speed;
    p.phase += 0.02;
    p.x += Math.sin(p.phase) * p.sway * 0.3;
    if (p.y < -10) { p.y = innerHeight + 10; p.x = Math.random() * innerWidth; }
    bgCtx.beginPath();
    bgCtx.fillStyle = p.color;
    bgCtx.globalAlpha = 0.55;
    bgCtx.shadowColor = p.color;
    bgCtx.shadowBlur = 10;
    bgCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    bgCtx.fill();
    bgCtx.shadowBlur = 0;
    bgCtx.globalAlpha = 1;
  });
  requestAnimationFrame(animateBg);
}

/* ============================================
   START -> INTRO
   ============================================ */
$("startBtn").addEventListener("click", () => {
  startMusic();
  confettiBurst(90);
  $("startScreen").classList.add("hidden");
  showScreen("intro");
  startCountdown();
});

let count = 5;
let countdownStarted = false;
function startCountdown() {
  if (countdownStarted) return;
  countdownStarted = true;
  const countdown = setInterval(() => {
    count--;
    if (count > 0) $("number").textContent = count;
    else {
      $("number").textContent = "❤️";
      clearInterval(countdown);
      setTimeout(() => { $("intro").classList.add("hidden"); startBalloonGame(); }, 550);
    }
  }, 1000);
}

/* ============================================
   BALLOONS — NAYE PATTERNED BALLOONS
   ============================================ */
const balloonCanvas = $("balloonCanvas");
const balloonCtx = balloonCanvas.getContext("2d", { alpha: true });
let balloons = [];
let popped = 0;
let gameStarted = false;
const TARGET_BALLOONS = 10;
const TOTAL_SPAWN = 45;
const balloonColors = ["#f2a3c0", "#ffffff", "#e0709a", "#f8c9d5", "#c04a7a", "#f5d6a8", "#e8c98a", "#f0b8c8", "#d96a8c"];

const balloonStartBtn = document.createElement("button");
balloonStartBtn.id = "balloonStartBtn";
balloonStartBtn.textContent = "START ❤️";
document.body.appendChild(balloonStartBtn);

function resizeBalloons() {
  balloonCanvas.width = innerWidth * devicePixelRatio;
  balloonCanvas.height = innerHeight * devicePixelRatio;
  balloonCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  drawBalloons();
}

function createBalloons() {
  balloons = [];
  for (let i = 0; i < TOTAL_SPAWN; i++) {
    balloons.push({
      x: 25 + Math.random() * (innerWidth - 50),
      y: -Math.random() * innerHeight * 1.5,
      radius: 20 + Math.random() * 9,
      color: balloonColors[i % balloonColors.length],
      pattern: i % 4, /* 0=plain, 1=dots, 2=stripes, 3=heart */
      speed: 1.1 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      popped: false
    });
  }
  drawBalloons();
}

function drawBalloon(b) {
  if (b.popped) return;
  const r = b.radius;

  /* Balloon body */
  balloonCtx.save();
  balloonCtx.beginPath();
  balloonCtx.ellipse(b.x, b.y, r * 0.78, r, 0, 0, Math.PI * 2);
  balloonCtx.fillStyle = b.color;
  balloonCtx.fill();

  /* Clip for pattern */
  balloonCtx.clip();

  /* Patterns */
  if (b.pattern === 1) {
    /* Polka dots */
    balloonCtx.fillStyle = "rgba(255,255,255,0.55)";
    for (let dx = -r; dx < r; dx += r * 0.5) {
      for (let dy = -r; dy < r; dy += r * 0.5) {
        if ((Math.round(dx / (r * 0.5)) + Math.round(dy / (r * 0.5))) % 2 === 0) {
          balloonCtx.beginPath();
          balloonCtx.arc(b.x + dx, b.y + dy, r * 0.1, 0, Math.PI * 2);
          balloonCtx.fill();
        }
      }
    }
  } else if (b.pattern === 2) {
    /* Diagonal stripes */
    balloonCtx.strokeStyle = "rgba(255,255,255,0.45)";
    balloonCtx.lineWidth = r * 0.12;
    for (let i = -2; i < 3; i++) {
      balloonCtx.beginPath();
      balloonCtx.moveTo(b.x - r, b.y + i * r * 0.45);
      balloonCtx.lineTo(b.x + r, b.y + i * r * 0.45 - r * 0.8);
      balloonCtx.stroke();
    }
  } else if (b.pattern === 3) {
    /* Heart pattern */
    balloonCtx.fillStyle = "rgba(255,255,255,0.55)";
    const hs = r * 0.18;
    balloonCtx.beginPath();
    balloonCtx.moveTo(b.x, b.y + hs * 0.3);
    balloonCtx.bezierCurveTo(b.x - hs, b.y - hs * 0.4, b.x - hs * 0.5, b.y - hs, b.x, b.y - hs * 0.4);
    balloonCtx.bezierCurveTo(b.x + hs * 0.5, b.y - hs, b.x + hs, b.y - hs * 0.4, b.x, b.y + hs * 0.3);
    balloonCtx.fill();
  }
  balloonCtx.restore();

  /* Highlight */
  balloonCtx.beginPath();
  balloonCtx.ellipse(b.x - r * 0.25, b.y - r * 0.3, r * 0.13, r * 0.27, -0.5, 0, Math.PI * 2);
  balloonCtx.fillStyle = "rgba(255,255,255,0.55)";
  balloonCtx.fill();

  /* Knot */
  balloonCtx.beginPath();
  balloonCtx.moveTo(b.x - 4, b.y + r * 0.92);
  balloonCtx.lineTo(b.x, b.y + r * 1.08);
  balloonCtx.lineTo(b.x + 4, b.y + r * 0.92);
  balloonCtx.fillStyle = b.color;
  balloonCtx.fill();

  /* Curly ribbon */
  balloonCtx.beginPath();
  balloonCtx.moveTo(b.x, b.y + r * 1.08);
  for (let i = 1; i <= 8; i++) {
    const t = i / 8;
    const rx = b.x + Math.sin(t * Math.PI * 3) * 6;
    const ry = b.y + r * 1.08 + t * r * 1.4;
    balloonCtx.lineTo(rx, ry);
  }
  balloonCtx.strokeStyle = "rgba(255,255,255,0.4)";
  balloonCtx.lineWidth = 1;
  balloonCtx.stroke();
}

function drawBalloons() {
  balloonCtx.clearRect(0, 0, innerWidth, innerHeight);
  balloons.forEach(drawBalloon);
}

function animateBalloons() {
  if (gameStarted) {
    balloons.forEach(b => {
      if (b.popped) return;
      b.y += b.speed;
      b.phase += 0.025;
      b.x += Math.sin(b.phase) * 0.55;
      if (b.y > innerHeight + b.radius * 2.5) {
        b.y = -b.radius * 2;
        b.x = 25 + Math.random() * (innerWidth - 50);
      }
      b.x = Math.max(b.radius, Math.min(innerWidth - b.radius, b.x));
    });
    drawBalloons();
  }
  requestAnimationFrame(animateBalloons);
}

function popBalloon(event) {
  if (!gameStarted) return;
  const rect = balloonCanvas.getBoundingClientRect();
  const x = event.clientX - rect.left, y = event.clientY - rect.top;
  for (let i = balloons.length - 1; i >= 0; i--) {
    const b = balloons[i];
    if (b.popped) continue;
    if (Math.hypot(x - b.x, y - b.y) < b.radius * 1.35) {
      b.popped = true;
      popped++;
      $("counter").textContent = `${popped} / ${TARGET_BALLOONS} COMPLETED`;
      $("bar").style.width = (popped / TARGET_BALLOONS * 100) + "%";
      confettiBurst(14);
      if (popped === TARGET_BALLOONS) {
        gameStarted = false;
        balloonCanvas.style.pointerEvents = "none";
        $("main").classList.remove("show");
        $("progress").classList.remove("show");
        setTimeout(() => { showScreen("finish"); confettiBurst(110); }, 500);
      }
      break;
    }
  }
}
balloonCanvas.addEventListener("pointerdown", popBalloon);

function startBalloonGame() {
  popped = 0;
  $("counter").textContent = `0 / ${TARGET_BALLOONS} COMPLETED`;
  $("bar").style.width = "0%";
  createBalloons();
  balloonCanvas.style.pointerEvents = "auto";
  balloonStartBtn.classList.add("show");
  $("main").classList.add("show");
  $("progress").classList.add("show");
}

balloonStartBtn.addEventListener("click", () => {
  balloonStartBtn.classList.remove("show");
  gameStarted = true;
});

/* ============================================
   BOW + ARROW + HEART TREE
   ============================================ */
const storyCanvas = $("storyCanvas");
const storyCtx = storyCanvas.getContext("2d");
let storyRunning = false;
let storyPhase = "aim";
let storyTime = 0;
let burstParts = [];
let fallingHearts = [];
let treeHearts = [];
let treeBranches = [];
let waveLevel = 0;
let treeCompleteTime = 0;

const target = { x: 0, y: 0, r: 42, popped: false };
const bow = { x: 0, y: 0, pulled: false, px: 0, py: 0 };
const arrow = { x: 0, y: 0, vx: 0, vy: 0, flying: false, angle: 0 };

function initStory() {
  storyCanvas.width = innerWidth * devicePixelRatio;
  storyCanvas.height = innerHeight * devicePixelRatio;
  storyCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);

  storyRunning = true;
  storyPhase = "aim";
  storyTime = 0;
  treeCompleteTime = 0;
  burstParts = [];
  fallingHearts = [];
  treeHearts = [];
  treeBranches = [];
  waveLevel = innerHeight + 100;

  target.x = innerWidth * 0.68;
  target.y = innerHeight * 0.30;
  target.r = Math.min(innerWidth, innerHeight) * 0.08;
  target.popped = false;

  bow.x = innerWidth * 0.20;
  bow.y = innerHeight * 0.62;
  bow.pulled = false;
  bow.px = 0;
  bow.py = 0;

  arrow.x = bow.x;
  arrow.y = bow.y;
  arrow.flying = false;

  buildHeartTree();
  generateFallingHearts();
  storyLoop();
}

/* ============================================
   HEART TREE
   ============================================ */
function buildHeartTree() {
  treeBranches = [];
  treeHearts = [];

  const W = innerWidth, H = innerHeight;
  const treeX = W * 0.68;
  const groundY = H * 0.86;
  const trunkH = H * 0.15;
  const canopyR = Math.min(W * 0.23, H * 0.27);
  const canopyCY = groundY - trunkH - canopyR * 0.85;

  let seed = 77;
  const rand = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;

  const heartColors = [
    "#e60000", "#ff1a1a", "#cc0000", "#ff3333",
    "#b30000", "#ff4d4d", "#d90000", "#ff6666", "#ff8080"
  ];

  const trunkTopX = treeX + 3;
  const trunkTopY = groundY - trunkH;
  treeBranches.push({
    x1: treeX, y1: groundY,
    x2: trunkTopX, y2: trunkTopY,
    cx: treeX - 5, cy: groundY - trunkH * 0.5,
    width: Math.max(10, W * 0.017),
    growStart: 0, growDur: 0.06
  });

  const branchCount = 26;
  for (let i = 0; i < branchCount; i++) {
    const t = i / branchCount;
    const angle = t * Math.PI * 2;
    const hx = 16 * Math.pow(Math.sin(angle), 3);
    const hy = -(13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle));
    const nx = hx / 16;
    const ny = hy / 16;

    const ex = treeX + nx * canopyR * 1.0;
    const ey = canopyCY + ny * canopyR * 1.0;

    const startT = 0.04 + rand() * 0.02;
    const midX = (trunkTopX + ex) / 2 + (rand() - 0.5) * 14;
    const midY = (trunkTopY + ey) / 2 + (rand() - 0.5) * 10;
    treeBranches.push({
      x1: trunkTopX, y1: trunkTopY, x2: ex, y2: ey,
      cx: midX, cy: midY,
      width: Math.max(2, W * 0.0055) * (0.7 + rand() * 0.5),
      growStart: startT, growDur: 0.055
    });

    for (let j = 0; j < 2; j++) {
      const tt = 0.35 + j * 0.3;
      const sx = trunkTopX + (ex - trunkTopX) * tt;
      const sy = trunkTopY + (ey - trunkTopY) * tt;
      const subAngle = (rand() - 0.5) * 1.2;
      const subLen = canopyR * (0.22 + rand() * 0.18);
      const ex2 = sx + Math.sin(subAngle + Math.atan2(ey - trunkTopY, ex - trunkTopX)) * subLen;
      const ey2 = sy - Math.cos(subAngle) * subLen * 0.7;
      treeBranches.push({
        x1: sx, y1: sy, x2: ex2, y2: ey2,
        cx: (sx + ex2) / 2 + (rand() - 0.5) * 8,
        cy: (sy + ey2) / 2,
        width: Math.max(1.2, W * 0.003),
        growStart: startT + 0.04 + j * 0.01, growDur: 0.045
      });
    }
  }

  for (let i = 0; i < 1400; i++) {
    const u = (rand() * 2 - 1) * 1.3;
    const v = (rand() * 2 - 1) * 1.3;
    const hx = u * 1.15;
    const hy = -v * 1.15 + 0.15;
    const eq = Math.pow(hx * hx + hy * hy - 0.58, 3) - hx * hx * hy * hy * hy;
    if (eq <= 0) {
      const px = treeX + u * canopyR * 0.92;
      const py = canopyCY + v * canopyR * 0.92;
      const heightFactor = (canopyCY + canopyR - py) / (canopyR * 2);

      const sv = rand();
      let size;
      if (sv > 0.90) size = 18 + rand() * 12;
      else if (sv > 0.68) size = 10 + rand() * 7;
      else size = 4 + rand() * 5;

      treeHearts.push({
        x: px, y: py,
        size: size,
        color: heartColors[Math.floor(rand() * heartColors.length)],
        phase: rand() * Math.PI * 2,
        appear: Math.max(0.03, Math.min(0.72, heightFactor * 0.42 + rand() * 0.14)),
        isFalling: false
      });
    }
  }

  for (let i = 0; i < 40; i++) {
    const angle = rand() * Math.PI * 2;
    const r = canopyR * (0.15 + rand() * 0.85);
    const px = treeX + Math.cos(angle) * r * 0.9;
    const py = canopyCY + Math.sin(angle) * r * 0.9 + canopyR * 0.55;
    treeHearts.push({
      x: px, y: py,
      size: 4 + rand() * 8,
      color: heartColors[Math.floor(rand() * heartColors.length)],
      phase: rand() * Math.PI * 2,
      appear: 0.45 + rand() * 0.3,
      isFalling: false
    });
  }
}

function generateFallingHearts() {
  fallingHearts = [];
  const W = innerWidth, H = innerHeight;
  const treeX = W * 0.68;
  const groundY = H * 0.86;
  const trunkH = H * 0.15;
  const canopyR = Math.min(W * 0.23, H * 0.27);
  const canopyCY = groundY - trunkH - canopyR * 0.85;

  const colors = ["#e60000", "#ff1a1a", "#cc0000", "#ff3333", "#b30000", "#ff4d4d"];

  for (let i = 0; i < 80; i++) {
    fallingHearts.push({
      x: treeX + (Math.random() - 0.5) * canopyR * 1.7,
      y: canopyCY + (Math.random() - 0.5) * canopyR * 1.3,
      size: 3 + Math.random() * 7,
      speed: 0.7 + Math.random() * 1.6,
      phase: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 1.4
    });
  }
}

function drawHeartShape(ctx, x, y, size, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, size * 0.38);
  ctx.bezierCurveTo(-size * 1.15, -size * 0.35, -size * 0.65, -size * 1.15, 0, -size * 0.48);
  ctx.bezierCurveTo(size * 0.65, -size * 1.15, size * 1.15, -size * 0.35, 0, size * 0.38);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-size * 0.3, -size * 0.34, size * 0.17, size * 0.27, -0.4, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.32)";
  ctx.fill();
  ctx.restore();
}

function spawnBurstParticles(x, y) {
  const colors = ["#e60000", "#ff1a1a", "#cc0000", "#ff3333", "#ffffff", "#ff4d4d", "#ff6666"];
  for (let i = 0; i < 160; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.5 + Math.random() * 9;
    burstParts.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 4 + Math.random() * 10,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    });
  }
}

/* ============================================
   BOW
   ============================================ */
function drawBow(ctx) {
  const bx = bow.x, by = bow.y;
  const pullX = bow.pulled ? bow.px : 0;
  const pullY = bow.pulled ? bow.py : 0;
  const scale = Math.min(innerWidth, innerHeight) * 0.0011;
  const s = Math.max(0.7, Math.min(1.15, scale));

  ctx.save();
  ctx.translate(bx, by);
  ctx.scale(s, s);

  const topTip = { x: -56, y: -80 };
  const botTip = { x: -56, y: 80 };
  const pullPoint = { x: pullX * 0.42 - 8, y: pullY * 0.42 };

  /* String */
  ctx.strokeStyle = "#e6c84f";
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(topTip.x, topTip.y);
  ctx.lineTo(pullPoint.x, pullPoint.y);
  ctx.lineTo(botTip.x, botTip.y);
  ctx.stroke();

  /* Wooden limbs */
  ctx.strokeStyle = "#8b5a2b";
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.moveTo(-56, -80);
  ctx.bezierCurveTo(-22, -86, 24, -64, 28, -22);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(-56, 80);
  ctx.bezierCurveTo(-22, 86, 24, 64, 28, 22);
  ctx.stroke();

  /* Wood grain lines */
  ctx.strokeStyle = "rgba(60, 35, 15, 0.4)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-50, -78);
  ctx.bezierCurveTo(-20, -82, 20, -62, 24, -24);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-50, 78);
  ctx.bezierCurveTo(-20, 82, 20, 62, 24, 24);
  ctx.stroke();

  /* Curled tips */
  ctx.lineWidth = 9;
  ctx.strokeStyle = "#a06a35";
  ctx.beginPath();
  ctx.arc(-56, -84, 8, Math.PI * 0.9, Math.PI * 2.3);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(-56, 84, 8, Math.PI * 0.7, Math.PI * 2.1, true);
  ctx.stroke();

  /* Gold highlight */
  ctx.strokeStyle = "rgba(255,215,120,0.55)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-52, -78);
  ctx.bezierCurveTo(-20, -84, 21, -62, 25, -22);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-52, 78);
  ctx.bezierCurveTo(-20, 84, 21, 62, 25, 22);
  ctx.stroke();

  /* Grip */
  ctx.strokeStyle = "#5a3414";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(22, -15);
  ctx.lineTo(22, 15);
  ctx.stroke();
  /* Grip wrap */
  ctx.strokeStyle = "rgba(200, 150, 80, 0.6)";
  ctx.lineWidth = 12;
  for (let i = -12; i <= 12; i += 6) {
    ctx.beginPath();
    ctx.moveTo(17, i);
    ctx.lineTo(27, i + 3);
    ctx.stroke();
  }

  ctx.restore();
}

/* ============================================
   ARROW — photo ke mutabiq
   ============================================ */
function drawRealArrow(ctx, x, y, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const scale = Math.min(innerWidth, innerHeight) * 0.0011;
  const s = Math.max(0.7, Math.min(1.15, scale));
  ctx.scale(s, s);

  /* Red shaft */
  ctx.strokeStyle = "#c8102e";
  ctx.lineWidth = 3.4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-46, 0);
  ctx.lineTo(36, 0);
  ctx.stroke();

  /* Golden leaf arrowhead */
  ctx.fillStyle = "#e8b923";
  ctx.beginPath();
  ctx.moveTo(36, 0);
  ctx.quadraticCurveTo(44, -9, 60, 0);
  ctx.quadraticCurveTo(44, 9, 36, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#b8860b";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(39, -1);
  ctx.quadraticCurveTo(46, -5, 54, -1);
  ctx.strokeStyle = "rgba(255,255,255,0.55)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  /* Black feathers */
  ctx.fillStyle = "#1a1a1a";
  ctx.beginPath();
  ctx.moveTo(-46, 0);
  ctx.quadraticCurveTo(-52, -6, -60, -8);
  ctx.quadraticCurveTo(-54, -2, -46, 0);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-46, 0);
  ctx.quadraticCurveTo(-52, 6, -60, 8);
  ctx.quadraticCurveTo(-54, 2, -46, 0);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#555";
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(-48, -1);
  ctx.lineTo(-58, -6);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-48, 1);
  ctx.lineTo(-58, 6);
  ctx.stroke();

  ctx.restore();
}

function drawGlossyHeart(ctx, x, y, r) {
  ctx.save();
  const glow = ctx.createRadialGradient(x, y, 4, x, y, r * 2.5);
  glow.addColorStop(0, "rgba(255,71,126,0.45)");
  glow.addColorStop(1, "rgba(255,71,126,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, r * 0.35);
  ctx.bezierCurveTo(-r * 1.05, -r * 0.4, -r * 0.65, -r * 1.15, 0, -r * 0.52);
  ctx.bezierCurveTo(r * 0.65, -r * 1.15, r * 1.05, -r * 0.4, 0, r * 0.35);
  ctx.closePath();

  const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 2, 0, 0, r * 1.2);
  grad.addColorStop(0, "#ff8ca5");
  grad.addColorStop(0.45, "#ff477e");
  grad.addColorStop(0.85, "#c9174a");
  grad.addColorStop(1, "#8a052c");
  ctx.fillStyle = grad;
  ctx.shadowColor = "rgba(255,71,126,0.6)";
  ctx.shadowBlur = 25;
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.beginPath();
  ctx.ellipse(-r * 0.28, -r * 0.32, r * 0.16, r * 0.28, -0.4, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.65)";
  ctx.fill();
  ctx.restore();
}

/* ============================================
   POINTER HANDLERS
   ============================================ */
storyCanvas.addEventListener("pointerdown", e => {
  if (!storyRunning || storyPhase !== "aim") return;
  const rect = storyCanvas.getBoundingClientRect();
  const px = e.clientX - rect.left, py = e.clientY - rect.top;
  if (px < innerWidth * 0.55) {
    bow.pulled = true;
    bow.px = px - bow.x;
    bow.py = py - bow.y;
  }
});

storyCanvas.addEventListener("pointermove", e => {
  if (!bow.pulled || storyPhase !== "aim") return;
  const rect = storyCanvas.getBoundingClientRect();
  const px = e.clientX - rect.left, py = e.clientY - rect.top;
  let dx = px - bow.x, dy = py - bow.y;
  const dist = Math.hypot(dx, dy);
  const maxPull = 110;
  if (dist > maxPull) { dx = (dx / dist) * maxPull; dy = (dy / dist) * maxPull; }
  bow.px = dx;
  bow.py = dy;
});

storyCanvas.addEventListener("pointerup", () => {
  if (!bow.pulled || storyPhase !== "aim") return;
  bow.pulled = false;
  const dist = Math.hypot(bow.px, bow.py);
  if (dist > 25) {
    const dirX = -bow.px;
    const dirY = -bow.py;
    const len = Math.hypot(dirX, dirY) || 1;
    const speed = 22;
    arrow.x = bow.x - 8;
    arrow.y = bow.y;
    arrow.vx = (dirX / len) * speed;
    arrow.vy = (dirY / len) * speed;
    arrow.flying = true;
    storyPhase = "flying";
  }
  bow.px = 0; bow.py = 0;
});

function storyLoop() {
  if (!storyRunning) return;
  storyTime++;
  storyCtx.clearRect(0, 0, innerWidth, innerHeight);

  if (storyPhase === "aim" || storyPhase === "flying" || storyPhase === "burstRed") {
    storyCtx.fillStyle = "#F5EFE7";
    storyCtx.fillRect(0, 0, innerWidth, innerHeight);
    drawAimScene();
  } else if (storyPhase === "wave") {
    drawWaveScene();
  } else if (storyPhase === "tree") {
    drawHeartTreeScene();
  }

  requestAnimationFrame(storyLoop);
}

function drawAimScene() {
  const W = innerWidth, H = innerHeight;

  storyCtx.save();
  storyCtx.font = `italic 400 ${Math.min(24, W * 0.05)}px 'DM Serif Display', serif`;
  storyCtx.textAlign = "center";
  storyCtx.fillStyle = "#8a3a52";
  storyCtx.fillText("a little something for you", W * 0.68, H * 0.16);
  storyCtx.restore();

  if (!target.popped) drawGlossyHeart(storyCtx, target.x, target.y, target.r);

  burstParts.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += 0.14;
    p.vx *= 0.985; p.vy *= 0.985;
    p.life -= 0.01;
    if (p.life > 0) drawHeartShape(storyCtx, p.x, p.y, p.size * p.life, p.color, Math.max(0, p.life));
  });
  burstParts = burstParts.filter(p => p.life > 0);

  drawBow(storyCtx);

  storyCtx.save();
  storyCtx.font = `500 ${Math.min(10, W * 0.024)}px 'Outfit', sans-serif`;
  storyCtx.textAlign = "center";
  storyCtx.fillStyle = "rgba(120, 60, 80, 0.7)";
  storyCtx.fillText("PULL & RELEASE", bow.x + 10, bow.y + 105);
  storyCtx.restore();

  if (storyPhase === "flying" && arrow.flying) {
    arrow.x += arrow.vx;
    arrow.y += arrow.vy;
    arrow.vy += 0.16;
    const ang = Math.atan2(arrow.vy, arrow.vx);
    drawRealArrow(storyCtx, arrow.x, arrow.y, ang);

    const dist = Math.hypot(arrow.x - target.x, arrow.y - target.y);
    if (dist < target.r * 1.2) {
      arrow.flying = false;
      target.popped = true;
      spawnBurstParticles(target.x, target.y);
      confettiBurst(60);
      storyPhase = "burstRed";
      storyTime = 0;

      setTimeout(() => {
        storyPhase = "wave";
      }, 1200);
    } else if (arrow.x > W + 100 || arrow.x < -100 || arrow.y > H + 100 || arrow.y < -100) {
      arrow.flying = false;
      arrow.x = bow.x - 8;
      arrow.y = bow.y;
      storyPhase = "aim";
    }
  } else if (storyPhase === "aim") {
    const pullX = bow.pulled ? bow.px : 0;
    const pullY = bow.pulled ? bow.py : 0;
    const ax = bow.x - 8 + pullX * 0.42;
    const ay = bow.y + pullY * 0.42;

    if (bow.pulled) {
      const dx = -pullX, dy = -pullY;
      const len = Math.hypot(dx, dy) || 1;
      storyCtx.save();
      storyCtx.strokeStyle = "rgba(255,71,126,0.55)";
      storyCtx.lineWidth = 2;
      storyCtx.setLineDash([8, 8]);
      storyCtx.beginPath();
      storyCtx.moveTo(ax, ay);
      storyCtx.lineTo(ax + (dx / len) * 220, ay + (dy / len) * 220);
      storyCtx.stroke();
      storyCtx.restore();
    }
    const ang = Math.atan2(target.y - ay, target.x - ax);
    drawRealArrow(storyCtx, ax, ay, ang);
  }

  if (storyPhase === "burstRed") {
    const p = Math.min(1, storyTime / 45);
    storyCtx.save();
    storyCtx.globalAlpha = p * 0.96;
    const grad = storyCtx.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, Math.hypot(W, H));
    grad.addColorStop(0, "#d81b60");
    grad.addColorStop(0.5, "#a20b42");
    grad.addColorStop(1, "#6b0528");
    storyCtx.fillStyle = grad;
    storyCtx.fillRect(0, 0, W, H);
    storyCtx.restore();

    storyCtx.save();
    storyCtx.globalAlpha = Math.min(1, Math.max(0, (storyTime - 20) / 25));
    storyCtx.textAlign = "center";
    storyCtx.textBaseline = "middle";
    storyCtx.fillStyle = "#ffffff";
    storyCtx.shadowColor = "rgba(0,0,0,0.4)";
    storyCtx.shadowBlur = 20;
    storyCtx.font = `italic 700 ${Math.min(56, W * 0.115)}px 'DM Serif Display', serif`;
    storyCtx.fillText("Happy", W / 2, H * 0.42);
    storyCtx.font = `italic 700 ${Math.min(64, W * 0.13)}px 'DM Serif Display', serif`;
    storyCtx.fillText("Birthday", W / 2, H * 0.56);
    storyCtx.restore();
  }
}

function drawWaveScene() {
  const W = innerWidth, H = innerHeight;
  storyTime++;

  const bgT = Math.min(1, storyTime / 45);
  storyCtx.fillStyle = `rgb(255, ${Math.round(250 - bgT * 4)}, ${Math.round(225 + bgT * 25)})`;
  storyCtx.fillRect(0, 0, W, H);

  const p = Math.min(1, storyTime / 70);
  waveLevel = H + 30 - p * (H + 150);

  storyCtx.save();
  storyCtx.beginPath();
  storyCtx.moveTo(0, H);
  storyCtx.lineTo(0, waveLevel);
  for (let x = 0; x <= W; x += 10) {
    const y = waveLevel + Math.sin(x * 0.025 + storyTime * 0.18) * 20 + Math.sin(x * 0.06) * 9;
    storyCtx.lineTo(x, y);
  }
  storyCtx.lineTo(W, H);
  storyCtx.closePath();
  storyCtx.fillStyle = "#FFF3C4";
  storyCtx.fill();

  storyCtx.strokeStyle = "rgba(255,255,255,0.95)";
  storyCtx.lineWidth = 5;
  storyCtx.beginPath();
  for (let x = 0; x <= W; x += 10) {
    const y = waveLevel + Math.sin(x * 0.025 + storyTime * 0.18) * 20 + Math.sin(x * 0.06) * 9;
    if (x === 0) storyCtx.moveTo(x, y);
    else storyCtx.lineTo(x, y);
  }
  storyCtx.stroke();
  storyCtx.restore();

  if (p >= 1) {
    storyPhase = "tree";
    storyTime = 0;
  }
}

/* ============================================
   HEART TREE SCENE
   ============================================ */
function drawHeartTreeScene() {
  const W = innerWidth, H = innerHeight;
  const treeX = W * 0.68;
  const groundY = H * 0.86;
  const trunkH = H * 0.15;
  const canopyR = Math.min(W * 0.23, H * 0.27);
  const canopyCY = groundY - trunkH - canopyR * 0.85;

  const trunkGrow = Math.min(1, storyTime / 24);
  const branchTime = Math.max(0, (storyTime - 8) / 42);
  const heartTime = Math.max(0, (storyTime - 32) / 58);

  const bgGrad = storyCtx.createLinearGradient(0, 0, 0, H);
  bgGrad.addColorStop(0, "#F2E9E4");
  bgGrad.addColorStop(0.7, "#F7F0EB");
  bgGrad.addColorStop(1, "#EDE3DC");
  storyCtx.fillStyle = bgGrad;
  storyCtx.fillRect(0, 0, W, H);

  storyCtx.save();
  storyCtx.beginPath();
  storyCtx.moveTo(0, H * 0.80);
  storyCtx.quadraticCurveTo(W * 0.25, H * 0.74, W * 0.5, H * 0.79);
  storyCtx.quadraticCurveTo(W * 0.78, H * 0.84, W, H * 0.78);
  storyCtx.lineTo(W, H);
  storyCtx.lineTo(0, H);
  storyCtx.closePath();
  storyCtx.fillStyle = "#F9F4EF";
  storyCtx.fill();
  storyCtx.restore();

  storyCtx.save();
  storyCtx.textAlign = "left";
  storyCtx.fillStyle = "#8a3a52";
  storyCtx.font = `italic 400 ${Math.min(14, W * 0.032)}px 'DM Serif Display', serif`;
  storyCtx.fillText("... make it count", W * 0.06, H * 0.52);

  storyCtx.fillStyle = "#B01A4A";
  storyCtx.font = `italic 600 ${Math.min(46, W * 0.098)}px 'Caveat', cursive`;
  storyCtx.fillText("Happy Birthday", W * 0.05, H * 0.60);

  storyCtx.fillStyle = "#8a3a52";
  storyCtx.font = `italic 400 ${Math.min(12, W * 0.028)}px 'DM Serif Display', serif`;
  storyCtx.fillText("... to a year that blooms", W * 0.06, H * 0.66);
  storyCtx.restore();

  storyCtx.save();
  storyCtx.strokeStyle = "#5a3a24";
  storyCtx.lineCap = "round";
  storyCtx.lineJoin = "round";

  treeBranches.forEach(br => {
    const localGrow = Math.max(0, Math.min(1, (branchTime - br.growStart) / br.growDur));
    if (localGrow <= 0) return;

    const ex = br.x1 + (br.x2 - br.x1) * localGrow;
    const ey = br.y1 + (br.y2 - br.y1) * localGrow;

    storyCtx.lineWidth = br.width * localGrow;
    storyCtx.beginPath();
    storyCtx.moveTo(br.x1, br.y1);
    storyCtx.quadraticCurveTo(br.cx, br.cy, ex, ey);
    storyCtx.stroke();
  });
  storyCtx.restore();

  if (heartTime > 0) {
    treeHearts.forEach(h => {
      if (heartTime > h.appear) {
        const local = Math.min(1, (heartTime - h.appear) / 0.10);
        const pulse = 1 + Math.sin(Date.now() * 0.003 + h.phase) * 0.05;
        const sz = h.size * local * pulse;
        drawHeartShape(storyCtx, h.x, h.y, sz, h.color, 0.97);
      }
    });
  }

  if (heartTime > 0.55) {
    fallingHearts.forEach(f => {
      if (heartTime < f.delay) return;
      f.y += f.speed;
      f.phase += 0.04;
      const fx = f.x + Math.sin(f.phase) * 12;
      drawHeartShape(storyCtx, fx, f.y, f.size, f.color, 0.9);
      if (f.y > groundY + 20) {
        f.y = canopyCY + (Math.random() - 0.5) * canopyR * 0.8;
        f.x = treeX + (Math.random() - 0.5) * canopyR * 1.2;
        f.delay = Math.random() * 0.6;
      }
    });
  }

  if (heartTime >= 1.0) {
    if (treeCompleteTime === 0) treeCompleteTime = storyTime;
    if (storyTime - treeCompleteTime >= 72) {
      storyRunning = false;
      setTimeout(() => showScreen("letterScreen"), 100);
    }
  }
}

/* ============================================
   ENVELOPE + TYPE TEXT
   ============================================ */
let firstOpened = false;
$("envelope").addEventListener("click", () => {
  if (firstOpened) return;
  firstOpened = true;
  $("envelope").classList.add("open");
  $("envelopeHint").textContent = "Ye raha tumhara chota sa message ❤️";
  setTimeout(() => {
    $("letterPaper").style.display = "block";
    setTimeout(() => {
      $("letterScreen").scrollTo({ top: 150, behavior: "smooth" });
    }, 150);
    typeText($("letterText"), firstLetter, $("letterSignature"), $("letterContinue"));
  }, 950);
});

function typeText(element, text, signature, button) {
  element.textContent = "";
  signature.style.display = "none";
  button.style.display = "none";
  let index = 0;
  function typeNext() {
    if (index < text.length) {
      element.textContent += text.charAt(index);
      const ch = text.charAt(index);
      index++;
      setTimeout(typeNext, ch === "\n" ? 110 : 26);
    } else {
      signature.style.display = "flex";
      button.style.display = "block";
      confettiBurst(22);
    }
  }
  typeNext();
}

$("continue").addEventListener("click", () => {
  showScreen("treeGameScreen");
  initStory();
});

$("letterContinue").addEventListener("click", () => {
  showScreen("cakeScreen");
  startCake();
});

let endingOpened = false;
$("endingEnvelope").addEventListener("click", () => {
  if (endingOpened) return;
  endingOpened = true;
  $("endingEnvelope").classList.add("open");
  $("endingEnvelopeHint").textContent = "Ye tumhare liye meri aakhri baat... ❤️";
  setTimeout(() => {
    $("endingLetterPaper").style.display = "block";
    setTimeout(() => {
      $("endingScreen").scrollTo({ top: 160, behavior: "smooth" });
    }, 150);
    typeText($("endingLetterText"), endingLetter, $("endingLetterSignature"), $("endingContinue"));
  }, 950);
});

$("endingContinue").addEventListener("click", () => {
  confettiBurst(160);
  $("endingContinue").textContent = "HAPPY BIRTHDAY MAFIA ❤️";
  $("endingContinue").disabled = true;
});

/* ============================================
   CAKE — NAYA DESIGN + PERFECT SLICE CUT
   Slice ab cake se hi nikalta hai, glitch nahi
   ============================================ */
const cakeCanvas = $("cakeCanvas");
const cakeCtx = cakeCanvas.getContext("2d", { alpha: true });
let cakeCut = false, cutting = false, cutStart = null, cutPath = [];
let knifeAngle = -35 * Math.PI / 180;
let sliceAnimating = false, sliceFallProgress = 0;
let cakeLayout = null;

function computeCakeLayout() {
  const cx = innerWidth / 2;
  const baseY = innerHeight * 0.70;
  const w1 = Math.min(innerWidth * 0.72, 360);
  const w2 = w1 * 0.70;
  const w3 = w1 * 0.44;
  const h1 = 78, h2 = 68, h3 = 58;
  cakeLayout = {
    cx, baseY, w1, w2, w3, h1, h2, h3,
    topY: baseY - h1 - h2 - h3,
    midY: baseY - h1 - h2,
    botY: baseY - h1
  };
}

function resizeCake() {
  cakeCanvas.width = innerWidth * devicePixelRatio;
  cakeCanvas.height = innerHeight * devicePixelRatio;
  cakeCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  computeCakeLayout();
  drawCake();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawTier(ctx, cx, topY, width, height, bodyTop, bodyBot, topColor, dripColor) {
  const half = width / 2;
  const ry = Math.max(14, width * 0.13);

  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, topY + height + 6, half * 1.04, ry * 0.85, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(60, 20, 35, 0.16)";
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - half, topY);
  ctx.lineTo(cx - half, topY + height);
  ctx.ellipse(cx, topY + height, half, ry, 0, Math.PI, 0, true);
  ctx.lineTo(cx + half, topY);
  ctx.closePath();
  const grad = ctx.createLinearGradient(cx - half, 0, cx + half, 0);
  grad.addColorStop(0, bodyBot);
  grad.addColorStop(0.2, bodyTop);
  grad.addColorStop(0.5, "#ffe4ec");
  grad.addColorStop(0.8, bodyTop);
  grad.addColorStop(1, bodyBot);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  ctx.ellipse(cx, topY, half, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = topColor;
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - half, topY);
  const dripCount = Math.max(7, Math.floor(width / 34));
  for (let i = 0; i <= dripCount; i++) {
    const t = i / dripCount;
    const x = cx - half + width * t;
    const dip = 12 + Math.abs(Math.sin(t * Math.PI * 5 + 1.2)) * 16 + Math.sin(t * 13) * 4;
    ctx.lineTo(x, topY + dip);
  }
  ctx.lineTo(cx + half, topY);
  ctx.closePath();
  ctx.fillStyle = dripColor;
  ctx.fill();
  ctx.restore();

  ctx.beginPath();
  ctx.ellipse(cx, topY + height, half, ry, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(120,40,60,0.28)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(cx, topY, half, ry, 0, 0, Math.PI);
  ctx.strokeStyle = "rgba(255,255,255,0.65)";
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawCurvedText(ctx, text, cx, y, maxWidth, fontSize) {
  ctx.save();
  ctx.font = `italic 700 ${fontSize}px 'DM Serif Display', serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff6e9";
  ctx.strokeStyle = "rgba(140, 40, 70, 0.75)";
  ctx.lineWidth = fontSize * 0.14;
  const radius = 560;
  const totalAngle = (maxWidth / radius) * 0.9;
  const start = -totalAngle / 2;
  const chars = [...text];
  const charWidths = chars.map(c => ctx.measureText(c).width);
  const total = charWidths.reduce((a, b) => a + b, 0);
  let angleCursor = start;
  chars.forEach((ch, i) => {
    const cw = charWidths[i];
    const a = angleCursor + (cw / total) * totalAngle;
    const px = cx + Math.sin(a) * radius;
    const py = y + (1 - Math.cos(a)) * radius * 0.16;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(a * 0.95);
    ctx.strokeText(ch, 0, 0);
    ctx.fillText(ch, 0, 0);
    ctx.restore();
    angleCursor += (cw / total) * totalAngle;
  });
  ctx.restore();
}

function drawCandle(ctx, x, y, lit) {
  ctx.fillStyle = "#fff4e0";
  roundRect(ctx, x - 6, y - 46, 12, 46, 4);
  ctx.fill();
  ctx.fillStyle = "#ff8aa3";
  for (let i = 0; i < 4; i++) ctx.fillRect(x - 6, y - 40 + i * 11, 12, 4);
  ctx.strokeStyle = "#4a2a2a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y - 46);
  ctx.lineTo(x, y - 53);
  ctx.stroke();
  if (lit) {
    const g = ctx.createRadialGradient(x, y - 66, 2, x, y - 66, 28);
    g.addColorStop(0, "rgba(255,200,80,0.75)");
    g.addColorStop(1, "rgba(255,200,80,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y - 66, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x, y - 84);
    ctx.quadraticCurveTo(x + 10, y - 62, x, y - 52);
    ctx.quadraticCurveTo(x - 10, y - 62, x, y - 84);
    ctx.fillStyle = "#ffb02e";
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x, y - 76);
    ctx.quadraticCurveTo(x + 5, y - 62, x, y - 56);
    ctx.quadraticCurveTo(x - 5, y - 62, x, y - 76);
    ctx.fillStyle = "#fff3b0";
    ctx.fill();
  } else {
    ctx.strokeStyle = "rgba(180,180,180,0.5)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y - 54);
    ctx.quadraticCurveTo(x + 6, y - 64, x - 2, y - 74);
    ctx.stroke();
  }
}

function drawCherry(ctx, x, y, r = 7) {
  ctx.strokeStyle = "#5a3a1a";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x + 4, y - r - 8, x + 8, y - r - 10);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  const grad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r);
  grad.addColorStop(0, "#ff6b8a");
  grad.addColorStop(0.6, "#c9174a");
  grad.addColorStop(1, "#7a0525");
  ctx.fillStyle = grad;
  ctx.fill();
}

function drawStrawberry(ctx, x, y, r = 8) {
  ctx.beginPath();
  ctx.moveTo(x, y + r * 1.2);
  ctx.bezierCurveTo(x - r * 1.2, y, x - r * 0.8, y - r, x, y - r * 0.6);
  ctx.bezierCurveTo(x + r * 0.8, y - r, x + r * 1.2, y, x, y + r * 1.2);
  ctx.closePath();
  ctx.fillStyle = "#d81b60";
  ctx.fill();
  ctx.fillStyle = "#fff0e8";
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(x + (i - 1.5) * 3, y - 1 + (i % 2) * 3, 1.1, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#4caf50";
  ctx.beginPath();
  ctx.ellipse(x, y - r * 0.9, 4, 2.5, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawPlate(ctx, cx, y, width) {
  const w = width * 1.22;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, y + 18, w / 2, 22, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(60, 20, 35, 0.22)";
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx, y + 10, w / 2, 19, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#c99a5a";
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx, y + 2, w / 2, 19, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#f3d9a4";
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx, y + 2, w / 2 - 10, 15, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#fff0d4";
  ctx.fill();
  ctx.restore();
}

/* ============================================
   SAHI WEDGE SLICE — cake se hi nikalta hai
   Koi rectangle nahi, koi glitch nahi.
   Wedge = cake center se front edge tak.
   ============================================ */
function drawCutWedge() {
  const L = cakeLayout;
  if (!L) return;

  /* Agar abhi cut ho raha hai ya ho chuka hai, wedge cake se missing dikhao */
  if (!cakeCut && !sliceAnimating) return;

  /* Knife ne jo side cut ki wo determine karo */
  const lx = cutPath.length > 0
    ? Math.max(L.cx - L.w1 * 0.5, Math.min(L.cx + L.w1 * 0.5, cutPath[0].x))
    : L.cx - L.w1 * 0.15;
  const rx = cutPath.length > 1
    ? Math.max(L.cx - L.w1 * 0.5, Math.min(L.cx + L.w1 * 0.5, cutPath[cutPath.length - 1].x))
    : L.cx + L.w1 * 0.15;

  /* Cut slice ko cake se nikalte hue dikhao (girte hue) */
  if (sliceFallProgress > 0) {
    const fall = sliceFallProgress;
    const apexX = L.cx;
    const apexY = L.topY - 5;
    const baseY = L.baseY + 20;

    cakeCtx.save();
    cakeCtx.globalAlpha = Math.max(0, 1 - fall * 0.7);

    const dir = (lx + rx) / 2 > L.cx ? 1 : -1;
    cakeCtx.translate(fall * 130 * dir, fall * 280);
    cakeCtx.rotate(fall * 0.5 * dir);

    /* Slice shape — cake jaisi 3-layer wedge */
    cakeCtx.beginPath();
    cakeCtx.moveTo(apexX, apexY);
    cakeCtx.lineTo(lx, baseY);
    cakeCtx.lineTo(rx, baseY);
    cakeCtx.closePath();

    const sliceGrad = cakeCtx.createLinearGradient(apexX, apexY, apexX, baseY);
    sliceGrad.addColorStop(0, "#fff5e8");
    sliceGrad.addColorStop(0.28, "#ffd1dc");
    sliceGrad.addColorStop(0.3, "#f2a9c0");
    sliceGrad.addColorStop(0.58, "#ffd1dc");
    sliceGrad.addColorStop(0.6, "#b85a78");
    sliceGrad.addColorStop(1, "#8a3550");
    cakeCtx.fillStyle = sliceGrad;
    cakeCtx.fill();

    cakeCtx.strokeStyle = "rgba(255, 230, 240, 0.95)";
    cakeCtx.lineWidth = 2.5;
    cakeCtx.stroke();

    cakeCtx.restore();
  }

  /* Cake ke andar missing wedge ka shadow */
  if (cakeCut) {
    cakeCtx.save();
    cakeCtx.beginPath();
    cakeCtx.moveTo(L.cx, L.topY);
    cakeCtx.lineTo(lx, L.baseY + 20);
    cakeCtx.lineTo(rx, L.baseY + 20);
    cakeCtx.closePath();
    cakeCtx.fillStyle = "rgba(50, 15, 25, 0.55)";
    cakeCtx.fill();
    cakeCtx.restore();
  }
}

function drawCake() {
  if (!cakeLayout) computeCakeLayout();
  const L = cakeLayout;
  cakeCtx.clearRect(0, 0, innerWidth, innerHeight);

  const bg = cakeCtx.createRadialGradient(L.cx, L.baseY - 60, 30, L.cx, L.baseY - 60, L.w1 * 1.6);
  bg.addColorStop(0, "rgba(255,240,235,0.7)");
  bg.addColorStop(1, "rgba(255,240,235,0)");
  cakeCtx.fillStyle = bg;
  cakeCtx.fillRect(0, 0, innerWidth, innerHeight);

  drawPlate(cakeCtx, L.cx, L.baseY + 22, L.w1);

  /* Bottom tier */
  drawTier(cakeCtx, L.cx, L.botY, L.w1, L.h1, "#f2a9c0", "#b85a78", "#fff5e8", "#fff5e8");

  drawCurvedText(cakeCtx, "HAPPY BIRTHDAY MAFIA", L.cx, L.botY + L.h1 * 0.58, L.w1 * 0.84, Math.min(24, L.w1 * 0.08));

  /* Middle tier */
  drawTier(cakeCtx, L.cx, L.midY, L.w2, L.h2, "#e88aa6", "#a5466a", "#fff5e8", "#ffe8d4");

  /* Top tier */
  drawTier(cakeCtx, L.cx, L.topY, L.w3, L.h3, "#d96a8c", "#8a3550", "#fff5e8", "#ffe8d4");

  /* Decorations */
  const cs = L.w3 * 0.36;
  drawCherry(cakeCtx, L.cx - cs, L.topY - 8, 7);
  drawCherry(cakeCtx, L.cx + cs, L.topY - 8, 7);

  drawStrawberry(cakeCtx, L.cx - L.w3 * 0.2, L.midY + 10, 8);
  drawStrawberry(cakeCtx, L.cx + L.w3 * 0.2, L.midY + 10, 8);
  drawStrawberry(cakeCtx, L.cx, L.botY + L.h1 * 0.35, 9);

  const cSp = L.w3 * 0.32;
  drawCandle(cakeCtx, L.cx - cSp, L.topY, !cakeCut);
  drawCandle(cakeCtx, L.cx, L.topY, !cakeCut);
  drawCandle(cakeCtx, L.cx + cSp, L.topY, !cakeCut);

  /* Wedge cut overlay (missing piece + falling slice) */
  if (sliceAnimating || cakeCut) drawCutWedge();
}

function startCake() {
  cakeCut = false; cutting = false; cutPath = [];
  sliceFallProgress = 0; sliceAnimating = false;
  $("cakeResult").classList.remove("show");
  $("cakeInstruction").style.display = "block";
  $("cakeInstruction").textContent = "Cake par finger rakho aur doosri side tak swipe karo ✨";
  $("knife").style.display = "none";
  resizeCake();
}

function placeKnife(x, y, angleRad) {
  const knife = $("knife");
  knife.style.display = "block";
  knife.style.left = (x - 21) + "px";
  knife.style.top = (y - 21) + "px";
  knife.style.transform = `rotate(${angleRad}rad)`;
}

cakeCanvas.addEventListener("pointerdown", event => {
  if (cakeCut || sliceAnimating) return;
  cutting = true;
  cutStart = { x: event.clientX, y: event.clientY };
  cutPath = [{ x: event.clientX, y: event.clientY }];
  placeKnife(event.clientX, event.clientY, knifeAngle);
});

cakeCanvas.addEventListener("pointermove", event => {
  if (!cutting) return;
  const prev = cutPath[cutPath.length - 1];
  const dx = event.clientX - prev.x, dy = event.clientY - prev.y;
  if (Math.hypot(dx, dy) > 2) {
    knifeAngle = Math.atan2(dy, dx) + Math.PI / 2;
    knifeAngle = knifeAngle * 0.5 - 0.55;
  }
  cutPath.push({ x: event.clientX, y: event.clientY });
  placeKnife(event.clientX, event.clientY, knifeAngle);
});

cakeCanvas.addEventListener("pointerup", event => {
  if (!cutting || cakeCut || sliceAnimating) return;
  cutting = false;
  const dx = event.clientX - cutStart.x, dy = event.clientY - cutStart.y;
  if (Math.hypot(dx, dy) < 100 || cutPath.length < 5) {
    $("knife").style.display = "none"; cutPath = []; drawCake(); return;
  }
  sliceAnimating = true; sliceFallProgress = 0;
  $("cakeInstruction").textContent = "Cake cut ho raha hai... 🔪";
  const finalX = event.clientX;
  const fadeKnife = () => {
    const k = $("knife");
    const cur = parseFloat(k.style.left) || finalX;
    const newX = cur + 7;
    k.style.left = newX + "px";
    k.style.opacity = Math.max(0, 1 - (newX - finalX) / 130);
    if (newX < finalX + 160) requestAnimationFrame(fadeKnife);
    else { k.style.display = "none"; k.style.opacity = "1"; }
  };
  requestAnimationFrame(fadeKnife);
  const startTime = performance.now();
  const cutDur = 400, fallDur = 900;
  function animateSlice(now) {
    const el = now - startTime;
    if (el < cutDur) {
      sliceFallProgress = 0;
    } else if (el < cutDur + fallDur) {
      const t = (el - cutDur) / fallDur;
      sliceFallProgress = t * t;
    } else {
      sliceAnimating = false; cakeCut = true; drawCake();
      $("cakeInstruction").textContent = "Cake cut ho gaya! ❤️";
      confettiBurst(120);
      setTimeout(() => $("cakeResult").classList.add("show"), 600);
      return;
    }
    drawCake();
    requestAnimationFrame(animateSlice);
  }
  requestAnimationFrame(animateSlice);
});

$("cakeContinue").addEventListener("click", () => {
  showScreen("endingScreen");
  confettiBurst(100);
});

window.addEventListener("resize", () => {
  resizeBg(); resizeBalloons();
  if (!$("cakeScreen").classList.contains("hidden")) resizeCake();
  if (storyRunning) {
    storyCanvas.width = innerWidth * devicePixelRatio;
    storyCanvas.height = innerHeight * devicePixelRatio;
    storyCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }
});

resizeBg();
resizeBalloons();
animateBg();
animateBalloons();
