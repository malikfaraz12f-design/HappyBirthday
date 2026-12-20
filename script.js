"use strict";
const $ = id => document.getElementById(id);

/* ============================================
   MUSIC & PARTICLES
   ============================================ */
const music = $("bgMusic");
let musicStarted = false;

function startMusic() {
  if (musicStarted || !music) return;
  music.volume = 0.35;
  music.play().then(() => { musicStarted = true; }).catch(() => {});
}
document.addEventListener("pointerdown", startMusic);

/* Particles */
const particleCanvas = $("particles");
const particleCtx = particleCanvas.getContext("2d");
let particles = [];
function resizeParticles() {
  particleCanvas.width = innerWidth * devicePixelRatio;
  particleCanvas.height = innerHeight * devicePixelRatio;
  particleCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  particles = Array.from({ length: 40 }, () => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: Math.random() * 2 + 0.5, speed: Math.random() * 0.5 + 0.15, alpha: Math.random() * 0.6 + 0.2
  }));
}
function animateParticles() {
  particleCtx.clearRect(0, 0, innerWidth, innerHeight);
  particles.forEach(p => {
    p.y -= p.speed; if (p.y < -5) { p.y = innerHeight + 5; p.x = Math.random() * innerWidth; }
    particleCtx.beginPath(); particleCtx.fillStyle = `rgba(255,220,235,${p.alpha})`;
    particleCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2); particleCtx.fill();
  });
  requestAnimationFrame(animateParticles);
}

/* Confetti */
function confettiBurst(amount = 70) {
  const colors = ["#ff477e", "#ffd166", "#ffffff", "#e7a1ff", "#ff8c69"];
  for (let i = 0; i < amount; i++) {
    const p = document.createElement("div");
    p.className = "confetti";
    p.style.left = Math.random() * 100 + "vw";
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.animationDuration = (2 + Math.random() * 2) + "s";
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 5000);
  }
}

/* Screens */
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.add("hidden"));
  $(id).classList.remove("hidden");
}

/* ============================================
   QR SCANNER
   ============================================ */
const qrCanvas = $("qrCanvas"), qrCtx = qrCanvas.getContext("2d");
function drawHeartQR() {
  const size = 300, cells = 25, cellSize = size / cells;
  qrCtx.fillStyle = "#fff"; qrCtx.fillRect(0, 0, size, size);
  let seed = 42; const rand = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  
  for (let y = 0; y < cells; y++) {
    for (let x = 0; x < cells; x++) {
      const r = rand();
      if (r > 0.4) {
        qrCtx.fillStyle = (x + y) % 2 === 0 ? "#ff477e" : "#2a0a12";
        qrCtx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
      }
    }
  }
}
drawHeartQR();

let qrScanning = false, qrProgress = 0, qrInterval = null;
function startQRScan() {
  if (qrScanning) return; qrScanning = true; qrProgress = 0;
  $("qrStatus").textContent = "SCANNING...";
  $("qrScanBtn").disabled = true;
  qrInterval = setInterval(() => {
    qrProgress += 2.5; $("qrBar").style.width = Math.min(100, qrProgress) + "%";
    if (qrProgress >= 100) {
      clearInterval(qrInterval);
      setTimeout(() => {
        $("qrSuccess").classList.add("show");
        confettiBurst(100);
        setTimeout(() => {
          $("qrScreen").classList.add("hidden");
          showScreen("intro");
        }, 1800);
      }, 400);
    }
  }, 60);
}
$("qrScanBtn").addEventListener("click", startQRScan);
$("qrBox").addEventListener("click", startQRScan);

/* ============================================
   BALLOON GAME (Phase 1)
   ============================================ */
const balloonCanvas = $("balloonCanvas"), balloonCtx = balloonCanvas.getContext("2d");
let balloons = [], popped = 0, gameStarted = false;
const balloonColors = ["#ffb5ca", "#ffffff", "#e94b73", "#ffd1dc", "#ff6b91", "#f5c5a5"];

