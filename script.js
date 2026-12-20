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
   LETTERS TEXT — BILKUL ALAG
   ============================================ */
const firstLetter = `Meri Mafia, ❤️

Sab se pehle to bohat bohat happy birthday! 🥳

Pata hai, aaj ka din tumhare liye khaas hai, lekin mere liye bhi kam special nahi. Kyun ke aaj us insan ka birthday hai jiski khushi mere liye bohat maayne rakhti hai. ❤️

Madam G, aaj bas itna kehna hai ke hamesha apni pyari si muskurahat ke saath rehna. Aur haan, aaj ke din koi nakhre nahi... cake ka sab se bara piece tumhara! 😂🎂

Abhi to surprise shuru hua hai. Aagay bhi tumhare liye kuch khaas rakha hai.

Chalo, ab cake ki taraf chalte hain! ❤️`;

const endingLetter = `Meri Mafia, ❤️

Ye aakhri letter hai... aur shayad dil ki sab se gehri baat. 🥺

Kaash aaj main tumhare paas hota... tumhare saamne baith kar tumhara birthday celebrate karta, tumhein ye surprise apne haathon se dikhata aur tumhari khushi apni aankhon se dekhta. 🥺

Lekin kya karoon, main aa nahi sakta. Meri kuch majbooriyan hain. Faasla zaroor hai, magar meri feelings mein koi kami nahi.

Mafia, tum mere liye sirf ek dost nahi ho. Tum woh shakhs ho jiske liye mere dil mein bohat khaas jagah hai. Main tumse bohat pyaar karta hoon, aur shayad lafzon mein kabhi poori tarah bata bhi na sakoon ke tum mere liye kitni ahmiyat rakhti ho. ❤️

Tumhein shayad andaza bhi nahi ke maine ye website kitne pyaar, kitni mehnat aur kitne shoq se banayi hai. Iska har page banate waqt meri bas ek hi khwahish thi: tum ise dekho aur tumhare chehre par khushi aa jaye.

Kaash ye surprise screen ke bajaye main tumhare saamne khud lekar aa pata. Lekin filhaal meri taraf se ye choti si koshish qabool kar lena. 🥺❤️

Umeed hai tumhein acha laga hoga. Allah tumhari zindagi ko khushiyon, sukoon aur kamyabi se bhar de.

Happy 19th Birthday, Mafia! ❤️🎂

Tumhara,

Apka piyara Faraz... 💗`;

/* ============================================
   SCREEN + CONFETTI + PARTICLES
   ============================================ */
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.add("hidden"));
  $(id).classList.remove("hidden");
  $(id).scrollTop = 0;
}

function confettiBurst(amount = 70) {
  const colors = ["#ff477e", "#ffd166", "#ffffff", "#e7a1ff", "#ff8c69"];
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

const particleCanvas = $("particles");
const particleCtx = particleCanvas.getContext("2d", { alpha: true });
let particles = [];
function resizeParticles() {
  particleCanvas.width = innerWidth * devicePixelRatio;
  particleCanvas.height = innerHeight * devicePixelRatio;
  particleCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  particles = Array.from({ length: 40 }, () => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: Math.random() * 2 + 0.5, speed: Math.random() * 0.5 + 0.15,
    alpha: Math.random() * 0.6 + 0.2
  }));
}
function animateParticles() {
  particleCtx.clearRect(0, 0, innerWidth, innerHeight);
  particles.forEach(p => {
    p.y -= p.speed;
    if (p.y < -5) { p.y = innerHeight + 5; p.x = Math.random() * innerWidth; }
    particleCtx.beginPath();
    particleCtx.fillStyle = `rgba(255,220,235,${p.alpha})`;
    particleCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    particleCtx.fill();
  });
  requestAnimationFrame(animateParticles);
}

