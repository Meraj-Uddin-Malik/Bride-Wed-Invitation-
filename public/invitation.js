const intro = document.getElementById("intro");
const music = document.getElementById("music-toggle");

const audio = new Audio("/bismila.mp3?v=1");
audio.loop = true;
audio.volume = 0.38;

let musicPlaying = false;

function syncMusic() {
  music.querySelector("#music-label").textContent = musicPlaying
    ? "Music on"
    : "Music off";

  music.setAttribute(
    "aria-label",
    musicPlaying
      ? "Pause background music"
      : "Play background music"
  );
}

function startMusic() {
  if (audio.currentTime < 43) {
    audio.currentTime = 43;
  }

  audio
    .play()
    .then(() => {
      musicPlaying = true;
      syncMusic();
    })
    .catch(() => {
      musicPlaying = false;
      syncMusic();
    });
}

music.onclick = () => {
  if (musicPlaying) {
    audio.pause();
    musicPlaying = false;
    syncMusic();
  } else {
    startMusic();
  }
};


/* =========================================================
   PETAL SHOWER
========================================================= */

function shower() {
  const field = document.getElementById("petal-field");

  if (!field) return;

  field.innerHTML = "";

  const reduced = matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reduced) return;

  /* soft petals */
  for (let i = 0; i < 40; i++) {
    const petal = document.createElement("i");

    petal.className = "petal";

    petal.style.setProperty(
      "--x",
      Math.random() * 100 + "%"
    );

    petal.style.setProperty(
      "--size",
      8 + Math.random() * 12 + "px"
    );

    petal.style.setProperty(
      "--turn",
      Math.random() * 360 + "deg"
    );

    petal.style.setProperty(
      "--drift",
      -85 + Math.random() * 170 + "px"
    );

    petal.style.setProperty(
      "--dur",
      4.5 + Math.random() * 2.8 + "s"
    );

    petal.style.setProperty(
      "--delay",
      Math.random() * 1.6 + "s"
    );

    field.appendChild(petal);
  }

  /* glowing stars */
  for (let i = 0; i < 28; i++) {
    const star = document.createElement("span");

    star.className = "celebration-star";
    star.textContent = Math.random() > 0.45 ? "✦" : "✧";

    star.style.left =
      3 + Math.random() * 94 + "%";

    star.style.top =
      4 + Math.random() * 82 + "%";

    star.style.setProperty(
      "--star-size",
      10 + Math.random() * 15 + "px"
    );

    star.style.setProperty(
      "--star-delay",
      Math.random() * 2.2 + "s"
    );

    star.style.setProperty(
      "--star-dur",
      1.8 + Math.random() * 1.7 + "s"
    );

    field.appendChild(star);
  }

  /* real-style white blossom rain */
  for (let i = 0; i < 18; i++) {
    const bloom = document.createElement("span");

    bloom.className = "white-bloom";

    bloom.style.left =
      5 + Math.random() * 90 + "%";

    bloom.style.setProperty(
      "--bloom-size",
      14 + Math.random() * 16 + "px"
    );

    bloom.style.setProperty(
      "--bloom-delay",
      Math.random() * 1.7 + "s"
    );

    bloom.style.setProperty(
      "--bloom-dur",
      5 + Math.random() * 2.3 + "s"
    );

    bloom.style.setProperty(
      "--bloom-drift",
      -70 + Math.random() * 140 + "px"
    );

    field.appendChild(bloom);
  }
}


/* =========================================================
   INVITATION OPENING
========================================================= */


document.getElementById("open").onclick = () => {
  if (intro.classList.contains("opening")) return;

  const reduced = matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  intro.classList.add("opening");

  music.hidden = false;
  startMusic();

  /* 1. Move the wax seal */
  intro.classList.add("seal-moving");

  /* 2. Begin opening the doors and reveal invitation behind them */
  setTimeout(() => {
    document.body.classList.remove("invitation-closed");
    document.body.classList.add("ceremony");

    const heroItems = document.querySelectorAll(
      ".hero .wedding-ayah, " +
      ".hero .walima-hosts, " +
      ".hero .walima-invite, " +
      ".hero .walima-names, " +
      ".hero .walima-blessing, " +
      ".hero .ornament"
    );

    if (!reduced) setTimeout(() => {
      heroItems.forEach((item, index) => {
        item.animate(
          [
            {
              opacity: 0,
              translate: "0 18px"
            },
            {
              opacity: 1,
              translate: "0 0"
            }
          ],
          {
            duration: 900,
            delay: index * 140,
            easing: "cubic-bezier(.22,.8,.3,1)",
            fill: "both"
          }
        );
      });
    }, 1000);
    intro.classList.add("doors-opening");
  }, reduced ? 20 : 550);

  /* 3. Seal disappears only AFTER it has moved */
  setTimeout(() => {
    intro.classList.add("seal-gone");
  }, reduced ? 40 : 1100);

  /* Remove intro after doors finish */
  setTimeout(() => {
    intro.classList.add("finished");

    const heading = document.querySelector("h1");

    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  }, reduced ? 100 : 2700);
};

