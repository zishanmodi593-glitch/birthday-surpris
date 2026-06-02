/*
  Birthday Surprise Website
  -------------------------
  This file controls the tap-by-tap experience.

  How to customize later:
  - Change titles and messages in the surprises array.
  - Replace image paths with your own files from assets/images.
  - Add music paths from assets/audio to the music fields.
  - Add a video path from assets/videos to a video surprise.
*/

const surprises = [
  {
    type: "image",
    title: "The First Little Memory",
    text: "I don't remember every day we spent together, but I remember the feeling. Growing up with you meant never having to face life completely alone.",
    image: "assets/images/IMG-20260602-WA0024.jpg",
    music: "assets/audio/tap-to-begin-stay.mp3"
  },
  {
    type: "icon",
    icon: "*",
    title: "A Wish Hidden in Sparkles",
    text: "I hope this year brings you more reasons to smile, more adventures to remember, and more happiness than you know what to do with.",
    music: "assets/audio/jisoo flower.mp3"
  },
  {
    type: "image",
    title: "A Day Worth Keeping",
    text: "Everyday we are growing together and thats a blessing. Forever grateful",
    image: "assets/images/IMG-20260602-WA0018.jpg",
    music: "assets/audio/as-if-it-s-your-last.mp3"
  },
  {
    type: "icon",
    icon: "<3",
    title: "Something I Admire",
    text: "I love how you always fight with me but at the end of the day you are there to ask me how was your day dada",
    music: "assets/audio/rose-on-the-ground.mp3"
  },
  {
    type: "image",
    title: "A Soft Reminder",
    text: "whatever happens remember your dada is always here to protect you, aari aari aari haha",
    image: "assets/images/IMG-20260602-WA0002.jpg",
    music: "assets/audio/rose-number-one-girl-official-audio_tCOn6Zo5.mp3"
  },
  {
    type: "video",
    title: "A Memory in Motion",
    text: "shinzo wa sasageyoooo",
    video: "assets/videos/VID-20260416-WA0005.mp4",
    poster: "assets/images/photo-4.svg",
    music: "assets/audio/hope-not-l6zmnmmzsss_Bv2ENPtZ.mp3"
  },
  {
    type: "image",
    title: "The Laugh We Still Remember",
    text: "yeh toh kassiiiiii",
    image: "assets/images/IMG_20260602_125449.jpg",
    music: "assets/audio/jennie-mantra-official-lyric-video_auZGnCDy.mp3"
  },
  {
    type: "icon",
    icon: "~",
    title: "For the Quiet Nights",
    text: "For the nights when things feel heavy, remember that every storm passes and every sunrise eventually arrives",
    music: "assets/audio/rose-until-i-found-you-stephen-sanchez-cover-wfeiaboth8y_mjgi5Uw1.mp3"
  },
  {
    type: "icon",
    icon: "+",
    title: "For the Brave Days",
    text: "Keep being brave and bold like lisa.",
    music: "assets/audio/lisa-rockstar-lyric-video-4s24p3vyvmq_wfSW8bJE.mp3"
  },
  {
    type: "image",
    title: "The Almost-Final Secret",
    text: "Before the final gift i want you to know having you as my sister is one of the greatest gifts i ever had",
    image: "assets/images/IMG_20220826_162736.jpg",
    music: "assets/audio/blackpink-yeah-yeah-yeah-official-audio_OSOswxHR.mp3"
  }
];

// Optional music for the gift and final screens. Add paths after placing files in assets/audio.
const giftMusic = "assets/audio/full-audio-blackpink-ddu-du-ddu-du_mhBjiYDb.mp3";
const finaleMusic = "assets/audio/blackpink-forever-young_e36mIBFN.mp3";

const welcomeScreen = document.querySelector("#welcomeScreen");
const surpriseScreen = document.querySelector("#surpriseScreen");
const giftScreen = document.querySelector("#giftScreen");
const finalScreen = document.querySelector("#finalScreen");
const topBar = document.querySelector(".top-bar");
const beginButton = document.querySelector("#beginButton");
const nextButton = document.querySelector("#nextButton");
const giftButton = document.querySelector("#giftButton");
const restartButton = document.querySelector("#restartButton");
const surpriseCard = document.querySelector("#surpriseCard");
const stepLabel = document.querySelector("#stepLabel");
const remainingLabel = document.querySelector("#remainingLabel");
const progressFill = document.querySelector("#progressFill");
const particleCanvas = document.querySelector("#particleCanvas");
const fireworksCanvas = document.querySelector("#fireworksCanvas");
const particleContext = particleCanvas.getContext("2d");
const fireworksContext = fireworksCanvas.getContext("2d");
const backgroundMusic = new Audio();