function fireworks() {
  const bursts = [];
  for (let b = 0; b < 6; b++) {
    const x = Math.random() * innerWidth;
    const y = Math.random() * innerHeight * 0.6;
    const colors = ["#ff8cac", "#ffd166", "#ffffff", "#ff477e"];
    for (let i = 0; i < 22; i++) {
      const angle = Math.PI * 2 * i / 22;
      const speed = 1.5 + Math.random() * 3;
      bursts.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 55, color: colors[b % colors.length] });
    }
  }
  function draw() {
    bursts.forEach(p => {
      if (p.life <= 0) return;
      p.x += p.vx; p.y += p.vy; p.vy += 0.025; p.life--;
      particleCtx.globalAlpha = p.life / 55;
      particleCtx.fillStyle = p.color;
      particleCtx.beginPath();
      particleCtx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      particleCtx.fill();
    });
    particleCtx.globalAlpha = 1;
    if (bursts.some(p => p.life > 0)) requestAnimationFrame(draw);
  }
  draw();
}

/* ============================================
   START BUTTON -> MUSIC + INTRO
   ============================================ */
$("startBtn").addEventListener("click", () => {
  startMusic();
  confettiBurst(80);
  $("startScreen").classList.add("hidden");
  showScreen("intro");
  startCountdown();
});

/* 5 SECOND INTRO */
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
      setTimeout(() => { $("intro").classList.add("hidden"); startBalloonGame(); }, 500);
    }
  }, 1000);
}

/* ============================================
   BALLOON GAME — 10 COLLECT
   ============================================ */
const balloonCanvas = $("balloonCanvas");
const balloonCtx = balloonCanvas.getContext("2d", { alpha: true });
let balloons = [];
let popped = 0;
let gameStarted = false;
const TARGET_BALLOONS = 10;
const TOTAL_SPAWN = 45;
const balloonColors = ["#ffb5ca", "#ffffff", "#e94b73", "#ffd1dc", "#ff6b91", "#f5c5a5", "#ffd166", "#e7a1ff", "#ff8c69"];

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
  balloonCtx.beginPath();
  balloonCtx.ellipse(b.x, b.y, r * 0.78, r, 0, 0, Math.PI * 2);
  balloonCtx.fillStyle = b.color;
  balloonCtx.fill();
  balloonCtx.beginPath();
  balloonCtx.ellipse(b.x - r * 0.25, b.y - r * 0.3, r * 0.13, r * 0.27, -0.5, 0, Math.PI * 2);
  balloonCtx.fillStyle = "rgba(255,255,255,0.55)";
  balloonCtx.fill();
  balloonCtx.beginPath();
  balloonCtx.moveTo(b.x - 5, b.y + r * 0.9);
  balloonCtx.lineTo(b.x, b.y + r * 1.12);
  balloonCtx.lineTo(b.x + 5, b.y + r * 0.9);
  balloonCtx.fillStyle = b.color;
  balloonCtx.fill();
  balloonCtx.beginPath();
  balloonCtx.moveTo(b.x, b.y + r * 1.1);
  balloonCtx.quadraticCurveTo(b.x + 10, b.y + r * 1.5, b.x, b.y + r * 2.1);
  balloonCtx.strokeStyle = "rgba(255,255,255,0.5)";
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
      confettiBurst(12);
      if (popped === TARGET_BALLOONS) {
        gameStarted = false;
        balloonCanvas.style.pointerEvents = "none";
        $("main").classList.remove("show");
        $("progress").classList.remove("show");
        setTimeout(() => { showScreen("finish"); confettiBurst(100); }, 500);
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
   SLINGSHOT + HEART BURST + WAVE + FAST TREE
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
const sling = { x: 0, y: 0, pulled: false, px: 0, py: 0 };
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

  sling.x = innerWidth * 0.18;
  sling.y = innerHeight * 0.74;
  sling.pulled = false;
  sling.px = 0;
  sling.py = 0;

  arrow.x = sling.x;
  arrow.y = sling.y - 10;
  arrow.flying = false;

  buildTreeStructure();
  generateFallingHearts();
  storyLoop();
}