function resizeBalloons() {
  balloonCanvas.width = innerWidth * devicePixelRatio;
  balloonCanvas.height = innerHeight * devicePixelRatio;
  balloonCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  drawBalloons();
}
function createBalloons() {
  balloons = Array.from({ length: 12 }, (_, i) => ({
    x: 35 + Math.random() * (innerWidth - 70), y: innerHeight + Math.random() * innerHeight,
    radius: 27 + Math.random() * 8, color: balloonColors[i % balloonColors.length],
    speed: 0.65 + Math.random() * 0.65, phase: Math.random() * Math.PI * 2, popped: false
  }));
}
function drawBalloon(b) {
  if (b.popped) return;
  const r = b.radius;
  balloonCtx.beginPath(); balloonCtx.ellipse(b.x, b.y, r * 0.78, r, 0, 0, Math.PI * 2);
  balloonCtx.fillStyle = b.color; balloonCtx.fill();
  balloonCtx.beginPath(); balloonCtx.ellipse(b.x - r * 0.25, b.y - r * 0.3, r * 0.13, r * 0.27, -0.5, 0, Math.PI * 2);
  balloonCtx.fillStyle = "rgba(255,255,255,0.55)"; balloonCtx.fill();
}
function drawBalloons() { balloonCtx.clearRect(0, 0, innerWidth, innerHeight); balloons.forEach(drawBalloon); }
function animateBalloons() {
  if (gameStarted) {
    balloons.forEach(b => {
      if (b.popped) return;
      b.y -= b.speed; b.phase += 0.025; b.x += Math.sin(b.phase) * 0.45;
      if (b.y < -b.radius * 2.2) { b.y = innerHeight + b.radius * 2; b.x = 35 + Math.random() * (innerWidth - 70); }
    });
    drawBalloons();
  }
  requestAnimationFrame(animateBalloons);
}
function popBalloon(e) {
  if (!gameStarted) return;
  const rect = balloonCanvas.getBoundingClientRect();
  const x = e.clientX - rect.left, y = e.clientY - rect.top;
  for (let i = balloons.length - 1; i >= 0; i--) {
    const b = balloons[i];
    if (!b.popped && Math.hypot(x - b.x, y - b.y) < b.radius * 1.3) {
      b.popped = true; popped++;
      $("counter").textContent = `${popped} / 12 COMPLETED`;
      $("bar").style.width = (popped / 12 * 100) + "%";
      confettiBurst(12);
      if (popped === 12) {
        gameStarted = false;
        setTimeout(() => { showScreen("finish"); confettiBurst(100); }, 600);
      }
      break;
    }
  }
}
balloonCanvas.addEventListener("pointerdown", popBalloon);

function startBalloonGame() {
  popped = 0; createBalloons(); gameStarted = true;
  $("main").classList.add("show"); $("progress").classList.add("show");
  balloonCanvas.style.pointerEvents = "auto";
}

/* COUNTDOWN */
let count = 3;
const countdown = setInterval(() => {
  count--;
  if (count > 0) $("number").textContent = count;
  else {
    clearInterval(countdown);
    $("intro").classList.add("hidden");
    setTimeout(startBalloonGame, 700);
  }
}, 1000);

/* ============================================
   NEW: SLINGSHOT & HEART TREE (Phase 2)
   ============================================ */
const slingArrow = $("slingArrow"), slingshotPhase = $("slingshotPhase");
const transitionPhase = $("transitionPhase"), treePhase = $("treePhase");

let isDragging = false, startX = 0, startY = 0, currentX = 0, currentY = 0;
const MAX_PULL = 120;

slingArrow.addEventListener("pointerdown", (e) => {
  isDragging = true; startX = e.clientX; startY = e.clientY;
  slingArrow.style.cursor = "grabbing";
});
slingArrow.addEventListener("pointermove", (e) => {
  if (!isDragging) return;
  let dx = e.clientX - startX, dy = e.clientY - startY;
  const dist = Math.hypot(dx, dy);
  if (dist > MAX_PULL) { dx = (dx / dist) * MAX_PULL; dy = (dy / dist) * MAX_PULL; }
  currentX = dx; currentY = dy;
  slingArrow.style.transform = `translate(${-dx}px, ${-dy}px) scale(${1 - dist/400})`;
});
slingArrow.addEventListener("pointerup", () => {
  if (!isDragging) return;
  isDragging = false; slingArrow.style.cursor = "grab";
  if (Math.hypot(currentX, currentY) > 50) {
    shootArrow();
  } else {
    slingArrow.style.transition = "transform 0.3s"; slingArrow.style.transform = "translate(0,0) scale(1)";
    setTimeout(() => slingArrow.style.transition = "none", 300);
  }
});

