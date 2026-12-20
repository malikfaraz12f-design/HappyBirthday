"use strict";

const $ = id => document.getElementById(id);

/* ============================================
   MUSIC
   ============================================ */
const music = $("bgMusic");
let musicStarted = false;

function startMusic() {
  if (musicStarted || !music) return;
  music.volume = 0.35;
  const p = music.play();
  if (p !== undefined) {
    p.then(() => { musicStarted = true; console.log("🎵 Music started"); })
     .catch(err => { console.log("⚠️ Music blocked:", err.message); });
  } else {
    musicStarted = true;
  }
}

function musicAttempt() { if (!musicStarted) startMusic(); }

document.addEventListener("pointerdown", musicAttempt);
document.addEventListener("touchstart", musicAttempt, { passive: true });
document.addEventListener("click", musicAttempt);
document.addEventListener("visibilitychange", () => { if (!document.hidden && !musicStarted) startMusic(); });
if (music) music.load();

/* ============================================
   LETTERS TEXT
   ============================================ */
const firstLetter = `Meri Mafia, ❤️

Sab se pehle to bohat bohat happy birthday! 🥳

Pata hai, aaj ka din tumhare liye khaas hai, lekin mere liye bhi kam special nahi. Kyun ke aaj us insan ka birthday hai jiski khushi mere liye bohat maayne rakhti hai. ❤️

Madam G, aaj bas itna kehna hai ke hamesha apni pyari si muskurahat ke saath rehna. Aur haan, aaj ke din koi nakhre nahi... cake ka sab se bara piece tumhara! 😂🎂

Abhi to surprise shuru hua hai. Aagay bhi tumhare liye kuch khaas rakha hai.

Chalo, ab cake ki taraf chalte hain! ❤️`;

const endingLetter = `Meri Mafia, ❤️

Madam G, kaash aaj main tumhare paas hota... tumhare saamne baith kar tumhara birthday celebrate karta, tumhein ye surprise apne haathon se dikhata aur tumhari khushi apni aankhon se dekhta. 🥺

Lekin kya karoon, main aa nahi sakta. Meri kuch majbooriyan hain. Faasla zaroor hai, magar meri feelings mein koi kami nahi.

Mafia, tum mere liye sirf ek dost nahi ho. Tum woh shakhs ho jiske liye mere dil mein bohat khaas jagah hai. Main tumse bohat pyaar karta hoon, aur shayad lafzon mein kabhi poori tarah bata bhi na sakoon ke tum mere liye kitni ahmiyat rakhti ho. ❤️

Tumhein shayad andaza bhi nahi ke maine ye website kitne pyaar, kitni mehnat aur kitne shoq se banayi hai. Iska har page banate waqt meri bas ek hi khwahish thi: tum ise dekho aur tumhare chehre par khushi aa jaye.

Kaash ye surprise screen ke bajaye main tumhare saamne khud lekar aa pata. Lekin filhaal meri taraf se ye choti si koshish qabool kar lena. 🥺❤️

Umeed hai tumhein acha laga hoga. Allah tumhari zindagi ko khushiyon, sukoon aur kamyabi se bhar de.

Happy 19th Birthday, Mafia! ❤️🎂

Tumhara,

Apka piyara Faraz... 💗`;

/* ============================================
   SCREEN CONTROL + CONFETTI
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

/* ============================================
   PARTICLES + FIREWORKS
   ============================================ */
const particleCanvas = $("particles");
const particleCtx = particleCanvas.getContext("2d", { alpha: true });
let particles = [];
let particleFrame = 0;

function resizeParticles() {
  particleCanvas.width = innerWidth * devicePixelRatio;
  particleCanvas.height = innerHeight * devicePixelRatio;
  particleCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  particles = Array.from({ length: 40 }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 2 + 0.5,
    speed: Math.random() * 0.5 + 0.15,
    alpha: Math.random() * 0.6 + 0.2
  }));
}

function animateParticles() {
  particleFrame++;
  if (particleFrame % 2 === 0) {
    particleCtx.clearRect(0, 0, innerWidth, innerHeight);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y -= p.speed;
      if (p.y < -5) { p.y = innerHeight + 5; p.x = Math.random() * innerWidth; }
      particleCtx.beginPath();
      particleCtx.fillStyle = `rgba(255,220,235,${p.alpha})`;
      particleCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      particleCtx.fill();
    }
  }
  requestAnimationFrame(animateParticles);
}