let currentIndex = 0;
let audioReady = false;
let audioContext;
let particles = [];
let fireworks = [];
let finaleStarted = false;

backgroundMusic.loop = true;
backgroundMusic.volume = 0.35;

// Use one function for screen changes so transitions stay consistent.
function showScreen(screen) {
  [welcomeScreen, surpriseScreen, giftScreen, finalScreen].forEach((item) => {
    item.classList.toggle("is-active", item === screen);
  });
}

// The browser blocks sound until the first tap, so sound is prepared lazily.
function prepareAudio() {
  if (audioReady) {
    return;
  }

  audioContext = new (window.AudioContext || window.webkitAudioContext)();
  audioReady = true;
}

// Each surprise can have its own background track. Leave music blank to keep silence.
function playBackgroundMusic(src) {
  if (!audioReady || !src) {
    backgroundMusic.pause();
    backgroundMusic.removeAttribute("src");
    return;
  }

  const fullSource = new URL(src, window.location.href).href;

  if (backgroundMusic.src === fullSource && !backgroundMusic.paused) {
    return;
  }

  backgroundMusic.pause();
  backgroundMusic.src = src;
  backgroundMusic.currentTime = 0;

  backgroundMusic.play().catch(() => {
    // Some phones are strict about sound. The visual surprise still continues.
  });
}

// This creates a short, gentle chime without requiring an audio file.
function playChime(frequency = 640) {
  if (!audioReady) {
    return;
  }

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.5, audioContext.currentTime + 0.18);
  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.14, audioContext.currentTime + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.35);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.36);
}

// Confetti is created as small DOM elements so it works offline and stays lightweight.
function burstConfetti(amount = 34) {
  const colors = ["#ffd166", "#ff7aa8", "#8af3d2", "#9bd7ff", "#ffffff"];

  for (let index = 0; index < amount; index += 1) {
    const piece = document.createElement("span");
    const startX = Math.random() * window.innerWidth;
    const fallDistance = 180 + Math.random() * 280;
    const drift = -120 + Math.random() * 240;

    piece.className = "confetti-piece";
    piece.style.left = `${startX}px`;
    piece.style.top = "-20px";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty("--fall", `${fallDistance}px`);
    piece.style.setProperty("--drift", `${drift}px`);
    piece.style.animationDuration = `${900 + Math.random() * 900}ms`;

    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove());
  }
}

// Update the progress text and bar after every reveal.
function updateProgress() {
  const remaining = Math.max(surprises.length - currentIndex, 0);
  const completed = surprises.length - remaining;

  stepLabel.textContent = currentIndex === 0 ? "The story begins" : `Surprise ${completed} of ${surprises.length}`;
  remainingLabel.textContent = remaining === 1 ? "1 surprise remains" : `${remaining} surprises remain`;
  progressFill.style.width = `${(completed / surprises.length) * 100}%`;
}

// Choose the visual layout for image, video, and icon surprise types.
function buildSurpriseVisual(surprise) {
  if (surprise.type === "image") {
    return `<div class="memory-image"><img src="${surprise.image}" alt="Placeholder memory photo"></div>`;
  }

  if (surprise.type === "video" && surprise.video) {
    return `
      <div class="memory-image">
        <video src="${surprise.video}" poster="${surprise.poster}" controls playsinline preload="metadata"></video>
      </div>
    `;
  }

  if (surprise.type === "video") {
    return `
      <div class="memory-image video-placeholder">
        <img src="${surprise.poster}" alt="Placeholder video poster">
        <span class="play-badge" aria-hidden="true"></span>
      </div>
    `;
  }

  return `<div class="moment-icon" aria-hidden="true">${surprise.icon}</div>`;
}

// Build the active card from the current surprise object.
function renderSurprise() {
  const surprise = surprises[currentIndex];
  const visual = buildSurpriseVisual(surprise);

  surpriseCard.innerHTML = `
    ${visual}
    <h3>${surprise.title}</h3>
    <p>${surprise.text}</p>
    <div class="sparkle-row" aria-hidden="true"><span></span><span></span><span></span></div>
  `;

  surpriseCard.classList.remove("is-changing");
  void surpriseCard.offsetWidth;
  surpriseCard.classList.add("is-changing");
  updateProgress();
  playBackgroundMusic(surprise.music);
}