function shootArrow() {
  slingArrow.style.transition = "transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)";
  slingArrow.style.transform = `translate(${window.innerWidth}px, -${window.innerHeight * 0.4}px) scale(0.5)`;
  $("slingInstruction").textContent = "HIT! ❤️";

  setTimeout(() => {
    slingshotPhase.style.opacity = "0";
    transitionPhase.classList.remove("hidden");
    setTimeout(() => transitionPhase.classList.add("show"), 50);

    setTimeout(() => {
      transitionPhase.classList.add("hidden");
      treePhase.classList.remove("hidden");
      startHeartTree();
    }, 2800);
  }, 600);
}

/* Heart Tree Canvas */
function startHeartTree() {
  const canvas = $("treeCanvas"), ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);

  const W = window.innerWidth, H = window.innerHeight;
  const treeX = W * 0.7, treeBaseY = H * 0.88;
  let progress = 0;

  function drawHeart(x, y, size, color) {
    ctx.save(); ctx.translate(x, y);
    ctx.beginPath(); ctx.moveTo(0, size * 0.3);
    ctx.bezierCurveTo(-size, -size * 0.4, -size * 0.6, -size * 1.1, 0, -size * 0.5);
    ctx.bezierCurveTo(size * 0.6, -size * 1.1, size, -size * 0.4, 0, size * 0.3);
    ctx.closePath(); ctx.fillStyle = color; ctx.fill(); ctx.restore();
  }

  function growTree() {
    progress += 0.015; if (progress > 1) progress = 1;
    ctx.clearRect(0, 0, W, H);

    // Trunk
    const trunkH = 160 * progress, trunkW = 18 * progress;
    ctx.fillStyle = "#42251F";
    ctx.beginPath();
    ctx.moveTo(treeX - trunkW, treeBaseY); ctx.lineTo(treeX + trunkW, treeBaseY);
    ctx.lineTo(treeX + trunkW * 0.7, treeBaseY - trunkH);
    ctx.lineTo(treeX - trunkW * 0.7, treeBaseY - trunkH);
    ctx.closePath(); ctx.fill();

    // Branches & Canopy
    if (progress > 0.5) {
      const bp = (progress - 0.5) * 2;
      ctx.strokeStyle = "#42251F"; ctx.lineWidth = 4 * bp; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(treeX, treeBaseY - trunkH * 0.7);
      ctx.quadraticCurveTo(treeX - 40 * bp, treeBaseY - trunkH * 0.9, treeX - 80 * bp, treeBaseY - trunkH * 1.1); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(treeX, treeBaseY - trunkH * 0.7);
      ctx.quadraticCurveTo(treeX + 40 * bp, treeBaseY - trunkH * 0.9, treeX + 80 * bp, treeBaseY - trunkH * 1.1); ctx.stroke();
    }
    
    if (progress > 0.6) {
      const cp = (progress - 0.6) / 0.4;
      const hearts = [
        { dx: 0, dy: -230, color: "#E85D8E" }, { dx: -30, dy: -210, color: "#F8C9D5" }, { dx: 30, dy: -210, color: "#E85D8E" },
        { dx: -50, dy: -180, color: "#A80F50" }, { dx: 50, dy: -180, color: "#F4C65B" }, { dx: -60, dy: -150, color: "#E85D8E" },
        { dx: 60, dy: -150, color: "#F8C9D5" }, { dx: -40, dy: -120, color: "#A80F50" }, { dx: 40, dy: -120, color: "#E85D8E" },
        { dx: 0, dy: -100, color: "#F4C65B" }
      ];
      hearts.forEach((h, i) => {
        if (cp > i * 0.1) {
          const hp = Math.min(1, (cp - i * 0.1) / 0.3);
          drawHeart(treeX + h.dx, treeBaseY + h.dy, 14 * hp, h.color);
        }
      });
    }

    if (progress < 1) requestAnimationFrame(growTree);
    else setTimeout(() => { showScreen("letterScreen"); }, 3500);
  }
  growTree();
}

/* ============================================
   LETTERS & CAKE (Phase 3)
   ============================================ */