function buildTreeStructure() {
  treeBranches = [];
  treeHearts = [];

  const W = innerWidth, H = innerHeight;
  const treeX = W * 0.72;
  const baseY = H * 0.86;
  const trunkH = H * 0.30;

  const colors = ["#ff477e", "#ff6b91", "#e85d8e", "#f8c9d5", "#ffd166", "#a80f50", "#ffb5ca", "#ff8c69", "#ffd1dc", "#ffffff", "#e94b73", "#ffb703"];

  let seed = 12;
  const rand = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;

  const trunkTopY = baseY - trunkH * 0.45;
  treeBranches.push({
    x1: treeX, y1: baseY,
    x2: treeX, y2: trunkTopY,
    cx: treeX, cy: baseY - trunkH * 0.22,
    width: Math.max(7, W * 0.011),
    growStart: 0, growDur: 0.1,
    isTrunk: true
  });

  function growBranch(x, y, angle, len, depth, startGrow) {
    const clampedAngle = Math.max(-1.3, Math.min(1.3, angle));
    const ex = x + Math.sin(clampedAngle) * len;
    const ey = y - Math.cos(clampedAngle) * len;

    treeBranches.push({
      x1: x, y1: y, x2: ex, y2: ey,
      cx: (x + ex) / 2 + Math.sin(clampedAngle) * len * 0.06,
      cy: (y + ey) / 2,
      width: Math.max(1.8, W * 0.006) * (1 - depth * 0.16),
      growStart: startGrow,
      growDur: 0.09
    });

    const heartCount = depth >= 2 ? 7 : 4;
    for (let i = 0; i < heartCount; i++) {
      const t = 0.2 + rand() * 0.85;
      treeHearts.push({
        x: x + (ex - x) * t + (rand() - 0.5) * 12,
        y: y + (ey - y) * t + (rand() - 0.5) * 12,
        size: 4 + rand() * 10,
        color: colors[Math.floor(rand() * colors.length)],
        phase: rand() * Math.PI * 2,
        appear: startGrow + t * 0.12 + rand() * 0.08
      });
    }

    if (depth < 4 && len > H * 0.025) {
      const sub = startGrow + 0.06;
      growBranch(ex, ey, clampedAngle - 0.38, len * 0.72, depth + 1, sub);
      growBranch(ex, ey, clampedAngle + 0.38, len * 0.72, depth + 1, sub);
      if (depth < 2) {
        growBranch(ex, ey, clampedAngle - 0.7, len * 0.55, depth + 1, sub + 0.025);
        growBranch(ex, ey, clampedAngle + 0.7, len * 0.55, depth + 1, sub + 0.025);
      }
    }
  }

  growBranch(treeX, trunkTopY, 0, trunkH * 0.45, 1, 0.05);
  growBranch(treeX, trunkTopY, -0.45, trunkH * 0.42, 1, 0.05);
  growBranch(treeX, trunkTopY, 0.45, trunkH * 0.42, 1, 0.05);
  growBranch(treeX, trunkTopY, -0.85, trunkH * 0.36, 1, 0.07);
  growBranch(treeX, trunkTopY, 0.85, trunkH * 0.36, 1, 0.07);

  const cx = treeX;
  const cy = baseY - trunkH * 1.45;
  const scale = Math.min(W, H) * 0.22;

  for (let i = 0; i < 420; i++) {
    const u = (rand() * 2 - 1) * 1.25;
    const v = (rand() * 2 - 1) * 1.25;
    const hx = u * 1.15;
    const hy = -v * 1.15 + 0.12;
    const eq = Math.pow(hx * hx + hy * hy - 0.68, 3) - hx * hx * hy * hy * hy;
    if (eq <= 0) {
      const hxPos = cx + u * scale * 0.82;
      const hyPos = cy + v * scale * 0.82;
      const heightFactor = (cy + scale - hyPos) / (scale * 2);

      treeHearts.push({
        x: hxPos, y: hyPos,
        size: 3.5 + rand() * 10.5,
        color: colors[Math.floor(rand() * colors.length)],
        phase: rand() * Math.PI * 2,
        appear: Math.max(0.05, Math.min(0.8, heightFactor * 0.52 + rand() * 0.14))
      });
    }
  }
}

