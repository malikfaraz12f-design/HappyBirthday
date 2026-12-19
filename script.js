"use strict";

const $ = id => document.getElementById(id);

/* MUSIC */
const music = $("bgMusic");
let musicStarted = false;

function startMusic() {
  if (musicStarted) return;
  musicStarted = true;
  music.volume = 0.35;
  music.play().catch(() => musicStarted = false);
}

document.addEventListener("pointerdown", startMusic, { once: true });

/* FIRST LETTER */
const firstLetter = `Meri Mafia, ❤️

Sab se pehle to bohat bohat happy birthday! 🥳

Pata hai, aaj ka din tumhare liye khaas hai, lekin mere liye bhi kam special nahi. Kyun ke aaj us insan ka birthday hai jiski khushi mere liye bohat maayne rakhti hai. ❤️

Madam G, aaj bas itna kehna hai ke hamesha apni pyari si muskurahat ke saath rehna. Aur haan, aaj ke din koi nakhre nahi... cake ka sab se bara piece tumhara! 😂🎂

Abhi to surprise shuru hua hai. Aagay bhi tumhare liye kuch khaas rakha hai.

Chalo, ab cake ki taraf chalte hain! ❤️`;

/* ENDING LETTER */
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

/* SCREEN CONTROL */
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.add("hidden");
  });

  $(id).classList.remove("hidden");
  $(id).scrollTop = 0;
}

/* CONFETTI */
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

/* PARTICLES */
const particleCanvas = $("particles");
const particleCtx = particleCanvas.getContext("2d");
let particles = [];

function resizeParticles() {
  particleCanvas.width = innerWidth * devicePixelRatio;
  particleCanvas.height = innerHeight * devicePixelRatio;
  particleCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);

  particles = Array.from({ length: 55 }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 2 + 0.5,
    speed: Math.random() * 0.5 + 0.15,
    alpha: Math.random() * 0.6 + 0.2
  }));
}

function animateParticles() {
  particleCtx.clearRect(0, 0, innerWidth, innerHeight);

  particles.forEach(p => {
    p.y -= p.speed;

    if (p.y < -5) {
      p.y = innerHeight + 5;
      p.x = Math.random() * innerWidth;
    }

    particleCtx.beginPath();
    particleCtx.fillStyle = `rgba(255,220,235,${p.alpha})`;
    particleCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    particleCtx.fill();
  });

  requestAnimationFrame(animateParticles);
}

/* FIREWORKS */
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

      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.025;
      p.life--;

      particleCtx.globalAlpha = p.life / 55;
      particleCtx.fillStyle = p.color;
      particleCtx.beginPath();
      particleCtx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      particleCtx.fill();
    });

    particleCtx.globalAlpha = 1;

    if (bursts.some(p => p.life > 0)) {
      requestAnimationFrame(draw);
    }
  }

  draw();
}

/* ============================================
   BALLOON GAME
   ============================================ */
const balloonCanvas = $("balloonCanvas");
const balloonCtx = balloonCanvas.getContext("2d");

let balloons = [];
let popped = 0;
let gameStarted = false;

const balloonColors = [
  "#ffb5ca", "#ffffff", "#e94b73",
  "#ffd1dc", "#ff6b91", "#f5c5a5"
];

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
      sway: Math.random() * 2,
      phase: Math.random() * Math.PI * 2,
      popped: false
    });
  }

  drawBalloons();
}

function drawBalloon(b) {
  if (b.popped) return;

  balloonCtx.save();
  balloonCtx.translate(b.x, b.y);

  balloonCtx.beginPath();
  balloonCtx.ellipse(0, 0, b.radius * 0.78, b.radius, 0, 0, Math.PI * 2);
  balloonCtx.fillStyle = b.color;
  balloonCtx.shadowColor = "#0006";
  balloonCtx.shadowBlur = 12;
  balloonCtx.fill();

  balloonCtx.shadowBlur = 0;

  balloonCtx.beginPath();
  balloonCtx.ellipse(
    -b.radius * 0.25,
    -b.radius * 0.3,
    b.radius * 0.13,
    b.radius * 0.27,
    -0.5,
    0,
    Math.PI * 2
  );
  balloonCtx.fillStyle = "#ffffff99";
  balloonCtx.fill();

  balloonCtx.beginPath();
  balloonCtx.moveTo(-5, b.radius * 0.9);
  balloonCtx.lineTo(0, b.radius * 1.12);
  balloonCtx.lineTo(5, b.radius * 0.9);
  balloonCtx.fillStyle = b.color;
  balloonCtx.fill();

  balloonCtx.beginPath();
  balloonCtx.moveTo(0, b.radius * 1.1);
  balloonCtx.quadraticCurveTo(10, b.radius * 1.5, 0, b.radius * 2.1);
  balloonCtx.strokeStyle = "#fff8";
  balloonCtx.lineWidth = 1.2;
  balloonCtx.stroke();

  balloonCtx.restore();
}

