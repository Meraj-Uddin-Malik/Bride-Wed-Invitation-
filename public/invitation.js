/* Royal Burgundy invitation: native dialogs, scroll snapping, and no UI dependencies. */
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
const intro = document.getElementById("intro");
const music = document.getElementById("music-toggle");
const audio = new Audio("/bismila.mp3?v=1");
audio.preload = "none";
audio.loop = true;
audio.volume = 0.38;

function syncMusic() {
  const playing = !audio.paused;
  document.getElementById("music-label").textContent = playing ? "Music on" : "Music off";
  music.setAttribute("aria-pressed", String(playing));
  music.setAttribute("aria-label", playing ? "Music on. Pause background music" : "Music off. Play background music");
}

function startMusic() {
  const seekToIntro = () => { if (audio.currentTime < 43) audio.currentTime = 43; };
  if (audio.readyState >= 1) seekToIntro();
  else audio.addEventListener("loadedmetadata", seekToIntro, { once: true });
  audio.play().then(syncMusic).catch(syncMusic);
}
audio.addEventListener("play", syncMusic);
audio.addEventListener("pause", syncMusic);
music.addEventListener("click", () => {
  if (audio.paused) startMusic();
  else audio.pause();
});

function gentlyReveal(element, delay = 0) {
  if (motionPreference.matches) return;
  const animation = element.animate(
    [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
    { duration: 500, delay, easing: "cubic-bezier(.22,.8,.3,1)", fill: "backwards" }
  );
  animation.finished.then(() => animation.cancel()).catch(() => {});
}

/* Seal releases before the two halves rotate from their outside hinges. */
document.getElementById("open").addEventListener("click", () => {
  if (intro.classList.contains("opening")) return;
  const reduced = motionPreference.matches;
  intro.classList.add("opening", "seal-moving");
  music.hidden = false;
  startMusic();
  setTimeout(() => {
    document.body.classList.remove("invitation-closed");
    intro.classList.add("doors-opening");
  }, reduced ? 0 : 400);
  setTimeout(() => intro.classList.add("seal-gone"), reduced ? 0 : 850);
  setTimeout(() => {
    intro.classList.add("finished");
    const heading = document.querySelector("h1");
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    gentlyReveal(document.querySelector(".invitation-copy"));
  }, reduced ? 50 : 2100);
});

/* Confirmed countdown: Rukhsati guest arrival, 11:00 AM Pakistan Standard Time. */
const wedding = new Date("2027-01-10T11:00:00+05:00");
function tick() {
  const remaining = Math.max(0, wedding.getTime() - Date.now());
  const values = {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor(remaining / 3600000) % 24,
    minutes: Math.floor(remaining / 60000) % 60,
    seconds: Math.floor(remaining / 1000) % 60,
  };
  for (const [id, value] of Object.entries(values)) {
    const node = document.getElementById(id);
    const text = String(value).padStart(2, "0");
    if (node.textContent !== text) node.textContent = text;
  }
}
let countdownTimer;
function syncCountdown() {
  clearInterval(countdownTimer);
  tick();
  if (!document.hidden) countdownTimer = setInterval(tick, 1000);
}
syncCountdown();
document.addEventListener("visibilitychange", syncCountdown);

/* Canvas and pointer coordinates share CSS-pixel bounds, including after resize. */
const canvas = document.getElementById("scratch");
const context = canvas.getContext("2d", { willReadFrequently: true });
const revealButton = document.getElementById("reveal");
const theme = getComputedStyle(document.documentElement);
const burgundy = theme.getPropertyValue("--burgundy").trim();
const wine = theme.getPropertyValue("--wine").trim();
const gold = theme.getPropertyValue("--gold").trim();
const ivory = theme.getPropertyValue("--ivory").trim();
let revealed = false;
let scratching = false;
let hasScratched = false;
let lastPoint = null;
let moves = 0;

function paintScratch() {
  if (revealed || !context) return;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const previous = document.createElement("canvas");
  if (hasScratched) {
    previous.width = canvas.width;
    previous.height = canvas.height;
    previous.getContext("2d").drawImage(canvas, 0, 0);
  }
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(rect.width * ratio);
  canvas.height = Math.round(rect.height * ratio);
  context.scale(ratio, ratio);
  if (hasScratched) {
    context.drawImage(previous, 0, 0, rect.width, rect.height);
    return;
  }
  const gradient = context.createLinearGradient(0, 0, rect.width, rect.height);
  gradient.addColorStop(0, burgundy);
  gradient.addColorStop(1, wine);
  context.fillStyle = gradient;
  context.fillRect(0, 0, rect.width, rect.height);
  context.globalAlpha = 0.23;
  context.fillStyle = gold;
  for (let y = 13; y < rect.height; y += 18) {
    for (let x = 13; x < rect.width; x += 18) context.fillRect(x, y, 1, 1);
  }
  context.globalAlpha = 1;
  context.textAlign = "center";
  context.fillStyle = ivory;
  context.font = '500 26px "Cormorant Garamond", Georgia, serif';
  context.fillText("A little surprise", rect.width / 2, rect.height * 0.43);
  context.font = '400 10px "Jost", Arial, sans-serif';
  context.fillText("SCRATCH TO REVEAL", rect.width / 2, rect.height * 0.64);
  context.fillStyle = gold;
  context.fillText("✦", rect.width / 2, rect.height * 0.82);
}

function celebrateReveal() {
  if (motionPreference.matches) return;
  const layer = document.createElement("span");
  layer.className = "reveal-sparkles";
  layer.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 18; i++) {
    const piece = document.createElement("i");
    piece.style.setProperty("--x", `${8 + Math.random() * 84}%`);
    piece.style.setProperty("--delay", `${Math.random() * .2}s`);
    piece.style.setProperty("--sparkle-color", i % 3 ? gold : burgundy);
    layer.append(piece);
  }
  document.querySelector(".scratch-wrap").append(layer);
  setTimeout(() => layer.remove(), 1300);
}
function reveal() {
  if (revealed) return;
  revealed = true;
  scratching = false;
  canvas.hidden = true;
  document.querySelector(".story").hidden = false;
  document.getElementById("events").hidden = false;
  document.getElementById("revealed-date").removeAttribute("aria-hidden");
  revealButton.setAttribute("aria-expanded", "true");
  revealButton.textContent = "Date revealed";
  document.getElementById("reveal-status").textContent = `Our celebration: ${document.getElementById("reveal-date").textContent.trim()}`;
  celebrateReveal();
}
function checkScratchCoverage() {
  if (revealed || !context || !hasScratched) return;
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  let clear = 0;
  let total = 0;
  for (let i = 3; i < pixels.length; i += 160) {
    total++;
    if (pixels[i] < 30) clear++;
  }
  if (clear / total > .24) reveal();
}
function scratch(event) {
  if (!scratching || revealed || !context) return;
  event.preventDefault();
  const rect = canvas.getBoundingClientRect();
  const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
  context.globalCompositeOperation = "destination-out";
  context.lineWidth = 34;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(lastPoint?.x ?? point.x, lastPoint?.y ?? point.y);
  context.lineTo(point.x, point.y);
  context.stroke();
  context.beginPath();
  context.arc(point.x, point.y, 17, 0, Math.PI * 2);
  context.fill();
  hasScratched = true;
  lastPoint = point;
  if (++moves % 10 === 0) checkScratchCoverage();
}
canvas.addEventListener("pointerdown", event => {
  if (!context || revealed) return;
  scratching = true;
  lastPoint = null;
  canvas.setPointerCapture(event.pointerId);
  scratch(event);
});
canvas.addEventListener("pointermove", scratch);
for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
  canvas.addEventListener(type, () => {
    scratching = false;
    lastPoint = null;
    checkScratchCoverage();
  });
}
revealButton.addEventListener("click", reveal);
let scratchFrame;
const scratchObserver = new ResizeObserver(() => {
  cancelAnimationFrame(scratchFrame);
  scratchFrame = requestAnimationFrame(paintScratch);
});
scratchObserver.observe(document.querySelector(".scratch-wrap"));
document.fonts.ready.then(paintScratch);
paintScratch();