const firstLetter = `Meri Mafia, ❤️\n\nSab se pehle to bohat bohat happy birthday! 🥳\n\nPata hai, aaj ka din tumhare liye khaas hai, lekin mere liye bhi kam special nahi. Kyun ke aaj us insan ka birthday hai jiski khushi mere liye bohat maayne rakhti hai. ❤️\n\nMadam G, aaj bas itna kehna hai ke hamesha apni pyari si muskurahat ke saath rehna. Aur haan, aaj ke din koi nakhre nahi... cake ka sab se bara piece tumhara! 😂🎂\n\nAbhi to surprise shuru hua hai. Aagay bhi tumhare liye kuch khaas rakha hai.\n\nChalo, ab cake ki taraf chalte hain! ❤️`;
const endingLetter = `Meri Mafia, ❤️\n\nMadam G, kaash aaj main tumhare paas hota... tumhare saamne baith kar tumhara birthday celebrate karta, tumhein ye surprise apne haathon se dikhata aur tumhari khushi apni aankhon se dekhta. 🥺\n\nLekin kya karoon, main aa nahi sakta. Meri kuch majbooriyan hain. Faasla zaroor hai, magar meri feelings mein koi kami nahi.\n\nMafia, tum mere liye sirf ek dost nahi ho. Tum woh shakhs ho jiske liye mere dil mein bohat khaas jagah hai. Main tumse bohat pyaar karta hoon, aur shayad lafzon mein kabhi poori tarah bata bhi na sakoon ke tum mere liye kitni ahmiyat rakhti ho. ❤️\n\nTumhein shayad andaza bhi nahi ke maine ye website kitne pyaar, kitni mehnat aur kitne shoq se banayi hai. Iska har page banate waqt meri bas ek hi khwahish thi: tum ise dekho aur tumhare chehre par khushi aa jaye.\n\nKaash ye surprise screen ke bajaye main tumhare saamne khud lekar aa pata. Lekin filhaal meri taraf se ye choti si koshish qabool kar lena. 🥺❤️\n\nUmeed hai tumhein acha laga hoga. Allah tumhari zindagi ko khushiyon, sukoon aur kamyabi se bhar de.\n\nHappy 19th Birthday, Mafia! ❤️🎂\n\nTumhara,\nApka piyara Faraz... 💗`;

function typeText(el, text, sig, btn) {
  el.textContent = ""; sig.style.display = "none"; btn.style.display = "none";
  let i = 0;
  function next() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(next, text.charAt(i - 1) === "\n" ? 100 : 23);
    } else {
      sig.style.display = "flex"; btn.style.display = "block";
      confettiBurst(20);
    }
  }
  next();
}

let firstOpened = false;
$("envelope").addEventListener("click", () => {
  if (firstOpened) return; firstOpened = true;
  $("envelope").classList.add("open");
  setTimeout(() => { $("letterPaper").style.display = "block"; typeText($("letterText"), firstLetter, $("letterSignature"), $("letterContinue")); }, 850);
});

/* Navigation */
$("continue").addEventListener("click", () => { showScreen("slingshotScreen"); });
$("letterContinue").addEventListener("click", () => { showScreen("cakeScreen"); startCake(); });
$("cakeContinue").addEventListener("click", () => { showScreen("endingScreen"); confettiBurst(100); });

let endingOpened = false;
$("endingEnvelope").addEventListener("click", () => {
  if (endingOpened) return; endingOpened = true;
  $("endingEnvelope").classList.add("open");
  setTimeout(() => { $("endingLetterPaper").style.display = "block"; typeText($("endingLetterText"), endingLetter, $("endingLetterSignature"), $("endingContinue")); }, 850);
});
$("endingContinue").addEventListener("click", () => {
  confettiBurst(150);
  $("endingContinue").textContent = "HAPPY BIRTHDAY MAFIA ❤️";
  $("endingContinue").disabled = true;
});

/* CAKE CODE (Same as before, adds to existing) */
const cakeCanvas = $("cakeCanvas"), cakeCtx = cakeCanvas.getContext("2d");
let cakeCut = false, cutting = false, cutStart = null, cutPath = [], cakeLayout = null;
function computeCakeLayout() {
  const cx = innerWidth / 2, baseY = innerHeight * 0.68;
  const w1 = Math.min(innerWidth * 0.68, 340), w2 = w1 * 0.68, w3 = w1 * 0.42;
  const h1 = 82, h2 = 70, h3 = 60;
  cakeLayout = { cx, baseY, w1, w2, w3, h1, h2, h3, topY: baseY - h1 - h2 - h3, midY: baseY - h1 - h2, botY: baseY - h1 };
}
function resizeCake() {
  cakeCanvas.width = innerWidth * devicePixelRatio; cakeCanvas.height = innerHeight * devicePixelRatio;
  cakeCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  computeCakeLayout(); drawCake();
}
function drawCake() { /* (Aapka purana cake drawing code yahan aayega) */ }
function startCake() { resizeCake(); }

/* Init */
resizeParticles(); animateParticles(); resizeBalloons(); animateBalloons();