function revealFirstSurprise() {
  prepareAudio();
  currentIndex = 0;
  topBar.classList.add("is-visible");
  showScreen(surpriseScreen);
  renderSurprise();
  playChime(540);
  burstConfetti();
}

function revealNextSurprise() {
  currentIndex += 1;

  if (currentIndex >= surprises.length) {
    showGiftScreen();
    return;
  }

  renderSurprise();
  playChime(560 + currentIndex * 24);
  burstConfetti(24);
}

function showGiftScreen() {
  stepLabel.textContent = "The gift is ready";
  remainingLabel.textContent = "Open the final surprise";
  progressFill.style.width = "100%";
  showScreen(giftScreen);
  playBackgroundMusic(giftMusic);
  playChime(780);
  burstConfetti(50);
}

function openGift() {
  giftButton.classList.add("is-open");
  playChime(920);
  burstConfetti(70);

  setTimeout(() => {
    showFinale();
  }, 850);
}

function showFinale() {
  finaleStarted = true;
  topBar.classList.remove("is-visible");
  fireworksCanvas.classList.add("is-visible");
  showScreen(finalScreen);
  playBackgroundMusic(finaleMusic);
  playChime(1040);
  burstConfetti(90);
  launchFirework();
}

function restartExperience() {
  currentIndex = 0;
  finaleStarted = false;
  fireworks = [];
  giftButton.classList.remove("is-open");
  fireworksCanvas.classList.remove("is-visible");
  playBackgroundMusic("");
  showScreen(welcomeScreen);
  topBar.classList.remove("is-visible");
  progressFill.style.width = "0%";
  remainingLabel.textContent = `${surprises.length} surprises remain`;
  stepLabel.textContent = "A little magic is waiting";
}

// Canvas sizes need to match the screen, especially after phone rotation.
function resizeCanvases() {
  [particleCanvas, fireworksCanvas].forEach((canvas) => {
    canvas.width = window.innerWidth * window.devicePixelRatio;
    canvas.height = window.innerHeight * window.devicePixelRatio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
  });

  particleContext.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
  fireworksContext.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
}

// Floating particles are always present to make the page feel alive.
function createParticles() {
  particles = Array.from({ length: 70 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: 1 + Math.random() * 3,
    speed: 0.25 + Math.random() * 0.75,
    alpha: 0.25 + Math.random() * 0.6
  }));
}

function drawParticles() {
  particleContext.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles.forEach((particle) => {
    particle.y -= particle.speed;

    if (particle.y < -10) {
      particle.y = window.innerHeight + 10;
      particle.x = Math.random() * window.innerWidth;
    }

    particleContext.beginPath();
    particleContext.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    particleContext.fillStyle = `rgba(255, 255, 255, ${particle.alpha})`;
    particleContext.fill();
  });

  requestAnimationFrame(drawParticles);
}

function launchFirework() {
  const centerX = 60 + Math.random() * (window.innerWidth - 120);
  const centerY = 70 + Math.random() * (window.innerHeight * 0.45);
  const colors = ["#ffd166", "#ff7aa8", "#8af3d2", "#9bd7ff"];

  for (let index = 0; index < 44; index += 1) {
    const angle = (Math.PI * 2 * index) / 44;
    const speed = 1.6 + Math.random() * 3.2;

    fireworks.push({
      x: centerX,
      y: centerY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 70,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function drawFireworks() {
  fireworksContext.clearRect(0, 0, window.innerWidth, window.innerHeight);

  fireworks = fireworks.filter((spark) => {
    spark.x += spark.vx;
    spark.y += spark.vy;
    spark.vy += 0.025;
    spark.life -= 1;

    fireworksContext.beginPath();
    fireworksContext.arc(spark.x, spark.y, 2.2, 0, Math.PI * 2);
    fireworksContext.fillStyle = spark.color;
    fireworksContext.globalAlpha = Math.max(spark.life / 70, 0);
    fireworksContext.fill();
    fireworksContext.globalAlpha = 1;

    return spark.life > 0;
  });

  if (finaleStarted && Math.random() < 0.035) {
    launchFirework();
  }

  requestAnimationFrame(drawFireworks);
}

beginButton.addEventListener("click", revealFirstSurprise);
nextButton.addEventListener("click", revealNextSurprise);
giftButton.addEventListener("click", openGift);
restartButton.addEventListener("click", restartExperience);

window.addEventListener("resize", () => {
  resizeCanvases();
  createParticles();
});

resizeCanvases();
createParticles();
drawParticles();
drawFireworks();