function generateFallingHearts() {
  fallingHearts = [];
  const colors = ["#ff477e", "#f8c9d5", "#ffd166", "#a80f50", "#ff8c69", "#e85d8e"];
  for (let i = 0; i < 90; i++) {
    fallingHearts.push({
      x: innerWidth * 0.72 + (Math.random() - 0.5) * innerWidth * 0.45,
      y: Math.random() * innerHeight,
      size: 3 + Math.random() * 6,
      speed: 0.9 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function drawHeartShape(ctx, x, y, size, color, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, size * 0.3);
  ctx.bezierCurveTo(-size, -size * 0.4, -size * 0.6, -size * 1.1, 0, -size * 0.5);
  ctx.bezierCurveTo(size * 0.6, -size * 1.1, size, -size * 0.4, 0, size * 0.3);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ctx.restore();
}

function spawnBurstParticles(x, y) {
  const colors = ["#ff477e", "#ff6b91", "#e85d8e", "#f8c9d5", "#ffd166", "#a80f50", "#ffb5ca", "#ffffff", "#ff2e63"];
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

storyCanvas.addEventListener("pointerdown", e => {
  if (!storyRunning || storyPhase !== "aim") return;
  const rect = storyCanvas.getBoundingClientRect();
  const px = e.clientX - rect.left, py = e.clientY - rect.top;
  if (px < innerWidth * 0.55) {
    sling.pulled = true;
    sling.px = px;
    sling.py = py;
  }
});

storyCanvas.addEventListener("pointermove", e => {
  if (!sling.pulled || storyPhase !== "aim") return;
  const rect = storyCanvas.getBoundingClientRect();
  const px = e.clientX - rect.left, py = e.clientY - rect.top;
  let dx = px - sling.x, dy = py - sling.y;
  const dist = Math.hypot(dx, dy);
  const maxPull = 115;
  if (dist > maxPull) { dx = (dx / dist) * maxPull; dy = (dy / dist) * maxPull; }
  sling.px = dx;
  sling.py = dy;
});

storyCanvas.addEventListener("pointerup", () => {
  if (!sling.pulled || storyPhase !== "aim") return;
  sling.pulled = false;
  const dist = Math.hypot(sling.px, sling.py);
  if (dist > 25) {
    const dirX = -sling.px;
    const dirY = -sling.py;
    const len = Math.hypot(dirX, dirY) || 1;
    const speed = 22;
    arrow.x = sling.x;
    arrow.y = sling.y - 10;
    arrow.vx = (dirX / len) * speed;
    arrow.vy = (dirY / len) * speed;
    arrow.flying = true;
    storyPhase = "flying";
  }
  sling.px = 0; sling.py = 0;
});

function storyLoop() {
  if (!storyRunning) return;
  storyTime++;
  storyCtx.clearRect(0, 0, innerWidth, innerHeight);

  if (storyPhase === "aim" || storyPhase === "flying" || storyPhase === "burstRed") {
    storyCtx.fillStyle = "#F5EFE6";
    storyCtx.fillRect(0, 0, innerWidth, innerHeight);
    drawAimScene();
  } else if (storyPhase === "wave") {
    drawWaveScene();
  } else if (storyPhase === "tree") {
    drawBlackTreeScene();
  }

  requestAnimationFrame(storyLoop);
}

function drawSlingshot(ctx) {
  const sx = sling.x, sy = sling.y;
  const pullX = sling.pulled ? sling.px : 0;
  const pullY = sling.pulled ? sling.py : 0;

  ctx.save();
  ctx.strokeStyle = "#3a2014";
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.moveTo(sx, sy + 40);
  ctx.quadraticCurveTo(sx - 26, sy + 10, sx - 28, sy - 30);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(sx, sy + 40);
  ctx.quadraticCurveTo(sx + 26, sy + 10, sx + 28, sy - 30);
  ctx.stroke();

  ctx.strokeStyle = "#2a160c";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(sx - 28, sy - 30);
  ctx.lineTo(sx + pullX * 0.45, sy + pullY * 0.45);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(sx + 28, sy - 30);
  ctx.lineTo(sx + pullX * 0.45, sy + pullY * 0.45);
  ctx.stroke();
  ctx.restore();
}

function drawRealArrow(ctx, x, y, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  ctx.strokeStyle = "#7b4a24";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-32, 0);
  ctx.lineTo(20, 0);
  ctx.stroke();

  ctx.fillStyle = "#ff2e63";
  ctx.beginPath();
  ctx.moveTo(20, 0);
  ctx.lineTo(34, -7);
  ctx.lineTo(29, 0);
  ctx.lineTo(34, 7);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#ffb5ca";
  ctx.beginPath();
  ctx.moveTo(-32, 0);
  ctx.lineTo(-42, -7);
  ctx.lineTo(-29, -2);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-32, 0);
  ctx.lineTo(-42, 7);
  ctx.lineTo(-29, 2);
  ctx.closePath();
  ctx.fill();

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

function drawAimScene() {
  const W = innerWidth, H = innerHeight;

  storyCtx.save();
  storyCtx.font = `italic 500 ${Math.min(24, W * 0.05)}px 'Playfair Display', serif`;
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

  drawSlingshot(storyCtx);

  storyCtx.save();
  storyCtx.font = `500 ${Math.min(10, W * 0.024)}px 'Poppins', sans-serif`;
  storyCtx.textAlign = "center";
  storyCtx.fillStyle = "rgba(120, 60, 80, 0.7)";
  storyCtx.fillText("PULL & RELEASE", sling.x + 70, sling.y + 40);
  storyCtx.restore();

  if (storyPhase === "flying" && arrow.flying) {
    arrow.x += arrow.vx;
    arrow.y += arrow.vy;
    arrow.vy += 0.16;
    const ang = Math.atan2(arrow.vy, arrow.vx);
    drawRealArrow(storyCtx, arrow.x, arrow.y, ang);

    const dist = Math.hypot(arrow.x - target.x, arrow.y - target.y);
    if (dist < target.r * 1.15) {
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
      arrow.x = sling.x;
      arrow.y = sling.y - 10;
      storyPhase = "aim";
    }
  } else if (storyPhase === "aim") {
    const pullX = sling.pulled ? sling.px : 0;
    const pullY = sling.pulled ? sling.py : 0;
    const ax = sling.x + pullX * 0.45;
    const ay = sling.y - 10 + pullY * 0.45;

    if (sling.pulled) {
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
    storyCtx.font = `italic 700 ${Math.min(56, W * 0.115)}px 'Playfair Display', serif`;
    storyCtx.fillText("Happy", W / 2, H * 0.42);
    storyCtx.font = `italic 700 ${Math.min(64, W * 0.13)}px 'Playfair Display', serif`;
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

/* TREE BALANCED TIMING */
function drawBlackTreeScene() {
  const W = innerWidth, H = innerHeight;
  const treeX = W * 0.72;
  const baseY = H * 0.86;
  const trunkH = H * 0.30;

  const trunkGrow = Math.min(1, storyTime / 40);
  const branchTime = Math.max(0, (storyTime - 15) / 75);
  const heartTime = Math.max(0, (storyTime - 60) / 110);

  const bgGrad = storyCtx.createRadialGradient(W * 0.5, H * 0.4, 50, W * 0.5, H * 0.5, Math.max(W, H));
  bgGrad.addColorStop(0, "#FFFDF9");
  bgGrad.addColorStop(1, "#F5EBE0");
  storyCtx.fillStyle = bgGrad;
  storyCtx.fillRect(0, 0, W, H);

  storyCtx.save();
  storyCtx.textAlign = "left";
  storyCtx.fillStyle = "#8a3a52";
  storyCtx.font = `italic 500 ${Math.min(14, W * 0.032)}px 'Playfair Display', serif`;
  storyCtx.fillText("... make it count", W * 0.06, H * 0.56);

  storyCtx.fillStyle = "#B01A4A";
  storyCtx.font = `italic 600 ${Math.min(46, W * 0.098)}px 'Great Vibes', cursive`;
  storyCtx.fillText("Happy Birthday", W * 0.05, H * 0.64);

  storyCtx.fillStyle = "#8a3a52";
  storyCtx.font = `italic 400 ${Math.min(12, W * 0.028)}px 'Playfair Display', serif`;
  storyCtx.fillText("... to a year that blooms", W * 0.06, H * 0.70);
  storyCtx.restore();

  storyCtx.save();
  storyCtx.strokeStyle = "#1f0d07";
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
        const local = Math.min(1, (heartTime - h.appear) / 0.12);
        const pulse = 1 + Math.sin(Date.now() * 0.004 + h.phase) * 0.06;
        const sz = h.size * local * pulse;
        drawHeartShape(storyCtx, h.x, h.y, sz, h.color, 0.96);
      }
    });
  }

  if (heartTime > 0.7) {
    fallingHearts.forEach(f => {
      f.y += f.speed;
      f.phase += 0.04;
      const fx = f.x + Math.sin(f.phase) * 14;
      drawHeartShape(storyCtx, fx, f.y, f.size, f.color, 0.85);
      if (f.y > H + 20) {
        f.y = -20;
        f.x = treeX + (Math.random() - 0.5) * W * 0.48;
      }
    });
  }

  if (heartTime >= 1.0) {
    if (treeCompleteTime === 0) treeCompleteTime = storyTime;
    if (storyTime - treeCompleteTime >= 150) { // 2.5s hold
      storyRunning = false;
      setTimeout(() => showScreen("letterScreen"), 100);
    }
  }
}

/* ============================================
   ENVELOPE + AUTO SCROLL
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
  }, 850);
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
      setTimeout(typeNext, ch === "\n" ? 100 : 23);
    } else {
      signature.style.display = "flex";
      button.style.display = "block";
      confettiBurst(20);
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
  }, 850);
});

$("endingContinue").addEventListener("click", () => {
  confettiBurst(150);
  fireworks();
  $("endingContinue").textContent = "HAPPY BIRTHDAY MAFIA ❤️";
  $("endingContinue").disabled = true;
});

/* ============================================
   CAKE — 3-TIER + REAL SLICE CUT
   ============================================ */
const cakeCanvas = $("cakeCanvas");
const cakeCtx = cakeCanvas.getContext("2d", { alpha: true });
let cakeCut = false, cutting = false, cutStart = null, cutPath = [];
let knifeAngle = -35 * Math.PI / 180;
let sliceProgress = 0, sliceAnimating = false, sliceFallProgress = 0;
let cakeLayout = null;

function computeCakeLayout() {
  const cx = innerWidth / 2, baseY = innerHeight * 0.68;
  const w1 = Math.min(innerWidth * 0.68, 340), w2 = w1 * 0.68, w3 = w1 * 0.42;
  const h1 = 82, h2 = 70, h3 = 60;
  cakeLayout = { cx, baseY, w1, w2, w3, h1, h2, h3, topY: baseY - h1 - h2 - h3, midY: baseY - h1 - h2, botY: baseY - h1 };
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

function drawTier(ctx, cx, topY, width, height, bodyColor, topColor, dripColor) {
  const half = width / 2, ry = Math.max(16, width * 0.15);
  ctx.save();
  ctx.beginPath(); ctx.ellipse(cx, topY + height + 4, half * 1.02, ry * 0.9, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(60, 20, 35, 0.18)"; ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - half, topY); ctx.lineTo(cx - half, topY + height);
  ctx.ellipse(cx, topY + height, half, ry, 0, Math.PI, 0, true);
  ctx.lineTo(cx + half, topY); ctx.closePath();
  const grad = ctx.createLinearGradient(cx - half, 0, cx + half, 0);
  grad.addColorStop(0, "#b85a78"); grad.addColorStop(0.18, "#e88aa6");
  grad.addColorStop(0.45, "#ffd1dc"); grad.addColorStop(0.72, "#e88aa6");
  grad.addColorStop(1, "#a5466a");
  ctx.fillStyle = grad; ctx.fill();
  ctx.restore();

  ctx.beginPath(); ctx.ellipse(cx, topY, half, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = topColor; ctx.fill();

  ctx.save();
  ctx.beginPath(); ctx.moveTo(cx - half, topY);
  const dripCount = Math.max(6, Math.floor(width / 38));
  for (let i = 0; i <= dripCount; i++) {
    const t = i / dripCount, x = cx - half + width * t;
    const dip = 16 + Math.sin(t * Math.PI * 6 + 0.5) * 14 + Math.random() * 8;
    ctx.lineTo(x, topY + dip);
  }
  ctx.lineTo(cx + half, topY); ctx.closePath();
  ctx.fillStyle = dripColor; ctx.fill();
  ctx.restore();

  ctx.beginPath(); ctx.ellipse(cx, topY + height, half, ry, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(120,40,60,0.3)"; ctx.lineWidth = 2; ctx.stroke();
}

function drawCurvedText(ctx, text, cx, y, maxWidth, fontSize) {
  ctx.save();
  ctx.font = `italic 700 ${fontSize}px 'Playfair Display', serif`;
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff6e9"; ctx.strokeStyle = "rgba(140, 40, 70, 0.7)";
  ctx.lineWidth = fontSize * 0.14;
  const radius = 560, totalAngle = (maxWidth / radius) * 0.9, start = -totalAngle / 2;
  const chars = [...text], charWidths = chars.map(c => ctx.measureText(c).width);
  const total = charWidths.reduce((a, b) => a + b, 0);
  let angleCursor = start;
  chars.forEach((ch, i) => {
    const cw = charWidths[i], a = angleCursor + (cw / total) * totalAngle;
    const px = cx + Math.sin(a) * radius, py = y + (1 - Math.cos(a)) * radius * 0.16;
    ctx.save(); ctx.translate(px, py); ctx.rotate(a * 0.95);
    ctx.strokeText(ch, 0, 0); ctx.fillText(ch, 0, 0); ctx.restore();
    angleCursor += (cw / total) * totalAngle;
  });
  ctx.restore();
}

function drawCandle(ctx, x, y, lit) {
  ctx.fillStyle = "#fff4e0"; roundRect(ctx, x - 6, y - 46, 12, 46, 4); ctx.fill();
  ctx.fillStyle = "#ff8aa3";
  for (let i = 0; i < 4; i++) ctx.fillRect(x - 6, y - 40 + i * 11, 12, 4);
  ctx.strokeStyle = "#4a2a2a"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, y - 46); ctx.lineTo(x, y - 53); ctx.stroke();
  if (lit) {
    const g = ctx.createRadialGradient(x, y - 66, 2, x, y - 66, 28);
    g.addColorStop(0, "rgba(255,200,80,0.7)"); g.addColorStop(1, "rgba(255,200,80,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y - 66, 28, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x, y - 84);
    ctx.quadraticCurveTo(x + 10, y - 62, x, y - 52);
    ctx.quadraticCurveTo(x - 10, y - 62, x, y - 84);
    ctx.fillStyle = "#ffb02e"; ctx.fill();
  } else {
    ctx.strokeStyle = "rgba(180,180,180,0.5)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, y - 54);
    ctx.quadraticCurveTo(x + 6, y - 64, x - 2, y - 74); ctx.stroke();
  }
}

function drawCherry(ctx, x, y, r = 7) {
  ctx.strokeStyle = "#5a3a1a"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x + 4, y - r - 8, x + 8, y - r - 10); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  const grad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r);
  grad.addColorStop(0, "#ff6b8a"); grad.addColorStop(0.6, "#c9174a"); grad.addColorStop(1, "#7a0525");
  ctx.fillStyle = grad; ctx.fill();
}

function drawPlate(ctx, cx, y, width) {
  const w = width * 1.18;
  ctx.save();
  ctx.beginPath(); ctx.ellipse(cx, y + 16, w / 2, 20, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(60, 20, 35, 0.25)"; ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, y + 10, w / 2, 18, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#c99a5a"; ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, y + 2, w / 2, 18, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#f3d9a4"; ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx, y + 2, w / 2 - 10, 14, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#fff0d4"; ctx.fill();
  ctx.restore();
}

function drawCutSlice() {
  const L = cakeLayout; if (!L || cutPath.length < 2) return;
  const start = cutPath[0], end = cutPath[cutPath.length - 1];
  const fall = sliceFallProgress;
  const topX = L.cx, topY = L.topY - 5, leftX = start.x, rightX = end.x, botY = L.baseY + 20;
  cakeCtx.save();
  cakeCtx.globalAlpha = Math.max(0, 1 - fall * 0.7);
  const midX = (leftX + rightX) / 2;
  const dir = midX > L.cx ? 1 : -1;
  cakeCtx.translate(fall * 120 * dir, fall * 260);
  cakeCtx.rotate(fall * 0.55 * dir);
  cakeCtx.beginPath(); cakeCtx.moveTo(topX, topY);
  cakeCtx.lineTo(leftX, botY); cakeCtx.lineTo(rightX, botY); cakeCtx.closePath();
  cakeCtx.fillStyle = "#ffd1dc"; cakeCtx.fill();
  cakeCtx.strokeStyle = "rgba(255, 230, 240, 0.95)"; cakeCtx.lineWidth = 3;
  cakeCtx.beginPath(); cakeCtx.moveTo(topX, topY); cakeCtx.lineTo(leftX, botY); cakeCtx.stroke();
  cakeCtx.beginPath(); cakeCtx.moveTo(topX, topY); cakeCtx.lineTo(rightX, botY); cakeCtx.stroke();
  cakeCtx.restore();
}

function drawCake() {
  if (!cakeLayout) computeCakeLayout();
  const L = cakeLayout;
  cakeCtx.clearRect(0, 0, innerWidth, innerHeight);
  drawPlate(cakeCtx, L.cx, L.baseY + 22, L.w1);

  if (cakeCut && cutPath.length > 1) {
    const cutX = cutPath[0].x;
    drawTier(cakeCtx, L.cx, L.botY, L.w1, L.h1, "#f2a9c0", "#fff5e8", "#fff5e8");
    cakeCtx.save();
    cakeCtx.beginPath();
    cakeCtx.moveTo(L.cx, L.topY);
    cakeCtx.lineTo(cutPath[0].x, L.baseY + 20);
    cakeCtx.lineTo(cutPath[cutPath.length - 1].x, L.baseY + 20);
    cakeCtx.closePath();
    cakeCtx.fillStyle = "rgba(80, 30, 45, 0.35)";
    cakeCtx.fill();
    cakeCtx.restore();
  } else {
    drawTier(cakeCtx, L.cx, L.botY, L.w1, L.h1, "#f2a9c0", "#fff5e8", "#fff5e8");
  }

  drawCurvedText(cakeCtx, "HAPPY BIRTHDAY MAFIA", L.cx, L.botY + L.h1 * 0.58, L.w1 * 0.84, Math.min(24, L.w1 * 0.08));
  drawTier(cakeCtx, L.cx, L.midY, L.w2, L.h2, "#e88aa6", "#fff5e8", "#ffe8d4");
  drawTier(cakeCtx, L.cx, L.topY, L.w3, L.h3, "#d96a8c", "#fff5e8", "#ffe8d4");

  const cs = L.w3 * 0.36;
  drawCherry(cakeCtx, L.cx - cs, L.topY - 8, 7);
  drawCherry(cakeCtx, L.cx + cs, L.topY - 8, 7);
  const cSp = L.w3 * 0.32;
  drawCandle(cakeCtx, L.cx - cSp, L.topY, !cakeCut);
  drawCandle(cakeCtx, L.cx, L.topY, !cakeCut);
  drawCandle(cakeCtx, L.cx + cSp, L.topY, !cakeCut);
  if (sliceAnimating || cakeCut) drawCutSlice();
}

function startCake() {
  cakeCut = false; cutting = false; cutPath = [];
  sliceProgress = 0; sliceFallProgress = 0; sliceAnimating = false;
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
  sliceAnimating = true; sliceProgress = 0; sliceFallProgress = 0;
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
  const cutDur = 500, fallDur = 900;
  function animateSlice(now) {
    const el = now - startTime;
    if (el < cutDur) {
      const t = el / cutDur;
      sliceProgress = 1 - Math.pow(1 - t, 3);
    } else if (el < cutDur + fallDur) {
      sliceProgress = 1;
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
  fireworks();
});

window.addEventListener("resize", () => {
  resizeParticles(); resizeBalloons();
  if (!$("cakeScreen").classList.contains("hidden")) resizeCake();
  if (storyRunning) {
    storyCanvas.width = innerWidth * devicePixelRatio;
    storyCanvas.height = innerHeight * devicePixelRatio;
    storyCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }
});

resizeParticles();
resizeBalloons();
animateParticles();
animateBalloons();