/* Native <dialog> supplies focus containment and Escape behavior. */
for (const trigger of document.querySelectorAll("[data-event-dialog]")) {
  const dialog = document.getElementById(trigger.dataset.eventDialog);
  trigger.addEventListener("click", () => {
    dialog.showModal();
    document.body.classList.add("dialog-open");
    gentlyReveal(dialog);
  });
  dialog.querySelector("[data-close-dialog]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("keydown", event => {
    if (event.key !== "Tab") return;
    const controls = [...dialog.querySelectorAll('button:not([disabled]), a[href], iframe[src], [tabindex="0"]')]
      .filter(element => element.getClientRects().length > 0);
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");
    trigger.focus({ preventScroll: true });
  });
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}
for (const button of document.querySelectorAll("[data-map-toggle]")) {
  button.addEventListener("click", () => {
    const preview = document.getElementById(button.dataset.mapToggle);
    const iframe = preview.querySelector("iframe");
    const opening = preview.hidden;
    if (opening && !iframe.hasAttribute("src")) iframe.src = iframe.dataset.src;
    preview.hidden = !opening;
    button.setAttribute("aria-expanded", String(opening));
    button.textContent = opening ? "Hide map" : "Show map";
  });
}

/* Scroll snapping works without JavaScript; controls and arrow keys enhance it. */
const rail = document.getElementById("event-rail");
const cards = [...rail.children];
const previousEvent = document.getElementById("event-previous");
const nextEvent = document.getElementById("event-next");
let activeEvent = 0;
function syncRail() {
  const overflow = rail.scrollWidth > rail.clientWidth + 2;
  document.getElementById("rail-tools").hidden = !overflow;
  const positions = cards.map(card => card.offsetLeft - cards[0].offsetLeft);
  activeEvent = positions.reduce((best, position, index) => Math.abs(position - rail.scrollLeft) < Math.abs(positions[best] - rail.scrollLeft) ? index : best, 0);
  previousEvent.disabled = rail.scrollLeft <= 2;
  nextEvent.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
  document.getElementById("event-progress").textContent = `${activeEvent + 1} / ${cards.length}`;
}
function showEvent(index) {
  const card = cards[Math.max(0, Math.min(cards.length - 1, index))];
  rail.scrollTo({ left: card.offsetLeft - cards[0].offsetLeft, behavior: motionPreference.matches ? "instant" : "smooth" });
}
previousEvent.addEventListener("click", () => showEvent(activeEvent - 1));
nextEvent.addEventListener("click", () => showEvent(activeEvent + 1));
rail.addEventListener("keydown", event => {
  if (event.target !== rail || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
  event.preventDefault();
  const index = event.key === "Home" ? 0 : event.key === "End" ? cards.length - 1 : activeEvent + (event.key === "ArrowRight" ? 1 : -1);
  showEvent(index);
});
let railFrame;
rail.addEventListener("scroll", () => {
  cancelAnimationFrame(railFrame);
  railFrame = requestAnimationFrame(syncRail);
}, { passive: true });
new ResizeObserver(syncRail).observe(rail);
syncRail();

/* One observer; no hidden content if scripting or animation is unavailable. */
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      gentlyReveal(entry.target);
      observer.unobserve(entry.target);
    }
  }, { threshold: .12 });
  document.querySelectorAll(".story .section-title, .scratch-wrap, .section-heading, .receiving-title, .closing-title").forEach(element => observer.observe(element));
}
motionPreference.addEventListener("change", event => {
  if (event.matches) document.getAnimations().forEach(animation => animation.cancel());
});