/* =========================================================
   COUNTDOWN
========================================================= */

let wedding = new Date("2027-01-10T19:00:00+05:00");

function tick() {
  if (!wedding) return;

  const n = Math.max(
    0,
    wedding - Date.now()
  );

  const values = {
    days: Math.floor(n / 864e5),

    hours:
      Math.floor(n / 36e5) % 24,

    minutes:
      Math.floor(n / 6e4) % 60,

    seconds:
      Math.floor(n / 1e3) % 60,
  };

  for (
    const [key, value] of Object.entries(values)
  ) {
    const element =
      document.getElementById(key);

    if (element) {
      element.textContent =
        String(value).padStart(2, "0");
    }
  }
}

tick();
setInterval(tick, 1000);


/* =========================================================
   EVENT DATA
========================================================= */

const ids = [
  "nikkah",
  "mehndi",
  "walima",
];

function prettyDate(date) {
  return new Intl.DateTimeFormat(
    "en-GB",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Karachi",
    }
  ).format(
    new Date(
      date + "T12:00:00+05:00"
    )
  );
}

function prettyTime(time) {
  const [h, m] = time
    .split(":")
    .map(Number);

  return `${h % 12 || 12}:${String(
    m
  ).padStart(2, "0")} ${
    h >= 12 ? "PM" : "AM"
  }`;
}




/* =========================================================
   SCRATCH CARD
========================================================= */

const c =
  document.getElementById(
    "scratch"
  );

const ctx = c.getContext("2d");

let scratched = false;
let down = false;
let last = null;
let moves = 0;


function paint() {
  if (scratched) return;

  const previous = document.createElement("canvas");
  if (moves > 0 && c.width && c.height) {
    previous.width = c.width;
    previous.height = c.height;
    previous.getContext("2d").drawImage(c, 0, 0);
  }

  const b =
    c.getBoundingClientRect();

  const ratio =
    devicePixelRatio || 1;

  c.width =
    b.width * ratio;

  c.height =
    b.height * ratio;

  ctx.setTransform(
    1,
    0,
    0,
    1,
    0,
    0
  );

  ctx.scale(
    ratio,
    ratio
  );


  if (previous.width && moves > 0) {
    ctx.drawImage(previous, 0, 0, b.width, b.height);
    return;
  }

  const g =
    ctx.createLinearGradient(
      0,
      0,
      b.width,
      b.height
    );

  g.addColorStop(
    0,
    "#800020"
  );

  g.addColorStop(
    0.4,
    "#591426"
  );

  g.addColorStop(
    1,
    "#380B19"
  );


  ctx.fillStyle = g;

  ctx.fillRect(
    0,
    0,
    b.width,
    b.height
  );


  for (
    let i = 0;
    i < 1000;
    i++
  ) {
    ctx.fillStyle =
      i % 3
        ? "#D4AF7755"
        : "#FFF5E755";

    ctx.fillRect(
      Math.random() *
        b.width,

      Math.random() *
        b.height,

      1.2,
      1.2
    );
  }


  ctx.textAlign =
    "center";

  ctx.fillStyle =
    "#FFF5E7";


  ctx.font =
    "italic 30px Georgia";

  ctx.fillText(
    "A little surprise",
    b.width / 2,
    b.height * 0.43
  );


  ctx.font =
    "13px Georgia";

  ctx.fillText(
    "SCRATCH TO REVEAL",
    b.width / 2,
    b.height * 0.54
  );


  ctx.font =
    "22px Georgia";

  ctx.fillText(
    "✦",
    b.width / 2,
    b.height * 0.66
  );
}


let celebrationPlayed = false;