function fireworks() {
  const bursts = [];
  for (let b = 0; b < 7; b++) {
    const x = Math.random() * innerWidth;
    const y = Math.random() * innerHeight * 0.65;
    const colors = ["#ff8cac", "#ffd166", "#ffffff", "#ff477e"];
    for (let i = 0; i < 25; i++) {
      const angle = Math.PI * 2 * i / 25;
      const speed = 1.5 + Math.random() * 3;
      bursts.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 55,
        color: colors[b % colors.length]
      });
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
   QR SCANNER
   ============================================ */
const qrCanvas = $("qrCanvas");
const qrCtx = qrCanvas.getContext("2d");

function drawHeartQR() {
  const size = 300, cells = 25, cellSize = size / cells;
  qrCtx.fillStyle = "#fff";
  qrCtx.fillRect(0, 0, size, size);

  let seed = 42;
  const rand = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;

  function isHeart(x, y) {
    const nx = (x / cells) * 2 - 1;
    const ny = (y / cells) * 2 - 1;
    const hx = nx * 1.15, hy = -ny * 1.15;
    const a = hx * hx + hy * hy - 0.6;
    return a * a * a - hx * hx * hy * hy * hy <= 0;
  }

  for (let y = 0; y < cells; y++) {
    for (let x = 0; x < cells; x++) {
      const heart = isHeart(x + 0.5, y + 0.5);
      const r = rand();
      if (heart) {
        if (r > 0.35) {
          qrCtx.fillStyle = "#ff477e";
          qrCtx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
        }
      } else {
        if (r > 0.85) {
          qrCtx.fillStyle = "#2a0a12";
          qrCtx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
        }
      }
    }
  }

  function drawFinder(px, py) {
    const fs = cellSize * 3;
    qrCtx.fillStyle = "#fff"; qrCtx.fillRect(px, py, fs * 2, fs * 2);
    qrCtx.fillStyle = "#ff477e"; qrCtx.fillRect(px, py, fs * 2, fs * 2);
    qrCtx.fillStyle = "#fff"; qrCtx.fillRect(px + cellSize * 0.8, py + cellSize * 0.8, fs * 0.55, fs * 0.55);
    qrCtx.fillStyle = "#ff477e"; qrCtx.fillRect(px + cellSize * 1.3, py + cellSize * 1.3, fs * 0.32, fs * 0.32);
  }

  drawFinder(cellSize * 2, cellSize * 2);
  drawFinder(size - cellSize * 6.5, cellSize * 2);
  drawFinder(cellSize * 2, size - cellSize * 6.5);
}

drawHeartQR();

let qrScanning = false, qrProgress = 0, qrInterval = null;

function startQRScan() {
  if (qrScanning) return;
  qrScanning = true;
  qrProgress = 0;

  $("qrSuccess").classList.remove("show");
  $("qrBar").style.width = "0%";
  $("qrStatus").textContent = "SCANNING...";
  $("qrScanBtn").disabled = true;
  $("qrScanBtn").style.opacity = "0.5";

  if (qrInterval) clearInterval(qrInterval);

  qrInterval = setInterval(() => {
    qrProgress += 2;
    $("qrBar").style.width = Math.min(100, qrProgress) + "%";
    if (qrProgress < 30) $("qrStatus").textContent = "SCANNING...";
    else if (qrProgress < 60) $("qrStatus").textContent = "VERIFYING HEART...";
    else if (qrProgress < 90) $("qrStatus").textContent = "ALMOST THERE...";
    else $("qrStatus").textContent = "UNLOCKED ❤️";

    if (qrProgress >= 100) {
      clearInterval(qrInterval);
      qrInterval = null;
      setTimeout(() => {
        $("qrSuccess").classList.add("show");
        confettiBurst(100);
        setTimeout(() => {
          $("qrScreen").classList.add("hidden");
          showScreen("intro");
          startMusic();
        }, 1800);
      }, 400);
    }
  }, 60);
}

$("qrScanBtn").addEventListener("click", startQRScan);
$("qrBox").addEventListener("click", startQRScan);

/* ============================================
   BALLOON GAME
   ============================================ */
const balloonCanvas = $("balloonCanvas");
const balloonCtx = balloonCanvas.getContext("2d", { alpha: true });

let balloons = [];
let popped = 0;
let gameStarted = false;
let balloonFrame = 0;

const balloonColors = ["#ffb5ca", "#ffffff", "#e94b73", "#ffd1dc", "#ff6b91", "#f5c5a5"];

function resizeBalloons() {
  balloonCanvas.width = innerWidth * devicePixelRatio;
  balloonCanvas.height = innerHeight * devicePixelRatio;
  balloonCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  drawBalloons();
}

function createBalloons() {
  balloons = [];
  for (let i = 0; i < 12; i++) {
    balloons.push({
      x: 35 + Math.random() * (innerWidth - 70),
      y: innerHeight + Math.random() * innerHeight,
      radius: 27 + Math.random() * 8,
      color: balloonColors[i % balloonColors.length],
      speed: 0.65 + Math.random() * 0.65,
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
  for (let i = 0; i < balloons.length; i++) drawBalloon(balloons[i]);
}

function animateBalloons() {
  if (gameStarted) {
    balloonFrame++;
    if (balloonFrame % 2 === 0) {
      for (let i = 0; i < balloons.length; i++) {
        const b = balloons[i];
        if (b.popped) continue;
        b.y -= b.speed;
        b.phase += 0.025;
        b.x += Math.sin(b.phase) * 0.45;
        if (b.y < -b.radius * 2.2) {
          b.y = innerHeight + b.radius * 2;
          b.x = 35 + Math.random() * (innerWidth - 70);
        }
        b.x = Math.max(b.radius, Math.min(innerWidth - b.radius, b.x));
      }
      drawBalloons();
    }
  }
  requestAnimationFrame(animateBalloons);
}

function popBalloon(event) {
  if (!gameStarted) return;
  const rect = balloonCanvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  for (let i = balloons.length - 1; i >= 0; i--) {
    const b = balloons[i];
    if (b.popped) continue;
    if (Math.hypot(x - b.x, y - b.y) < b.radius * 1.3) {
      b.popped = true;
      popped++;
      $("counter").textContent = `${popped} / 12 COMPLETED`;
      $("bar").style.width = (popped / 12 * 100) + "%";
      confettiBurst(12);

      if (popped === 12) {
        gameStarted = false;
        balloonCanvas.style.pointerEvents = "none";
        $("main").classList.remove("show");
        $("progress").classList.remove("show");
        setTimeout(() => {
          showScreen("finish");
          confettiBurst(100);
        }, 600);
      }
      break;
    }
  }
}

balloonCanvas.addEventListener("pointerdown", popBalloon);

function startBalloonGame() {
  popped = 0;
  balloonFrame = 0;
  $("counter").textContent = "0 / 12 COMPLETED";
  $("bar").style.width = "0%";
  createBalloons();
  gameStarted = true;
  $("main").classList.add("show");
  $("progress").classList.add("show");
  balloonCanvas.style.pointerEvents = "auto";
}

/* COUNTDOWN */
let count = 3;
const countdown = setInterval(() => {
  count--;
  if (count > 0) {
    $("number").textContent = count;
  } else {
    clearInterval(countdown);
    $("intro").classList.add("hidden");
    setTimeout(startBalloonGame, 700);
  }
}, 1000);

/* ============================================
   NEW: SLINGSHOT + PINK TRANSITION + HEART TREE
   ============================================ */
const slingArrow = $("slingArrow");
const slingshotPhase = $("slingshotPhase");
const transitionPhase = $("transitionPhase");
const treePhase = $("treePhase");

let isDragging = false;
let startX = 0, startY = 0;
let currentX = 0, currentY = 0;
const MAX_PULL = 120;
let slingDone = false;

function resetSlingshotGame() {
  slingDone = false;
  isDragging = false;
  currentX = 0; currentY = 0;

  slingshotPhase.style.opacity = "1";
  slingshotPhase.classList.remove("hidden");
  transitionPhase.classList.add("hidden");
  transitionPhase.classList.remove("show");
  treePhase.classList.add("hidden");

  slingArrow.style.transition = "none";
  slingArrow.style.transform = "translate(0,0) scale(1)";
  slingArrow.style.cursor = "grab";

  $("slingInstruction").textContent = "PULL & RELEASE ❤️";
  $("happyBirthdayText").textContent = "";
}

slingArrow.addEventListener("pointerdown", (e) => {
  if (slingDone) return;
  isDragging = true;
  startX = e.clientX;
  startY = e.clientY;
  slingArrow.style.cursor = "grabbing";
  slingArrow.style.transition = "none";
  if (slingArrow.setPointerCapture) {
    try { slingArrow.setPointerCapture(e.pointerId); } catch (_) {}
  }
});

slingArrow.addEventListener("pointermove", (e) => {
  if (!isDragging || slingDone) return;
  let dx = e.clientX - startX;
  let dy = e.clientY - startY;
  const dist = Math.hypot(dx, dy);
  if (dist > MAX_PULL) {
    dx = (dx / dist) * MAX_PULL;
    dy = (dy / dist) * MAX_PULL;
  }
  currentX = dx;
  currentY = dy;
  slingArrow.style.transform = `translate(${-dx}px, ${-dy}px) scale(${1 - Math.min(dist, MAX_PULL) / 420})`;
});

slingArrow.addEventListener("pointerup", () => {
  if (!isDragging || slingDone) return;
  isDragging = false;
  slingArrow.style.cursor = "grab";

  if (Math.hypot(currentX, currentY) > 50) {
    shootArrow();
  } else {
    slingArrow.style.transition = "transform 0.3s ease";
    slingArrow.style.transform = "translate(0,0) scale(1)";
    setTimeout(() => { slingArrow.style.transition = "none"; }, 300);
  }
});

slingArrow.addEventListener("pointercancel", () => {
  isDragging = false;
  slingArrow.style.transform = "translate(0,0) scale(1)";
});

function shootArrow() {
  slingDone = true;
  slingArrow.style.transition = "transform 0.65s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.65s ease";
  slingArrow.style.transform = `translate(${window.innerWidth * 0.7}px, -${window.innerHeight * 0.35}px) scale(0.4) rotate(-25deg)`;
  slingArrow.style.opacity = "0";
  $("slingInstruction").textContent = "HIT! ❤️";
  confettiBurst(30);

  setTimeout(() => {
    slingshotPhase.style.opacity = "0";
    transitionPhase.classList.remove("hidden");
    requestAnimationFrame(() => transitionPhase.classList.add("show"));

    // Type "Happy Birthday" letter by letter like in the video
    const fullText = "Happy Birthday";
    const textEl = $("happyBirthdayText");
    textEl.textContent = "";
    let idx = 0;
    const typeTimer = setInterval(() => {
      textEl.textContent += fullText.charAt(idx);
      idx++;
      if (idx >= fullText.length) clearInterval(typeTimer);
    }, 95);

    // After birthday reveal -> Tree phase
    setTimeout(() => {
      transitionPhase.classList.remove("show");
      setTimeout(() => {
        transitionPhase.classList.add("hidden");
        treePhase.classList.remove("hidden");
        startHeartTree();
      }, 500);
    }, 2600);
  }, 650);
}

/* ---- Growing Heart-Shaped Tree Canvas ---- */
let treeStarted = false;

function startHeartTree() {
  treeStarted = true;
  const canvas = $("treeCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = innerWidth * devicePixelRatio;
  canvas.height = innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);

  const W = innerWidth, H = innerHeight;
  const treeX = W * 0.68;
  const baseY = H * 0.80;

  const trunkH = H * 0.28;
  const totalBranches = 9;

  // Heart particles arranged into a heart-shaped canopy
  const canopyHearts = [];
  const canopyCX = treeX;
  const canopyCY = baseY - trunkH * 1.55;
  const canopyScale = Math.min(W, H) * 0.21;

  let seed = 7;
  const rand = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;

  const heartColors = ["#E85D8E", "#F8C9D5", "#A80F50", "#F4C65B", "#ff477e"];

  // Generate points inside heart shape
  let attempts = 0;
  while (canopyHearts.length < 95 && attempts < 2000) {
    attempts++;
    const u = rand() * 2 - 1;
    const v = rand() * 2 - 1;
    // Heart implicit equation: (x^2 + y^2 - 1)^3 - x^2 * y^3 <= 0
    const hx = u * 1.25;
    const hy = -v * 1.25 + 0.1;
    const a = hx * hx + hy * hy - 0.72;
    if (a * a * a - hx * hx * hy * hy * hy <= 0) {
      canopyHearts.push({
        x: canopyCX + u * canopyScale * 1.15,
        y: canopyCY + v * canopyScale * 1.15,
        size: 6 + rand() * 9,
        color: heartColors[Math.floor(rand() * heartColors.length)],
        appearAt: 0.25 + rand() * 0.65,
        phase: rand() * Math.PI * 2
      });
    }
  }

  // Falling heart particles
  const fallingHearts = Array.from({ length: 14 }, () => ({
    x: canopyCX + (rand() * 2 - 1) * canopyScale * 0.9,
    y: canopyCY - canopyScale * 0.2 + rand() * canopyScale * 0.9,
    speed: 0.4 + rand() * 1.1,
    size: 5 + rand() * 6,
    color: heartColors[Math.floor(rand() * heartColors.length)],
    phase: rand() * Math.PI * 2
  }));

  function drawHeartShape(x, y, size, color) {
    ctx.save();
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

  let progress = 0;

  function render() {
    progress += 0.012;
    if (progress > 1.25) progress = 1.25;

    ctx.clearRect(0, 0, W, H);

    // 1) Trunk grows up (0 -> 0.35)
    const trunkP = Math.min(1, progress / 0.35);
    const curTrunkH = trunkH * trunkP;
    const trunkW = Math.max(8, W * 0.018) * trunkP;

    ctx.strokeStyle = "#42251F";
    ctx.fillStyle = "#42251F";
    ctx.lineCap = "round";

    // Trunk polygon
    ctx.beginPath();
    ctx.moveTo(treeX - trunkW, baseY);
    ctx.lineTo(treeX + trunkW, baseY);
    ctx.lineTo(treeX + trunkW * 0.55, baseY - curTrunkH);
    ctx.lineTo(treeX - trunkW * 0.55, baseY - curTrunkH);
    ctx.closePath();
    ctx.fill();

    // 2) Branches (0.3 -> 0.65)
    if (progress > 0.3) {
      const brP = Math.min(1, (progress - 0.3) / 0.35);
      ctx.lineWidth = Math.max(2, W * 0.007) * brP;
      ctx.strokeStyle = "#42251F";

      for (let i = 0; i < totalBranches; i++) {
        const t = i / (totalBranches - 1);
        const angle = -Math.PI * 0.85 + t * Math.PI * 0.7;
        const startY = baseY - curTrunkH * (0.65 + 0.25 * Math.sin(t * Math.PI));
        const len = trunkH * (0.38 + 0.2 * Math.cos((t - 0.5) * Math.PI));
        const endX = treeX + Math.cos(angle) * len * brP;
        const endY = startY + Math.sin(angle) * len * brP;

        ctx.beginPath();
        ctx.moveTo(treeX, startY);
        ctx.quadraticCurveTo(
          treeX + Math.cos(angle) * len * 0.5 * brP,
          startY + Math.sin(angle) * len * 0.2 * brP,
          endX, endY
        );
        ctx.stroke();

        // sub twigs
        if (brP > 0.6) {
          const twP = (brP - 0.6) / 0.4;
          ctx.lineWidth = Math.max(1.5, W * 0.004) * twP;
          ctx.beginPath();
          ctx.moveTo((treeX + endX) / 2, (startY + endY) / 2);
          ctx.lineTo(endX + Math.cos(angle - 0.6) * len * 0.35 * twP, endY + Math.sin(angle - 0.6) * len * 0.3 * twP);
          ctx.stroke();
        }
      }
    }

    // 3) Heart canopy (0.45 -> 1.0)
    if (progress > 0.45) {
      const cProgress = (progress - 0.45) / 0.65;
      canopyHearts.forEach(h => {
        if (cProgress > h.appearAt - 0.25) {
          const localP = Math.min(1, (cProgress - (h.appearAt - 0.25)) / 0.2);
          const s = h.size * localP;
          const pulse = 1 + Math.sin(Date.now() * 0.003 + h.phase) * 0.08;
          drawHeartShape(h.x, h.y, s * pulse, h.color);
        }
      });
    }

    // 4) Falling hearts after 0.85
    if (progress > 0.85) {
      fallingHearts.forEach(f => {
        f.y += f.speed;
        f.phase += 0.04;
        const fx = f.x + Math.sin(f.phase) * 12;
        drawHeartShape(fx, f.y, f.size, f.color);
        if (f.y > H + 20) {
          f.y = canopyCY - canopyScale * 0.2;
          f.x = canopyCX + (Math.random() * 2 - 1) * canopyScale * 0.9;
        }
      });
    }

    if (progress < 1.25) {
      requestAnimationFrame(render);
    } else {
      // Once completed, keep gentle falling hearts loop for 2.5s then continue to letter
      let continueAt = Date.now() + 2800;
      function postLoop() {
        // redraw canopy subtly + falling hearts
        ctx.clearRect(0, 0, W, H);

        // static tree redraw
        ctx.fillStyle = "#42251F";
        ctx.beginPath();
        ctx.moveTo(treeX - trunkW, baseY);
        ctx.lineTo(treeX + trunkW, baseY);
        ctx.lineTo(treeX + trunkW * 0.55, baseY - trunkH);
        ctx.lineTo(treeX - trunkW * 0.55, baseY - trunkH);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = "#42251F";
        for (let i = 0; i < totalBranches; i++) {
          const t = i / (totalBranches - 1);
          const angle = -Math.PI * 0.85 + t * Math.PI * 0.7;
          const startY = baseY - trunkH * (0.65 + 0.25 * Math.sin(t * Math.PI));
          const len = trunkH * (0.38 + 0.2 * Math.cos((t - 0.5) * Math.PI));
          const endX = treeX + Math.cos(angle) * len;
          const endY = startY + Math.sin(angle) * len;
          ctx.lineWidth = Math.max(2, W * 0.007);
          ctx.beginPath();
          ctx.moveTo(treeX, startY);
          ctx.quadraticCurveTo(treeX + Math.cos(angle) * len * 0.5, startY + Math.sin(angle) * len * 0.2, endX, endY);
          ctx.stroke();
        }

        canopyHearts.forEach(h => {
          const pulse = 1 + Math.sin(Date.now() * 0.003 + h.phase) * 0.08;
          drawHeartShape(h.x, h.y, h.size * pulse, h.color);
        });

        fallingHearts.forEach(f => {
          f.y += f.speed;
          f.phase += 0.04;
          const fx = f.x + Math.sin(f.phase) * 12;
          drawHeartShape(fx, f.y, f.size, f.color);
          if (f.y > H + 20) {
            f.y = canopyCY - canopyScale * 0.2;
            f.x = canopyCX + (Math.random() * 2 - 1) * canopyScale * 0.9;
          }
        });

        if (Date.now() < continueAt) {
          requestAnimationFrame(postLoop);
        } else {
          showScreen("letterScreen");
        }
      }
      postLoop();
    }
  }

  render();
}

/* ============================================
   FIRST LETTER + ENDING LETTER
   ============================================ */
let firstOpened = false;
$("envelope").addEventListener("click", () => {
  if (firstOpened) return;
  firstOpened = true;
  $("envelope").classList.add("open");
  $("envelopeHint").textContent = "Ye raha tumhara chota sa message ❤️";
  setTimeout(() => {
    $("letterPaper").style.display = "block";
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

/* NAVIGATION */
$("continue").addEventListener("click", () => {
  showScreen("treeGameScreen");
  resetSlingshotGame();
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
   CAKE (3-Tier Realistic + Slice Fall Physics)
   ============================================ */
const cakeCanvas = $("cakeCanvas");
const cakeCtx = cakeCanvas.getContext("2d", { alpha: true });

let cakeCut = false;
let cutting = false;
let cutStart = null;
let cutPath = [];
let knifeAngle = -35 * Math.PI / 180;
let sliceProgress = 0;
let sliceAnimating = false;
let sliceFallProgress = 0;
let sliceFalling = false;
let cakeLayout = null;

function computeCakeLayout() {
  const cx = innerWidth / 2;
  const baseY = innerHeight * 0.68;

  const w1 = Math.min(innerWidth * 0.68, 340);
  const w2 = w1 * 0.68;
  const w3 = w1 * 0.42;

  const h1 = 82, h2 = 70, h3 = 60;

  const topY = baseY - h1 - h2 - h3;
  const midY = baseY - h1 - h2;
  const botY = baseY - h1;

  cakeLayout = { cx, baseY, w1, w2, w3, h1, h2, h3, topY, midY, botY };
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
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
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
  const half = width / 2;
  const ry = Math.max(16, width * 0.15);

  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, topY + height + 4, half * 1.02, ry * 0.9, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(60, 20, 35, 0.18)";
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
  grad.addColorStop(0, "#b85a78");
  grad.addColorStop(0.18, "#e88aa6");
  grad.addColorStop(0.45, "#ffd1dc");
  grad.addColorStop(0.72, "#e88aa6");
  grad.addColorStop(1, "#a5466a");
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.strokeStyle = "rgba(160, 60, 90, 0.12)";
  ctx.lineWidth = 1;
  const ridgeCount = 9;
  for (let i = 1; i < ridgeCount; i++) {
    const x = cx - half + (width / ridgeCount) * i;
    ctx.beginPath();
    ctx.moveTo(x, topY + 6);
    ctx.lineTo(x, topY + height - 4);
    ctx.stroke();
  }
  ctx.restore();

  ctx.beginPath();
  ctx.ellipse(cx, topY, half, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = topColor;
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(cx - half * 0.28, topY - ry * 0.2, half * 0.42, ry * 0.38, -0.3, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - half, topY);
  const dripCount = Math.max(6, Math.floor(width / 38));
  const dripHeights = [];
  for (let i = 0; i <= dripCount; i++) {
    const t = i / dripCount;
    const x = cx - half + width * t;
    const dip = 16 + Math.sin(t * Math.PI * 6 + 0.5) * 14 + Math.random() * 8;
    dripHeights.push({ x, dip });
    ctx.lineTo(x, topY + dip);
  }
  ctx.lineTo(cx + half, topY);
  ctx.closePath();
  ctx.fillStyle = dripColor;
  ctx.fill();

  dripHeights.forEach((d, i) => {
    if (i === 0) return;
    ctx.beginPath();
    ctx.ellipse(d.x - 4, topY + d.dip * 0.5, 3, d.dip * 0.3, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.fill();
  });
  ctx.restore();

  ctx.beginPath();
  ctx.ellipse(cx, topY + height, half, ry, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(120,40,60,0.3)";
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawCurvedText(ctx, text, cx, y, maxWidth, fontSize) {
  ctx.save();
  ctx.font = `italic 700 ${fontSize}px 'Playfair Display', serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff6e9";
  ctx.strokeStyle = "rgba(140, 40, 70, 0.7)";
  ctx.lineWidth = fontSize * 0.14;

  let size = fontSize;
  if (ctx.measureText(text).width > maxWidth) {
    size = fontSize * (maxWidth / ctx.measureText(text).width);
    ctx.font = `italic 700 ${size}px 'Playfair Display', serif`;
  }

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
    g.addColorStop(0, "rgba(255,200,80,0.7)");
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
    ctx.quadraticCurveTo(x + 6, y - 62, x, y - 55);
    ctx.quadraticCurveTo(x - 6, y - 62, x, y - 76);
    ctx.fillStyle = "#ffd166";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x, y - 68);
    ctx.quadraticCurveTo(x + 3, y - 60, x, y - 57);
    ctx.quadraticCurveTo(x - 3, y - 60, x, y - 68);
    ctx.fillStyle = "#fff8c4";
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

  ctx.beginPath();
  ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.25, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  ctx.fill();
}

function drawPlate(ctx, cx, y, width) {
  const w = width * 1.18;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, y + 16, w / 2, 20, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(60, 20, 35, 0.25)";
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(cx, y + 10, w / 2, 18, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#c99a5a";
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(cx, y + 2, w / 2, 18, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#f3d9a4";
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(cx, y + 2, w / 2 - 10, 14, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#fff0d4";
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(cx, y + 2, w / 2 - 4, 16, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "#d6b16f";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function drawCutSlice() {
  const L = cakeLayout;
  if (!L || cutPath.length < 2) return;

  const start = cutPath[0];
  const end = cutPath[cutPath.length - 1];

  const sliceMidX = (start.x + end.x) / 2;
  const fall = sliceFallProgress;

  const topX = L.cx;
  const topY = L.topY - 5;
  const leftX = start.x;
  const rightX = end.x;
  const botY = L.baseY + 20;

  const fallOffsetY = fall * 220;
  const fallOffsetX = (sliceMidX - L.cx) * fall * 0.5;
  const fallRotate = fall * 0.6 * Math.sign(sliceMidX - L.cx || 1);
  const fallAlpha = 1 - fall * 0.6;

  cakeCtx.save();
  cakeCtx.globalAlpha = Math.max(0, fallAlpha);

  const sliceCenterX = (leftX + rightX + topX) / 3;
  const sliceCenterY = (topY + botY) / 2;
  cakeCtx.translate(sliceCenterX + fallOffsetX, sliceCenterY + fallOffsetY);
  cakeCtx.rotate(fallRotate);
  cakeCtx.translate(-sliceCenterX, -sliceCenterY);

  cakeCtx.beginPath();
  cakeCtx.moveTo(topX, topY);
  cakeCtx.lineTo(leftX, botY);
  cakeCtx.lineTo(rightX, botY);
  cakeCtx.closePath();

  const sliceGrad = cakeCtx.createLinearGradient(leftX, topY, rightX, botY);
  sliceGrad.addColorStop(0, "#f2a9c0");
  sliceGrad.addColorStop(0.5, "#ffd1dc");
  sliceGrad.addColorStop(1, "#d96a8c");
  cakeCtx.fillStyle = sliceGrad;
  cakeCtx.fill();

  cakeCtx.strokeStyle = "rgba(255, 240, 220, 0.7)";
  cakeCtx.lineWidth = 3;
  for (let i = 1; i <= 3; i++) {
    const t = i / 4;
    const lx = topX + (leftX - topX) * t;
    const rx = topX + (rightX - topX) * t;
    const ly = topY + (botY - topY) * t;
    cakeCtx.beginPath();
    cakeCtx.moveTo(lx, ly);
    cakeCtx.lineTo(rx, ly);
    cakeCtx.stroke();
  }

  cakeCtx.strokeStyle = "rgba(255, 230, 240, 0.95)";
  cakeCtx.lineWidth = 3;
  cakeCtx.beginPath();
  cakeCtx.moveTo(topX, topY);
  cakeCtx.lineTo(leftX, botY);
  cakeCtx.stroke();

  cakeCtx.beginPath();
  cakeCtx.moveTo(topX, topY);
  cakeCtx.lineTo(rightX, botY);
  cakeCtx.stroke();

  if (fall > 0.1) {
    for (let i = 0; i < 8; i++) {
      const t = i / 8;
      const cx = topX + (leftX - topX) * t;
      const cy = topY + (botY - topY) * t;
      cakeCtx.fillStyle = `rgba(255,220,180,${0.8 * (1 - fall)})`;
      cakeCtx.beginPath();
      cakeCtx.arc(cx + Math.sin(i * 2.1) * 10 * fall, cy + i * 4 * fall, 2.5, 0, Math.PI * 2);
      cakeCtx.fill();
    }
  }
  cakeCtx.restore();
}

function drawCake() {
  if (!cakeLayout) computeCakeLayout();
  const L = cakeLayout;

  cakeCtx.clearRect(0, 0, innerWidth, innerHeight);

  drawPlate(cakeCtx, L.cx, L.baseY + 22, L.w1);

  drawTier(cakeCtx, L.cx, L.botY, L.w1, L.h1, "#f2a9c0", "#fff5e8", "#fff5e8");

  drawCurvedText(
    cakeCtx,
    "HAPPY BIRTHDAY MAFIA",
    L.cx,
    L.botY + L.h1 * 0.58,
    L.w1 * 0.84,
    Math.min(24, L.w1 * 0.08)
  );

  cakeCtx.fillStyle = "#fff9ec";
  for (let i = -3; i <= 3; i++) {
    cakeCtx.beginPath();
    cakeCtx.arc(L.cx + i * (L.w1 / 7.5), L.botY + L.h1 * 0.88, 5, 0, Math.PI * 2);
    cakeCtx.fill();
    cakeCtx.strokeStyle = "rgba(200, 150, 120, 0.4)";
    cakeCtx.lineWidth = 1;
    cakeCtx.stroke();
  }

  drawTier(cakeCtx, L.cx, L.midY, L.w2, L.h2, "#e88aa6", "#fff5e8", "#ffe8d4");

  drawTier(cakeCtx, L.cx, L.topY, L.w3, L.h3, "#d96a8c", "#fff5e8", "#ffe8d4");

  const cherrySpacing = L.w3 * 0.36;
  drawCherry(cakeCtx, L.cx - cherrySpacing, L.topY - 8, 7);
  drawCherry(cakeCtx, L.cx + cherrySpacing, L.topY - 8, 7);

  const candleY = L.topY;
  const candleSpacing = L.w3 * 0.32;
  drawCandle(cakeCtx, L.cx - candleSpacing, candleY, !cakeCut);
  drawCandle(cakeCtx, L.cx, candleY, !cakeCut);
  drawCandle(cakeCtx, L.cx + candleSpacing, candleY, !cakeCut);

  if (sliceAnimating || cakeCut) drawCutSlice();
}

function startCake() {
  cakeCut = false;
  cutting = false;
  cutPath = [];
  knifeAngle = -35 * Math.PI / 180;
  sliceProgress = 0;
  sliceFallProgress = 0;
  sliceAnimating = false;
  sliceFalling = false;

  $("cakeResult").classList.remove("show");
  $("cakeInstruction").style.display = "block";
  $("cakeInstruction").textContent = "Cake par finger rakho aur doosri side tak swipe karo ✨";
  $("knife").style.display = "none";
  $("knife").style.transform = "rotate(-35deg)";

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
  if (cakeCanvas.setPointerCapture) {
    try { cakeCanvas.setPointerCapture(event.pointerId); } catch (_) {}
  }
});

cakeCanvas.addEventListener("pointermove", event => {
  if (!cutting) return;
  const prev = cutPath[cutPath.length - 1];
  const dx = event.clientX - prev.x;
  const dy = event.clientY - prev.y;
  if (Math.hypot(dx, dy) > 2) {
    knifeAngle = Math.atan2(dy, dx) + Math.PI / 2;
    knifeAngle = knifeAngle * 0.5 - 0.55;
  }
  cutPath.push({ x: event.clientX, y: event.clientY });
  placeKnife(event.clientX, event.clientY, knifeAngle);

  if (cutPath.length > 2) {
    drawCake();
    cakeCtx.save();
    cakeCtx.strokeStyle = "rgba(255,255,255,0.75)";
    cakeCtx.lineWidth = 3;
    cakeCtx.setLineDash([10, 8]);
    cakeCtx.lineCap = "round";
    cakeCtx.beginPath();
    cakeCtx.moveTo(cutPath[0].x, cutPath[0].y);
    cutPath.forEach(p => cakeCtx.lineTo(p.x, p.y));
    cakeCtx.stroke();
    cakeCtx.restore();
  }
});

cakeCanvas.addEventListener("pointerup", event => {
  if (!cutting || cakeCut || sliceAnimating) return;
  cutting = false;

  const dx = event.clientX - cutStart.x;
  const dy = event.clientY - cutStart.y;
  const distance = Math.hypot(dx, dy);

  if (distance < 100 || cutPath.length < 5) {
    $("knife").style.display = "none";
    cutPath = [];
    drawCake();
    return;
  }

  sliceAnimating = true;
  sliceProgress = 0;
  sliceFallProgress = 0;
  $("cakeInstruction").textContent = "Cake cut ho raha hai... 🔪";

  const finalX = event.clientX;
  const finalY = event.clientY;
  const fadeKnife = () => {
    const k = $("knife");
    const cur = parseFloat(k.style.left) || finalX;
    const step = 7;
    const newX = cur + step;
    k.style.left = newX + "px";
    k.style.opacity = Math.max(0, 1 - (newX - finalX) / 130);
    if (newX < finalX + 160) requestAnimationFrame(fadeKnife);
    else { k.style.display = "none"; k.style.opacity = "1"; }
  };
  requestAnimationFrame(fadeKnife);

  const startTime = performance.now();
  const cutDuration = 500;
  const fallDuration = 900;

  function animateSlice(now) {
    const elapsed = now - startTime;
    if (elapsed < cutDuration) {
      const t = elapsed / cutDuration;
      sliceProgress = 1 - Math.pow(1 - t, 3);
    } else if (elapsed < cutDuration + fallDuration) {
      sliceProgress = 1;
      const t = (elapsed - cutDuration) / fallDuration;
      sliceFallProgress = t * t;
      sliceFalling = true;
    } else {
      sliceProgress = 1;
      sliceFallProgress = 1;
      sliceAnimating = false;
      cakeCut = true;
      drawCake();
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

cakeCanvas.addEventListener("pointercancel", () => {
  if (cutting) {
    cutting = false;
    $("knife").style.display = "none";
    cutPath = [];
    drawCake();
  }
});

$("cakeContinue").addEventListener("click", () => {
  showScreen("endingScreen");
  confettiBurst(100);
  fireworks();
});

/* RESIZE + INIT */
window.addEventListener("resize", () => {
  resizeParticles();
  resizeBalloons();
  if (!$("cakeScreen").classList.contains("hidden")) resizeCake();
  if (!$("treeGameScreen").classList.contains("hidden") && treeStarted) {
    startHeartTree();
  }
});

resizeParticles();
resizeBalloons();
animateParticles();
animateBalloons();