function drawBalloons() {
  balloonCtx.clearRect(0, 0, innerWidth, innerHeight);
  balloons.forEach(drawBalloon);
}

function animateBalloons() {
  if (gameStarted) {
    balloons.forEach(b => {
      if (b.popped) return;

      b.y -= b.speed;
      b.phase += 0.025;
      b.x += Math.sin(b.phase) * 0.45;

      if (b.y < -b.radius * 2.2) {
        b.y = innerHeight + b.radius * 2;
        b.x = 35 + Math.random() * (innerWidth - 70);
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
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  for (let i = balloons.length - 1; i >= 0; i--) {
    const b = balloons[i];
    if (b.popped) continue;

    const dx = x - b.x;
    const dy = y - b.y;

    if (Math.hypot(dx, dy) < b.radius * 1.3) {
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
   MEMORY MATCH GAME
   ============================================ */
const memoryIcons = ["💗", "🎂", "🎈", "🌷", "✨", "🎁"];
let memoryDeck = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;

function startMemoryGame() {
  matchedPairs = 0;
  firstCard = null;
  secondCard = null;
  lockBoard = false;

  $("memoryStatus").textContent = "0 / 6 MATCHED";
  $("memoryResult").classList.remove("show");

  const deck = [...memoryIcons, ...memoryIcons];

  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  memoryDeck = deck;

  const grid = $("memoryGrid");
  grid.innerHTML = "";

  deck.forEach((icon, index) => {
    const card = document.createElement("div");
    card.className = "memory-card";
    card.dataset.icon = icon;
    card.dataset.index = index;

    card.innerHTML = `
      <div class="memory-card-inner">
        <div class="memory-card-front"></div>
        <div class="memory-card-back">${icon}</div>
      </div>
    `;

    card.addEventListener("click", () => flipCard(card));
    grid.appendChild(card);
  });
}

function flipCard(card) {
  if (lockBoard) return;
  if (card.classList.contains("flipped")) return;
  if (card.classList.contains("matched")) return;

  card.classList.add("flipped");

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  lockBoard = true;

  const icon1 = firstCard.dataset.icon;
  const icon2 = secondCard.dataset.icon;

  if (icon1 === icon2) {
    setTimeout(() => {
      firstCard.classList.add("matched");
      secondCard.classList.add("matched");

      matchedPairs++;
      $("memoryStatus").textContent = `${matchedPairs} / 6 MATCHED`;

      confettiBurst(15);

      firstCard = null;
      secondCard = null;
      lockBoard = false;

      if (matchedPairs === 6) {
        setTimeout(() => {
          $("memoryResult").classList.add("show");
          confettiBurst(100);
        }, 500);
      }
    }, 400);
  } else {
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      firstCard = null;
      secondCard = null;
      lockBoard = false;
    }, 900);
  }
}

/* ============================================
   LOVE CATCHER GAME
   ============================================ */
const loveCanvas = $("loveCanvas");
const loveCtx = loveCanvas.getContext("2d");

let loveHearts = [];
let loveParticles = [];
let loveScore = 0;
let loveLives = 3;
let loveRunning = false;
let loveBasketX = 0;
let loveBasketWidth = 90;
let loveBasketHeight = 26;
let loveLastTime = 0;
let loveSpawnTimer = 0;
let loveSpawnInterval = 750;   // ms
let loveAnimationId = null;

function resizeLove() {
  loveCanvas.width = innerWidth * devicePixelRatio;
  loveCanvas.height = innerHeight * devicePixelRatio;
  loveCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}

function drawLoveHeart(ctx, x, y, size, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, size * 0.3);
  ctx.bezierCurveTo(-size, -size * 0.4, -size * 0.6, -size * 1.1, 0, -size * 0.5);
  ctx.bezierCurveTo(size * 0.6, -size * 1.1, size, -size * 0.4, 0, size * 0.3);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.shadowColor = "rgba(255, 80, 130, 0.5)";
  ctx.shadowBlur = 14;
  ctx.fill();
  ctx.shadowBlur = 0;

  // highlight
  ctx.beginPath();
  ctx.ellipse(-size * 0.3, -size * 0.5, size * 0.18, size * 0.28, -0.5, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.fill();

  ctx.restore();
}

function drawBasket(ctx, cx, y, w, h) {
  ctx.save();
  // basket body (rounded bowl)
  ctx.beginPath();
  ctx.moveTo(cx - w / 2, y);
  ctx.quadraticCurveTo(cx - w / 2, y + h * 1.4, cx, y + h * 1.6);
  ctx.quadraticCurveTo(cx + w / 2, y + h * 1.4, cx + w / 2, y);
  ctx.closePath();

  const grad = ctx.createLinearGradient(cx - w / 2, y, cx + w / 2, y + h);
  grad.addColorStop(0, "#c96a86");
  grad.addColorStop(0.5, "#ff8ca5");
  grad.addColorStop(1, "#a20b42");
  ctx.fillStyle = grad;
  ctx.fill();

  // rim
  ctx.beginPath();
  ctx.ellipse(cx, y, w / 2, 8, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#ffd1dc";
  ctx.fill();

  // weave lines
  ctx.strokeStyle = "rgba(255,255,255,0.4)";
  ctx.lineWidth = 2;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(cx + i * w * 0.18, y + 6);
    ctx.lineTo(cx + i * w * 0.14, y + h * 1.3);
    ctx.stroke();
  }

  // heart on basket
  drawLoveHeart(ctx, cx, y + h * 0.7, 10, "#fff0e8");
  ctx.restore();
}

function spawnLoveHeart() {
  const size = 18 + Math.random() * 12;
  const x = 40 + Math.random() * (innerWidth - 80);
  const speed = 1.2 + Math.random() * 1.4;
  const isBomb = Math.random() < 0.18;   // 18% are "dark" hearts that cost a life

  loveHearts.push({
    x,
    y: -30,
    baseX: x,
    size,
    speed,
    sway: Math.random() * 2,
    phase: Math.random() * Math.PI * 2,
    isBomb,
    color: isBomb ? "#3a0a1a" : (Math.random() < 0.5 ? "#ff477e" : "#e94b73")
  });
}

function drawLoveHearts() {
  loveHearts.forEach(h => {
    drawLoveHeart(loveCtx, h.x, h.y, h.size, h.color);

    if (h.isBomb) {
      // little skull-ish dot to signal bomb
      loveCtx.fillStyle = "#ffd1dc";
      loveCtx.beginPath();
      loveCtx.arc(h.x - h.size * 0.2, h.y - h.size * 0.35, 2.2, 0, Math.PI * 2);
      loveCtx.arc(h.x + h.size * 0.2, h.y - h.size * 0.35, 2.2, 0, Math.PI * 2);
      loveCtx.fill();
    }
  });
}

function drawLoveParticles() {
  loveParticles.forEach(p => {
    loveCtx.globalAlpha = Math.max(0, p.life / p.maxLife);
    loveCtx.fillStyle = p.color;
    loveCtx.beginPath();
    loveCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    loveCtx.fill();
  });
  loveCtx.globalAlpha = 1;
}

function burstLoveParticles(x, y, color) {
  for (let i = 0; i < 12; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 2.5;
    loveParticles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: 2 + Math.random() * 2.5,
      life: 40,
      maxLife: 40,
      color
    });
  }
}

function updateLoveHud() {
  $("loveScore").textContent = `${loveScore} / 15 HEARTS`;
  $("loveLives").textContent = "❤️".repeat(loveLives) + "🖤".repeat(3 - loveLives);
}

function loveLoop(now) {
  if (!loveRunning) return;

  const dt = Math.min(40, now - loveLastTime || 16);
  loveLastTime = now;

  loveCtx.clearRect(0, 0, innerWidth, innerHeight);

  // spawn
  loveSpawnTimer += dt;
  if (loveSpawnTimer > loveSpawnInterval) {
    loveSpawnTimer = 0;
    spawnLoveHeart();
    loveSpawnInterval = Math.max(380, 750 - loveScore * 25);
  }

  // update hearts
  const basketY = innerHeight - 110;
  for (let i = loveHearts.length - 1; i >= 0; i--) {
    const h = loveHearts[i];

    h.y += h.speed * (dt / 16);
    h.phase += 0.03;
    h.x = h.baseX + Math.sin(h.phase) * 14;

    // catch check
    const inBasketX = Math.abs(h.x - loveBasketX) < (loveBasketWidth / 2 + h.size * 0.3);
    const inBasketY = h.y > basketY - 10 && h.y < basketY + loveBasketHeight * 1.5;

    if (inBasketX && inBasketY) {
      if (h.isBomb) {
        loveLives--;
        burstLoveParticles(h.x, h.y, "#3a0a1a");
        updateLoveHud();
        loveHearts.splice(i, 1);
        if (loveLives <= 0) {
          endLoveGame(false);
          return;
        }
      } else {
        loveScore++;
        burstLoveParticles(h.x, h.y, "#ff477e");
        updateLoveHud();
        loveHearts.splice(i, 1);
        if (loveScore >= 15) {
          endLoveGame(true);
          return;
        }
      }
      continue;
    }

    // missed
    if (h.y > innerHeight + 40) {
      if (!h.isBomb) {
        // missed a good heart — no life loss, just gone (keeps it friendly)
        // but to add challenge, lose a life only for bombs caught.
      }
      loveHearts.splice(i, 1);
    }
  }

  // update particles
  for (let i = loveParticles.length - 1; i >= 0; i--) {
    const p = loveParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.08;
    p.life--;
    if (p.life <= 0) loveParticles.splice(i, 1);
  }

  // draw everything
  drawLoveHearts();
  drawLoveParticles();
  drawBasket(loveCtx, loveBasketX, basketY, loveBasketWidth, loveBasketHeight);

  loveAnimationId = requestAnimationFrame(loveLoop);
}

function endLoveGame(won) {
  loveRunning = false;
  if (loveAnimationId) cancelAnimationFrame(loveAnimationId);

  if (won) {
    confettiBurst(120);
    $("loveResult").classList.add("show");
  } else {
    // reset and let her try again
    $("loveHint").textContent = "Oops! Dark hearts se bacho — dobara try karo ❤️";
    setTimeout(() => startLoveGame(), 1200);
  }
}

function startLoveGame() {
  resizeLove();

  loveHearts = [];
  loveParticles = [];
  loveScore = 0;
  loveLives = 3;
  loveRunning = true;
  loveSpawnTimer = 0;
  loveSpawnInterval = 750;
  loveLastTime = 0;

  loveBasketX = innerWidth / 2;
  loveBasketWidth = Math.min(110, innerWidth * 0.3);

  $("loveResult").classList.remove("show");
  $("loveHint").textContent = "Hearts ko basket se pakdo — dark hearts se bacho ✨";
  updateLoveHud();

  if (loveAnimationId) cancelAnimationFrame(loveAnimationId);
  loveAnimationId = requestAnimationFrame(loveLoop);
}

/* Basket follows pointer / touch */
function moveLoveBasket(clientX) {
  const rect = loveCanvas.getBoundingClientRect();
  const x = clientX - rect.left;
  loveBasketX = Math.max(loveBasketWidth / 2, Math.min(innerWidth - loveBasketWidth / 2, x));
}

loveCanvas.addEventListener("pointermove", e => {
  if (!loveRunning) return;
  moveLoveBasket(e.clientX);
});

loveCanvas.addEventListener("pointerdown", e => {
  if (!loveRunning) return;
  moveLoveBasket(e.clientX);
});

/* ============================================
   FIRST ENVELOPE
   ============================================ */
let firstOpened = false;

$("envelope").addEventListener("click", () => {
  if (firstOpened) return;
  firstOpened = true;

  $("envelope").classList.add("open");
  $("envelopeHint").textContent = "Ye raha tumhara chota sa message ❤️";

  setTimeout(() => {
    $("letterPaper").style.display = "block";

    typeText(
      $("letterText"),
      firstLetter,
      $("letterSignature"),
      $("letterContinue")
    );
  }, 850);
});

/* LETTER TYPING */
function typeText(element, text, signature, button) {
  element.textContent = "";
  signature.style.display = "none";
  button.style.display = "none";

  let index = 0;

  function typeNext() {
    if (index < text.length) {
      element.textContent += text.charAt(index);
      const char = text.charAt(index);
      index++;

      const delay = char === "\n" ? 100 : 23;
      setTimeout(typeNext, delay);
    } else {
      signature.style.display = "flex";
      button.style.display = "block";
      confettiBurst(20);
    }
  }

  typeNext();
}

/* NAVIGATION BUTTONS */
$("continue").addEventListener("click", () => {
  showScreen("memoryScreen");
  startMemoryGame();
});

$("memoryContinue").addEventListener("click", () => {
  showScreen("loveScreen");
  startLoveGame();
});

$("loveContinue").addEventListener("click", () => {
  showScreen("letterScreen");
});

$("letterContinue").addEventListener("click", () => {
  showScreen("cakeScreen");
  startCake();
});

/* ============================================
   CAKE DRAWING — REALISTIC 3-TIER CAKE
   ============================================ */
const cakeCanvas = $("cakeCanvas");
const cakeCtx = cakeCanvas.getContext("2d");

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

/* ---- Layout ---- */
function computeCakeLayout() {
  const cx = innerWidth / 2;
  const baseY = innerHeight * 0.68;

  const w1 = Math.min(innerWidth * 0.68, 340);
  const w2 = w1 * 0.68;
  const w3 = w1 * 0.42;

  const h1 = 82;
  const h2 = 70;
  const h3 = 60;

  const topY = baseY - h1 - h2 - h3;
  const midY = baseY - h1 - h2;
  const botY = baseY - h1;

  cakeLayout = {
    cx, baseY,
    w1, w2, w3,
    h1, h2, h3,
    topY, midY, botY
  };
}

function resizeCake() {
  cakeCanvas.width = innerWidth * devicePixelRatio;
  cakeCanvas.height = innerHeight * devicePixelRatio;
  cakeCtx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  computeCakeLayout();
  drawCake();
}

/* ---- Round rect helper ---- */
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

/* ---- Draw one tier with realistic icing ---- */
function drawTier(ctx, cx, topY, width, height, bodyColor, topColor, dripColor) {
  const half = width / 2;
  const ry = Math.max(16, width * 0.15);

  /* ---- shadow under tier ---- */
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, topY + height + 4, half * 1.02, ry * 0.9, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(60, 20, 35, 0.18)";
  ctx.fill();
  ctx.restore();

  /* ---- tier body (front face, curved) ---- */
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(cx - half, topY);
  ctx.lineTo(cx - half, topY + height);
  ctx.ellipse(cx, topY + height, half, ry, 0, Math.PI, 0, true);
  ctx.lineTo(cx + half, topY);
  ctx.closePath();

  const grad = ctx.createLinearGradient(cx - half, 0, cx + half, 0);
  grad.addColorStop(0,    "#b85a78");
  grad.addColorStop(0.18, "#e88aa6");
  grad.addColorStop(0.45, "#ffd1dc");
  grad.addColorStop(0.72, "#e88aa6");
  grad.addColorStop(1,    "#a5466a");

  ctx.fillStyle = grad;
  ctx.fill();

  /* vertical ridges (cake texture) */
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

  /* top highlight on body */
  ctx.beginPath();
  ctx.ellipse(cx, topY + 6, half * 0.9, ry * 0.3, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.fill();

  ctx.restore();

  /* ---- top icing surface ---- */
  ctx.beginPath();
  ctx.ellipse(cx, topY, half, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = topColor;
  ctx.fill();

  /* glossy highlight on top */
  ctx.beginPath();
  ctx.ellipse(cx - half * 0.28, topY - ry * 0.2, half * 0.42, ry * 0.38, -0.3, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(cx + half * 0.3, topY + ry * 0.15, half * 0.18, ry * 0.2, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.3)";
  ctx.fill();

  /* ---- icing drips down the front ---- */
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

  /* drip highlights */
  dripHeights.forEach((d, i) => {
    if (i === 0) return;
    ctx.beginPath();
    ctx.ellipse(d.x - 4, topY + d.dip * 0.5, 3, d.dip * 0.3, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.fill();
  });
  ctx.restore();

  /* ---- bottom rim shadow ---- */
  ctx.beginPath();
  ctx.ellipse(cx, topY + height, half, ry, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(120,40,60,0.3)";
  ctx.lineWidth = 2;
  ctx.stroke();

  /* ---- sprinkles on top ---- */
  ctx.save();
  const sprinkles = Math.floor(width / 30);
  for (let i = 0; i < sprinkles; i++) {
    const a = Math.random() * Math.PI * 2;
    const rr = Math.random() * 0.75;
    const sx = cx + Math.cos(a) * half * rr;
    const sy = topY + Math.sin(a) * ry * rr;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(Math.random() * Math.PI);
    ctx.fillStyle = ["#ffd166", "#ff477e", "#ffffff", "#a2e8d0"][i % 4];
    ctx.fillRect(-3, -1.2, 6, 2.4);
    ctx.restore();
  }
  ctx.restore();
}

/* ---- Curved text on bottom tier ---- */
function drawCurvedText(ctx, text, cx, y, maxWidth, fontSize) {
  ctx.save();
  ctx.font = `italic 700 ${fontSize}px 'Playfair Display', serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  let size = fontSize;
  if (ctx.measureText(text).width > maxWidth) {
    size = fontSize * (maxWidth / ctx.measureText(text).width);
    ctx.font = `italic 700 ${size}px 'Playfair Display', serif`;
  }

  ctx.fillStyle = "#fff6e9";
  ctx.strokeStyle = "rgba(140, 40, 70, 0.7)";
  ctx.lineWidth = size * 0.14;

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

/* ---- Candle with flame ---- */
function drawCandle(ctx, x, y, lit) {
  /* stick */
  ctx.fillStyle = "#fff4e0";
  roundRect(ctx, x - 6, y - 46, 12, 46, 4);
  ctx.fill();

  /* stripes */
  ctx.fillStyle = "#ff8aa3";
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(x - 6, y - 40 + i * 11, 12, 4);
  }

  /* wax drip at top */
  ctx.beginPath();
  ctx.ellipse(x, y - 44, 6, 3, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#fff4e0";
  ctx.fill();

  /* wick */
  ctx.strokeStyle = "#4a2a2a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y - 46);
  ctx.lineTo(x, y - 53);
  ctx.stroke();

  if (lit) {
    /* glow */
    const g = ctx.createRadialGradient(x, y - 66, 2, x, y - 66, 28);
    g.addColorStop(0, "rgba(255,200,80,0.7)");
    g.addColorStop(1, "rgba(255,200,80,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y - 66, 28, 0, Math.PI * 2);
    ctx.fill();

    /* flame outer */
    ctx.beginPath();
    ctx.moveTo(x, y - 84);
    ctx.quadraticCurveTo(x + 10, y - 62, x, y - 52);
    ctx.quadraticCurveTo(x - 10, y - 62, x, y - 84);
    ctx.fillStyle = "#ffb02e";
    ctx.fill();

    /* flame mid */
    ctx.beginPath();
    ctx.moveTo(x, y - 76);
    ctx.quadraticCurveTo(x + 6, y - 62, x, y - 55);
    ctx.quadraticCurveTo(x - 6, y - 62, x, y - 76);
    ctx.fillStyle = "#ffd166";
    ctx.fill();

    /* flame inner */
    ctx.beginPath();
    ctx.moveTo(x, y - 68);
    ctx.quadraticCurveTo(x + 3, y - 60, x, y - 57);
    ctx.quadraticCurveTo(x - 3, y - 60, x, y - 68);
    ctx.fillStyle = "#fff8c4";
    ctx.fill();
  } else {
    /* smoke */
    ctx.strokeStyle = "rgba(180,180,180,0.5)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y - 54);
    ctx.quadraticCurveTo(x + 6, y - 64, x - 2, y - 74);
    ctx.stroke();
  }
}

/* ---- Cherry decoration ---- */
function drawCherry(ctx, x, y, r = 7) {
  /* stem */
  ctx.strokeStyle = "#5a3a1a";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x + 4, y - r - 8, x + 8, y - r - 10);
  ctx.stroke();

  /* cherry */
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  const grad = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 1, x, y, r);
  grad.addColorStop(0, "#ff6b8a");
  grad.addColorStop(0.6, "#c9174a");
  grad.addColorStop(1, "#7a0525");
  ctx.fillStyle = grad;
  ctx.fill();

  /* shine */
  ctx.beginPath();
  ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.25, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  ctx.fill();
}

/* ---- Plate / stand ---- */
function drawPlate(ctx, cx, y, width) {
  const w = width * 1.18;

  /* plate shadow */
  ctx.beginPath();
  ctx.ellipse(cx, y + 16, w / 2, 20, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(60, 20, 35, 0.25)";
  ctx.fill();

  /* plate base */
  ctx.beginPath();
  ctx.ellipse(cx, y + 10, w / 2, 18, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#c99a5a";
  ctx.fill();

  /* plate top */
  ctx.beginPath();
  ctx.ellipse(cx, y + 2, w / 2, 18, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#f3d9a4";
  ctx.fill();

  /* plate inner rim */
  ctx.beginPath();
  ctx.ellipse(cx, y + 2, w / 2 - 10, 14, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#fff0d4";
  ctx.fill();

  /* gold rim */
  ctx.beginPath();
  ctx.ellipse(cx, y + 2, w / 2 - 4, 16, 0, 0, Math.PI * 2);
  ctx.strokeStyle = "#d6b16f";
  ctx.lineWidth = 2;
  ctx.stroke();
}

/* ---- Draw the cut slice (falling away) ---- */
function drawCutSlice() {
  const L = cakeLayout;
  if (!L || cutPath.length < 2) return;

  const start = cutPath[0];
  const end   = cutPath[cutPath.length - 1];

  const sliceMidX = (start.x + end.x) / 2;
  const sliceWidth = Math.abs(end.x - start.x);
  const fall = sliceFallProgress;

  /* wedge vertices */
  const topX = L.cx;
  const topY = L.topY - 5;
  const leftX = start.x;
  const rightX = end.x;
  const botY = L.baseY + 20;

  /* slice rotates and falls */
  const fallOffsetY = fall * 220;
  const fallOffsetX = (sliceMidX - L.cx) * fall * 0.5;
  const fallRotate = fall * 0.6 * Math.sign(sliceMidX - L.cx || 1);
  const fallAlpha = 1 - fall * 0.6;

  cakeCtx.save();
  cakeCtx.globalAlpha = Math.max(0, fallAlpha);

  /* translate to slice center, rotate, translate back */
  const sliceCenterX = (leftX + rightX + topX) / 3;
  const sliceCenterY = (topY + botY) / 2;
  cakeCtx.translate(sliceCenterX + fallOffsetX, sliceCenterY + fallOffsetY);
  cakeCtx.rotate(fallRotate);
  cakeCtx.translate(-sliceCenterX, -sliceCenterY);

  /* ---- slice body ---- */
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

  /* inner cake layers (sponge lines) */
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

  /* slice edges (cut lines) */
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

  /* crumb particles flying off */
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

/* ---- Main draw ---- */
function drawCake() {
  if (!cakeLayout) computeCakeLayout();
  const L = cakeLayout;

  cakeCtx.clearRect(0, 0, innerWidth, innerHeight);

  /* plate */
  drawPlate(cakeCtx, L.cx, L.baseY + 22, L.w1);

  /* bottom tier */
  drawTier(cakeCtx, L.cx, L.botY, L.w1, L.h1, "#f2a9c0", "#fff5e8", "#fff5e8");

  /* curved text */
  drawCurvedText(
    cakeCtx,
    "HAPPY BIRTHDAY MAFIA",
    L.cx,
    L.botY + L.h1 * 0.58,
    L.w1 * 0.84,
    Math.min(24, L.w1 * 0.08)
  );

  /* decorative pearls on bottom tier */
  cakeCtx.fillStyle = "#fff9ec";
  for (let i = -3; i <= 3; i++) {
    cakeCtx.beginPath();
    cakeCtx.arc(L.cx + i * (L.w1 / 7.5), L.botY + L.h1 * 0.88, 5, 0, Math.PI * 2);
    cakeCtx.fill();
    cakeCtx.strokeStyle = "rgba(200, 150, 120, 0.4)";
    cakeCtx.lineWidth = 1;
    cakeCtx.stroke();
  }

  /* middle tier */
  drawTier(cakeCtx, L.cx, L.midY, L.w2, L.h2, "#e88aa6", "#fff5e8", "#ffe8d4");

  /* pearls on middle tier */
  cakeCtx.fillStyle = "#ffd9e3";
  for (let i = -2; i <= 2; i++) {
    cakeCtx.beginPath();
    cakeCtx.arc(L.cx + i * (L.w2 / 5.5), L.midY + L.h2 * 0.78, 3.8, 0, Math.PI * 2);
    cakeCtx.fill();
  }

  /* top tier */
  drawTier(cakeCtx, L.cx, L.topY, L.w3, L.h3, "#d96a8c", "#fff5e8", "#ffe8d4");

  /* cherries on top tier */
  const cherrySpacing = L.w3 * 0.36;
  drawCherry(cakeCtx, L.cx - cherrySpacing, L.topY - 8, 7);
  drawCherry(cakeCtx, L.cx + cherrySpacing, L.topY - 8, 7);

  /* candles */
  const candleY = L.topY;
  const candleSpacing = L.w3 * 0.32;
  drawCandle(cakeCtx, L.cx - candleSpacing, candleY, !cakeCut);
  drawCandle(cakeCtx, L.cx,                 candleY, !cakeCut);
  drawCandle(cakeCtx, L.cx + candleSpacing, candleY, !cakeCut);

  /* cut slice (if cutting/cut) */
  if (sliceAnimating || cakeCut) {
    drawCutSlice();
  }
}

/* ============================================
   CAKE CUTTING — SWIPE PHYSICS
   ============================================ */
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
  $("cakeInstruction").textContent =
    "Cake par finger rakho aur doosri side tak swipe karo ✨";
  $("knife").style.display = "none";
  $("knife").style.transform = "rotate(-35deg)";

  resizeCake();
}

function placeKnife(x, y, angleRad) {
  const knife = $("knife");
  knife.style.display = "block";
  knife.style.left = (x - 21) + "px";
  knife.style.top  = (y - 21) + "px";
  knife.style.transform = `rotate(${angleRad}rad)`;
}

cakeCanvas.addEventListener("pointerdown", event => {
  if (cakeCut || sliceAnimating) return;

  cutting = true;
  cutStart = { x: event.clientX, y: event.clientY };
  cutPath = [{ x: event.clientX, y: event.clientY }];

  placeKnife(event.clientX, event.clientY, knifeAngle);

  cakeCanvas.setPointerCapture(event.pointerId);
});

cakeCanvas.addEventListener("pointermove", event => {
  if (!cutting) return;

  const prev = cutPath[cutPath.length - 1];
  const dx = event.clientX - prev.x;
  const dy = event.clientY - prev.y;

  if (Math.hypot(dx, dy) > 2) {
    /* knife angle follows swipe */
    knifeAngle = Math.atan2(dy, dx) + Math.PI / 2;
    /* tilt knife to look natural (blade into cake) */
    knifeAngle = knifeAngle * 0.5 - 0.55;
  }

  cutPath.push({ x: event.clientX, y: event.clientY });

  placeKnife(event.clientX, event.clientY, knifeAngle);

  /* live cut preview */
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

  /* ---- START CUT ANIMATION ---- */
  sliceAnimating = true;
  sliceProgress = 0;
  sliceFallProgress = 0;

  $("cakeInstruction").textContent = "Cake cut ho raha hai... 🔪";

  /* knife slides away */
  const finalX = event.clientX;
  const finalY = event.clientY;
  const fadeKnife = () => {
    const k = $("knife");
    const cur = parseFloat(k.style.left) || finalX;
    const step = 7;
    const newX = cur + step;
    k.style.left = newX + "px";
    k.style.opacity = Math.max(0, 1 - (newX - finalX) / 130);

    if (newX < finalX + 160) {
      requestAnimationFrame(fadeKnife);
    } else {
      k.style.display = "none";
      k.style.opacity = "1";
    }
  };
  requestAnimationFrame(fadeKnife);

  /* animate cut reveal + slice fall */
  const startTime = performance.now();
  const cutDuration = 500;
  const fallDuration = 900;

  function animateSlice(now) {
    const elapsed = now - startTime;

    if (elapsed < cutDuration) {
      /* phase 1: cut line appears */
      const t = elapsed / cutDuration;
      sliceProgress = 1 - Math.pow(1 - t, 3);
    } else if (elapsed < cutDuration + fallDuration) {
      /* phase 2: slice falls */
      sliceProgress = 1;
      const t = (elapsed - cutDuration) / fallDuration;
      sliceFallProgress = t * t;  /* accelerate fall */
      sliceFalling = true;
    } else {
      sliceProgress = 1;
      sliceFallProgress = 1;
      sliceAnimating = false;
      cakeCut = true;
      drawCake();

      $("cakeInstruction").textContent = "Cake cut ho gaya! ❤️";
      confettiBurst(120);

      setTimeout(() => {
        $("cakeResult").classList.add("show");
      }, 600);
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

/* CAKE TO ENDING */
$("cakeContinue").addEventListener("click", () => {
  showScreen("endingScreen");
  confettiBurst(100);
  fireworks();
});

/* ENDING ENVELOPE */
let endingOpened = false;

$("endingEnvelope").addEventListener("click", () => {
  if (endingOpened) return;
  endingOpened = true;

  $("endingEnvelope").classList.add("open");
  $("endingEnvelopeHint").textContent =
    "Ye tumhare liye meri aakhri baat... ❤️";

  setTimeout(() => {
    $("endingLetterPaper").style.display = "block";

    typeText(
      $("endingLetterText"),
      endingLetter,
      $("endingLetterSignature"),
      $("endingContinue")
    );
  }, 850);
});

/* FINAL BUTTON */
$("endingContinue").addEventListener("click", () => {
  confettiBurst(150);
  fireworks();

  $("endingContinue").textContent = "HAPPY BIRTHDAY MAFIA ❤️";
  $("endingContinue").disabled = true;
});

/* RESIZE */
window.addEventListener("resize", () => {
  resizeParticles();
  resizeBalloons();

  if (!$("cakeScreen").classList.contains("hidden")) {
    resizeCake();
  }

  if (!$("loveScreen").classList.contains("hidden")) {
    resizeLove();
  }
});

resizeParticles();
resizeBalloons();
animateParticles();
animateBalloons();