function celebrationBurst() {
  if (celebrationPlayed || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  celebrationPlayed = true;

  const layer = document.createElement("div");
  layer.className = "reveal-celebration";
  layer.setAttribute("aria-hidden", "true");

  const colors = [
    "#D4AF77",
    "#D4AF77",
    "#591426",
    "#FFF5E7",
    "#D4AF77"
  ];

  const shapes = ["square", "circle", "strip"];

  for (let i = 0; i < 150; i++) {
    const piece = document.createElement("i");

    const fromLeft = i % 2 === 0;
    const angle =
      fromLeft
        ? 20 + Math.random() * 55
        : 105 + Math.random() * 55;

    const distance = 220 + Math.random() * 430;

    piece.className =
      "celebration-piece " +
      shapes[Math.floor(Math.random() * shapes.length)];

    piece.style.setProperty(
      "--color",
      colors[Math.floor(Math.random() * colors.length)]
    );

    piece.style.setProperty(
      "--start-x",
      fromLeft ? "5vw" : "95vw"
    );

    piece.style.setProperty(
      "--angle",
      angle + "deg"
    );

    piece.style.setProperty(
      "--distance",
      distance + "px"
    );

    piece.style.setProperty(
      "--rotate",
      (360 + Math.random() * 900) + "deg"
    );

    piece.style.setProperty(
      "--delay",
      (Math.random() * 0.18) + "s"
    );

    piece.style.setProperty(
      "--duration",
      (2.4 + Math.random() * 1.8) + "s"
    );

    layer.appendChild(piece);
  }

  document.body.appendChild(layer);

  setTimeout(() => {
    layer.remove();
  }, 4800);
}

function reveal() {
  if (scratched) return;
  scratched = true;
  document.getElementById("revealed-date").removeAttribute("aria-hidden");
  document.getElementById("reveal").setAttribute("aria-expanded", "true");
  document.getElementById("reveal").textContent = "Date revealed";
  document.getElementById("reveal-status").textContent = "Our celebration: 10 January 2027";

  c.hidden = true;

  down = false;

  celebrationBurst();
}


paint();

window.addEventListener(
  "resize",
  paint
);


function erase(e) {
  if (!down) return;

  e.preventDefault();

  const r =
    c.getBoundingClientRect();

  const x =
    e.clientX - r.left;

  const y =
    e.clientY - r.top;


  ctx.globalCompositeOperation =
    "destination-out";

  ctx.lineWidth = 42;

  ctx.lineCap =
    "round";


  ctx.beginPath();

  ctx.moveTo(
    last?.x ?? x,
    last?.y ?? y
  );

  ctx.lineTo(x, y);

  ctx.stroke();


  ctx.beginPath();

  ctx.arc(
    x,
    y,
    21,
    0,
    Math.PI * 2
  );

  ctx.fill();


  last = {
    x,
    y,
  };


  if (
    ++moves % 12 ===
    0
  ) {
    const pixels =
      ctx.getImageData(
        0,
        0,
        c.width,
        c.height
      ).data;

    let clear = 0;
    let total = 0;


    for (
      let i = 3;
      i <
      pixels.length;
      i += 160
    ) {
      total++;

      if (
        pixels[i] < 30
      ) {
        clear++;
      }
    }


    if (
      clear / total >
      0.24
    ) {
      reveal();
    }
  }
}


c.addEventListener(
  "pointerdown",
  (e) => {
    down = true;

    last = null;

    c.setPointerCapture(
      e.pointerId
    );

    erase(e);
  }
);


c.addEventListener(
  "pointermove",
  erase
);


c.addEventListener(
  "pointerup",
  () => {
    down = false;
    last = null;
  }
);


c.addEventListener(
  "pointercancel",
  () => {
    down = false;
    last = null;
  }
);


const revealButton = document.getElementById("reveal");

if (revealButton) {
  revealButton.onclick = reveal;
}


/* =========================================================
   EVENT THEME CELEBRATIONS
========================================================= */

const celebratedEvents = new Set();

function eventCelebrationBurst(event) {
  if (!event?.id || celebratedEvents.has(event.id) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const themes = {
    "event-nikkah": [
      "#591426",
      "#D4AF77",
      "#D4AF77",
      "#FFF5E7"
    ],

    "event-mehndi": [
      "#800020",
      "#591426",
      "#D4AF77",
      "#FFF5E7"
    ],

    "event-baraat": [
      "#591426",
      "#800020",
      "#D4AF77",
      "#FFF5E7"
    ],

    "event-walima": [
      "#380B19",
      "#800020",
      "#D4AF77",
      "#FFF5E7"
    ],

    "event-rukhsati": [
      "#800020",
      "#591426",
      "#D4AF77",
      "#FFF5E7"
    ]
  };

  const colors = themes[event.id];
  if (!colors) return;

  celebratedEvents.add(event.id);

  const rect = event.getBoundingClientRect();

  const originY = Math.min(
    window.innerHeight - 80,
    Math.max(100, rect.top + Math.min(rect.height * 0.30, 180))
  );

  const layer = document.createElement("div");
  layer.className = "event-celebration";
  layer.setAttribute("aria-hidden", "true");

  const shapes = ["square", "circle", "strip"];

  for (let i = 0; i < 72; i++) {
    const piece = document.createElement("i");
    const fromLeft = i % 2 === 0;

    piece.className =
      "event-confetti " +
      shapes[Math.floor(Math.random() * shapes.length)];

    piece.style.setProperty(
      "--event-color",
      colors[Math.floor(Math.random() * colors.length)]
    );

    piece.style.setProperty(
      "--event-x",
      fromLeft ? "8vw" : "92vw"
    );

    piece.style.setProperty(
      "--event-y",
      originY + "px"
    );

    piece.style.setProperty(
      "--event-move-x",
      (
        (fromLeft ? 1 : -1) *
        (80 + Math.random() * 250)
      ) + "px"
    );

    piece.style.setProperty(
      "--event-rise",
      -(100 + Math.random() * 230) + "px"
    );

    piece.style.setProperty(
      "--event-fall",
      (180 + Math.random() * 300) + "px"
    );

    piece.style.setProperty(
      "--event-spin",
      (360 + Math.random() * 800) + "deg"
    );

    piece.style.setProperty(
      "--event-delay",
      (Math.random() * 0.15) + "s"
    );

    piece.style.setProperty(
      "--event-duration",
      (1.8 + Math.random() * 1.1) + "s"
    );

    layer.appendChild(piece);
  }

  document.body.appendChild(layer);

  setTimeout(() => {
    layer.remove();
  }, 3400);
}

/* =========================================================
   SCROLL REVEAL ANIMATIONS
========================================================= */

if (
  "IntersectionObserver" in
    window &&
  !matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches
) {
  const targets =
    document.querySelectorAll(
      ".story .section-title," +
      ".scratch-section .section-title," +
      ".events>.section-title," +
      ".event," +
      ".scratch-wrap"
    );


  const observer =
    new IntersectionObserver(
      (entries) => {
        for (
          const entry of
          entries
        ) {
          if (
            entry.isIntersecting
          ) {
            entry.target.classList.add(
              "in-view"
            );

            if (
              entry.target.matches(
                ".scratch-section .section-title"
              )
            ) {
              const scratchItems = document.querySelectorAll(
                ".scratch-section .eyebrow, " +
                ".scratch-section .section-title, " +
                ".scratch-section .section-copy, " +
                ".scratch-section .scratch-wrap"
              );

              scratchItems.forEach((item, index) => {
                item.animate(
                  [
                    {
                      opacity: 0,
                      translate: "0 18px"
                    },
                    {
                      opacity: 1,
                      translate: "0 0"
                    }
                  ],
                  {
                    duration: 900,
                    delay: index * 140,
                    easing: "cubic-bezier(.22,.8,.3,1)",
                    fill: "both"
                  }
                );
              });
            }

            /* Event sections — left to right reveal */
            if (entry.target.matches(".event")) {

              eventCelebrationBurst(entry.target);

              const eventItems = entry.target.querySelectorAll(
                ":scope > .event-number, " +
                ":scope > .nikkah-header, " +
                ":scope > .nikkah-timeline, " +
                ":scope > .nikkah-venue, " +
                ":scope > .celebration-header, " +
                ":scope > .celebration-motif, " +
                ":scope > .baraat-royal-mark, " +
                ":scope > .walima-monogram, " +
                ":scope > .mehndi-event-timeline, " +
                ":scope > .baraat-event-timeline, " +
                ":scope > .walima-event-timeline, " +
                ":scope > .celebration-details, " +
                ":scope > .celebration-footer"
              );

              eventItems.forEach((item, index) => {
                item.animate(
                  [
                    {
                      opacity: 0,
                      translate: "0 18px"
                    },
                    {
                      opacity: 1,
                      translate: "0 0"
                    }
                  ],
                  {
                    duration: 850,
                    delay: index * 100,
                    easing: "cubic-bezier(.22,.8,.3,1)",
                    fill: "both"
                  }
                );
              });
            }

            if (entry.target.matches(".story .section-title")) {
              const storyItems = document.querySelectorAll(
                ".story .eyebrow, " +
                ".story .section-title, " +
                ".story .divider, " +
                ".story .section-copy, " +
                ".story .wedding-countdown"
              );

              storyItems.forEach((item, index) => {
                item.animate(
                  [
                    {
                      opacity: 0,
                      translate: "0 18px"
                    },
                    {
                      opacity: 1,
                      translate: "0 0"
                    }
                  ],
                  {
                    duration: 900,
                    delay: index * 140,
                    easing: "cubic-bezier(.22,.8,.3,1)",
                    fill: "both"
                  }
                );
              });
            }

            observer.unobserve(
              entry.target
            );
          }
        }
      },
      {
        threshold: 0.08,

        rootMargin:
          "0px 0px 70px 0px",
      }
    );


  document.body.classList.add(
    "motion-ready"
  );


  targets.forEach(
    (target) =>
      observer.observe(
        target
      )
  );
}

/* =========================================================
   Privacy + Closing premium scroll reveal
   ========================================================= */

(() => {
  const premiumSections = document.querySelectorAll(
    ".receiving-section, .privacy-request, .final-closing"
  );

  if (!premiumSections.length) return;

  if (!("IntersectionObserver" in window)) {
    premiumSections.forEach((section) => {
      section.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, revealObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  premiumSections.forEach((section) => {
    observer.observe(section);
  });
})();

