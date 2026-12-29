/* =========================================================================
   HEIRLOOM NEW YEAR GIFT (2022 — 2027) — PURE VANILLA JS
   Features all 10 uploaded photos (properly oriented), exact message,
   password 2027, 2022-2027 live counter, scroll reveal, confetti & audio.
   ========================================================================= */

const STORE_KEY = "janna_maryam_2027_v4";
const DEFAULT_AUDIO_SRC = "/assets/audio/our_song.mp3";

const DEFAULTS = {
  name: "Maryam",
  password: "2027",
  startDate: "2022-01-01",
  letterTitle: "كل سنه وانتي اغلي واهم واقرب حد ليا ♥️🥹",
  letter: [
    "مهما اتكلمت ووصفت قد ايه انا بحبك مش هقدر اوصف انتي عارفه اني مش بعرف اقول كلام حلو بس كل كلمه بخرجها حلوه بتكون من قلبي بجد حقيقي انتي مش مجرد صاحبه عاديه انتي اختي واكتر.",
    "انا بحب كل وقت بنقضيه سوا وكل لحظه انتي موجوده فيها معايا كنتي معايا ف اوحش فتره فحياتي وساعدتني اتخطاها عمر اللي بيننا مافي كلام يقدر يشرحو ولا حد هيفهمو بس فعلا انا بحمد ربنا انو رزقني صاحبه زيك بجد يبختي بيكي.",
    "عمري مكنت اتخيل ان علاقتي بحد من صحابي تكون زي علاقتي انا وانتي لدرجه ان اخواتي بيغيرو عليا منك لما بناديهم ب اسمك 😂♥️ محدش يقدر ياخد مكانك ف قلبي وانا واثقه ان محدش يقدر ياخد مكاني ف قلبك هتفضلي اختي وصحبتي لاخر العمر.",
    "مش عارفه ارتب كلامي اللي بيجي ف بالي بكتبو بس ف النهايه احب اقولك انك غاليه عندي اوي والحب هو ان قلوبنا تفضل متعلقه ببعض حتي لو كنا ف اماكن مختلفه ومش بنشوف بعض كتير بس بجد عمري ما هلاقي زيك ♥️🫂"
  ].join("\n\n"),
  secret:
    "لو هختار حد النهاردة أو بكرة أو بعدين دايماً اختياري هيكون إنتِ.. بحبك ♥️",
  photos: [
    {
      title: "Always love you",
      lang: "en",
      src: "/assets/photos/p3_keychain.jpg",
      bw: false
    },
    {
      title: "",
      lang: "en",
      src: "/assets/photos/p7_tree.jpg",
      bw: false
    },
    {
      title: "صاحبة النهاردة وبكرة وكل الأيام",
      lang: "ar",
      src: "/assets/photos/p1_street.jpg",
      bw: true
    },
    {
      title: "",
      lang: "en",
      src: "/assets/photos/p8_mirror.jpg",
      bw: false
    },
    {
      title: "يومي معاكي دايماً مختلف",
      lang: "ar",
      src: "/assets/photos/p2_shutter.jpg",
      bw: true
    },
    {
      title: "",
      lang: "en",
      src: "/assets/photos/p5_heart.jpg",
      bw: false
    },
    {
      title: "",
      lang: "en",
      src: "/assets/photos/p6_flower.jpg",
      bw: true
    },
    {
      title: "",
      lang: "en",
      src: "/assets/photos/p4_sunny.jpg",
      bw: false
    },
    {
      title: "",
      lang: "en",
      src: "/assets/photos/p9_home.jpg",
      bw: true
    },
    {
      title: "Forever & Always",
      lang: "en",
      src: "/assets/photos/p10_walk.jpg",
      bw: false
    }
  ]
};

let state = loadState();
let playing = false;
let audioMode = "custom";
let customAudioUrl = "";
let customAudioName = "الأغنية المختارة";
let counterTimer = null;
let currentLbIndex = 0;

const $ = (id) => document.getElementById(id);

const els = {
  snow: $("snowCanvas"),
  burst: $("burstCanvas"),
  lockScreen: $("lockScreen"),
  lockForm: $("lockForm"),
  passwordInput: $("passwordInput"),
  lockBtn: document.querySelector(".lock-btn"),
  giftPage: $("giftPage"),

  letterTitle: $("letterTitle"),
  letterText: $("letterText"),

  recordBtn: $("recordBtn"),
  recordLabel: $("recordLabel"),
  recordIcon: $("recordIcon"),
  recordCaption: $("recordCaption"),

  cDays: $("cDays"),
  cHours: $("cHours"),
  cMins: $("cMins"),
  cSecs: $("cSecs"),

  gallery: $("gallerySection"),

  giftBoxWrap: $("giftBoxWrap"),
  giftBoxBtn: $("giftBoxBtn"),
  secretCard: $("secretCard"),
  secretText: $("secretText"),

  lightbox: $("lightbox"),
  lightboxImg: $("lightboxImg"),
  lbCaption: $("lbCaption"),
  lbClose: $("lbClose"),
  lbPrev: $("lbPrev"),
  lbNext: $("lbNext"),

  editTrigger: $("editTrigger"),
  editModal: $("editModal"),
  closeEdit: $("closeEdit"),
  editForm: $("editForm"),
  inName: $("inName"),
  inPass: $("inPass"),
  inStartDate: $("inStartDate"),
  inLetterTitle: $("inLetterTitle"),
  inLetter: $("inLetter"),
  inSecret: $("inSecret"),
  inPhotos: $("inPhotos"),
  editPhotosList: $("editPhotosList"),
  inAudio: $("inAudio"),
  clearAudio: $("clearAudio"),
  audioNameHint: $("audioNameHint"),
  resetDefault: $("resetDefault"),

  customAudio: $("customAudio")
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return structuredClone(DEFAULTS);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULTS),
      ...parsed,
      photos:
        Array.isArray(parsed.photos) && parsed.photos.length > 0
          ? parsed.photos
          : structuredClone(DEFAULTS.photos)
    };
  } catch {
    return structuredClone(DEFAULTS);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

/* ---------- Scroll Reveal Observer ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

/* ---------- Render ---------- */
function render() {
  const n = state.name.trim() || "Maryam";
  els.recordLabel.textContent = `For ${n}`;
  els.letterTitle.textContent = state.letterTitle;

  els.letterText.textContent = "";
  state.letter
    .split(/\n{2,}|\r\n\r\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .forEach((line) => {
      const p = document.createElement("p");
      p.textContent = line;
      els.letterText.appendChild(p);
    });

  els.secretText.textContent = state.secret;

  const tilts = [-1.2, 1.0, -0.9, 1.3, -1.1, 0.8];
  els.gallery.textContent = "";

  state.photos.forEach((photo, idx) => {
    const entry = document.createElement("article");
    entry.className = "photo-entry reveal";

    if (photo.title && photo.title.trim()) {
      const heading = document.createElement("h3");
      const isArabic = /[\u0600-\u06FF]/.test(photo.title);
      heading.className = `photo-entry-title ${isArabic ? "is-ar" : "is-en"}`;
      heading.dir = isArabic ? "rtl" : "ltr";
      heading.textContent = photo.title;
      entry.appendChild(heading);
    }

    const frame = document.createElement("button");
    frame.type = "button";
    const matClass = idx % 2 === 0 ? "mat-dots" : "mat-gold";
    frame.className = `polka-frame ${matClass}${photo.bw ? " is-bw" : ""}`;
    frame.style.setProperty("--tilt", `${tilts[idx % tilts.length]}deg`);
    frame.setAttribute("aria-label", photo.title || `Photo ${idx + 1}`);

    const wrap = document.createElement("div");
    wrap.className = "polka-photo-wrap";

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.title || `Memory ${idx + 1}`;
    img.loading = idx < 2 ? "eager" : "lazy";
    img.referrerPolicy = "no-referrer";

    wrap.appendChild(img);
    frame.appendChild(wrap);
    frame.addEventListener("click", () => openLightbox(idx));

    const num = document.createElement("span");
    num.className = "photo-index tabular";
    num.dir = "ltr";
    num.textContent = String(idx + 1).padStart(2, "0");

    entry.appendChild(frame);
    entry.appendChild(num);
    els.gallery.appendChild(entry);
    revealObserver.observe(entry);
  });

  document.querySelectorAll(".gift-page .reveal").forEach((el) => {
    revealObserver.observe(el);
  });

  updateCounter();
}

/* ---------- Live 2022 -> 2027 Counter ---------- */
function updateCounter() {
  const raw = state.startDate || "2022-01-01";
  const start = new Date(`${raw}T00:00:00`);
  const base = Number.isNaN(start.getTime()) ? new Date("2022-01-01T00:00:00") : start;
  let diff = Math.max(0, Math.floor((Date.now() - base.getTime()) / 1000));

  const days = Math.floor(diff / 86400);
  diff %= 86400;
  const hours = Math.floor(diff / 3600);
  diff %= 3600;
  const mins = Math.floor(diff / 60);
  const secs = diff % 60;

  els.cDays.textContent = days.toLocaleString("en-US");
  els.cHours.textContent = String(hours).padStart(2, "0");
  els.cMins.textContent = String(mins).padStart(2, "0");
  els.cSecs.textContent = String(secs).padStart(2, "0");
}

function startCounter() {
  clearInterval(counterTimer);
  updateCounter();
  counterTimer = setInterval(updateCounter, 1000);
}

/* ---------- Lock Screen (Password: 2027) ---------- */
els.passwordInput.addEventListener("input", () => {
  els.lockBtn.classList.toggle("ready", els.passwordInput.value.trim().length > 0);
});

els.lockForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const entered = els.passwordInput.value.trim();
  const expected = (state.password || "2027").trim();

  if (entered !== expected) {
    els.lockForm.classList.remove("shake");
    void els.lockForm.offsetWidth;
    els.lockForm.classList.add("shake");
    els.passwordInput.value = "";
    els.lockBtn.classList.remove("ready");
    return;
  }

  fireBurst(window.innerWidth / 2, window.innerHeight * 0.45, 42);
  els.lockScreen.classList.add("leaving");
  setTimeout(() => {
    els.lockScreen.hidden = true;
    els.giftPage.hidden = false;
    document.body.classList.remove("locked");
    window.scrollTo({ top: 0, behavior: "instant" });
    startCounter();
    // Gently begin Christmas music box after unlock gesture
    if (!playing) setPlaying(true);
  }, 560);
});

/* ---------- Secret Gift Box ---------- */
els.giftBoxBtn.addEventListener("click", () => {
  const r = els.giftBoxBtn.getBoundingClientRect();
  fireBurst(r.left + r.width / 2, r.top + r.height * 0.35, 64);
  els.giftBoxWrap.hidden = true;
  els.secretCard.hidden = false;
});

/* ---------- Lightbox Navigation ---------- */
function openLightbox(idx) {
  currentLbIndex = idx;
  updateLightbox();
  els.lightbox.hidden = false;
}

function updateLightbox() {
  const p = state.photos[currentLbIndex];
  if (!p) return;
  els.lightboxImg.src = p.src;
  els.lightboxImg.alt = p.title || "";
  els.lbCaption.textContent = p.title || "";
}

els.lbClose.addEventListener("click", () => (els.lightbox.hidden = true));
els.lbPrev.addEventListener("click", (e) => {
  e.stopPropagation();
  currentLbIndex = (currentLbIndex - 1 + state.photos.length) % state.photos.length;
  updateLightbox();
});
els.lbNext.addEventListener("click", (e) => {
  e.stopPropagation();
  currentLbIndex = (currentLbIndex + 1) % state.photos.length;
  updateLightbox();
});
els.lightbox.addEventListener("click", (e) => {
  if (e.target === els.lightbox) els.lightbox.hidden = true;
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    els.lightbox.hidden = true;
    els.editModal.hidden = true;
  } else if (!els.lightbox.hidden && e.key === "ArrowLeft") {
    currentLbIndex = (currentLbIndex + 1) % state.photos.length;
    updateLightbox();
  } else if (!els.lightbox.hidden && e.key === "ArrowRight") {
    currentLbIndex = (currentLbIndex - 1 + state.photos.length) % state.photos.length;
    updateLightbox();
  }
});

/* ---------- Soft Web Audio Music Box ---------- */
let audioCtx = null;
let noteTimer = null;
let noteIdx = 0;

const N = {
  C4: 261.63, D4: 293.66, E4: 329.63, Fs4: 369.99, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33
};

const MELODY = [
  [N.D4, 1, N.G4], [N.G4, 1, N.B4], [N.G4, 0.5], [N.A4, 0.5], [N.G4, 0.5], [N.Fs4, 0.5],
  [N.E4, 1, N.C4], [N.E4, 1], [N.E4, 1],
  [N.A4, 1, N.C4], [N.A4, 0.5], [N.B4, 0.5], [N.A4, 0.5], [N.G4, 0.5],
  [N.Fs4, 1, N.D4], [N.D4, 1], [N.D4, 1],
  [N.B4, 1, N.G4], [N.B4, 0.5], [N.C5, 0.5], [N.B4, 0.5], [N.A4, 0.5],
  [N.G4, 1, N.E4], [N.E4, 1], [N.D4, 0.5], [N.D4, 0.5],
  [N.E4, 1, N.C4], [N.A4, 1, N.D4], [N.Fs4, 1],
  [N.G4, 2.5, N.G4], [0, 0.5]
];

function ensureCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
}

function playTone(freq, dur, vol = 0.07) {
  if (!freq || !audioCtx) return;
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(vol, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.6, dur * 1.9));
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + Math.max(0.65, dur * 2));
}

function stepMelody() {
  if (!playing || audioMode !== "synth") return;
  const [freq, beats, bass] = MELODY[noteIdx];
  const ms = beats * 470;
  if (freq) {
    playTone(freq, ms / 1000, 0.07);
    if (bass) playTone(bass / 2, (ms * 1.7) / 1000, 0.036);
  }
  noteIdx = (noteIdx + 1) % MELODY.length;
  noteTimer = setTimeout(stepMelody, ms);
}

function setPlaying(next) {
  playing = next;
  els.recordBtn.classList.toggle("playing", playing);
  els.recordBtn.setAttribute("aria-pressed", String(playing));
  els.recordCaption.textContent = playing ? "PLAYING OUR SONG..." : "TAP THE RECORD TO PLAY";
  els.recordIcon.innerHTML = playing
    ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>'
    : '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"></polygon></svg>';

  clearTimeout(noteTimer);
  if (audioMode === "custom" && els.customAudio.src) {
    if (playing) els.customAudio.play().catch(() => {});
    else els.customAudio.pause();
    return;
  }

  els.customAudio.pause();
  if (playing) {
    ensureCtx();
    stepMelody();
  }
}

els.recordBtn.addEventListener("click", () => setPlaying(!playing));

/* ---------- Discreet Edit Modal ---------- */
let draftPhotos = [];

function renderEditPhotos() {
  els.editPhotosList.textContent = "";
  draftPhotos.forEach((p, idx) => {
    const row = document.createElement("div");
    row.className = "edit-photo-row";

    const img = document.createElement("img");
    img.src = p.src;
    img.alt = "";
    img.referrerPolicy = "no-referrer";

    const input = document.createElement("input");
    input.type = "text";
    input.value = p.title || "";
    input.placeholder = "اختياري";
    input.addEventListener("input", () => {
      draftPhotos[idx].title = input.value;
    });

    const del = document.createElement("button");
    del.type = "button";
    del.className = "edit-del";
    del.textContent = "×";
    del.addEventListener("click", () => {
      draftPhotos.splice(idx, 1);
      renderEditPhotos();
    });

    row.appendChild(img);
    row.appendChild(input);
    row.appendChild(del);
    els.editPhotosList.appendChild(row);
  });
}

function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 800 / img.width);
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.8));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

els.editTrigger.addEventListener("click", () => {
  draftPhotos = state.photos.map((p) => ({ ...p }));
  els.inName.value = state.name;
  els.inPass.value = state.password;
  els.inStartDate.value = state.startDate;
  els.inLetterTitle.value = state.letterTitle;
  els.inLetter.value = state.letter;
  els.inSecret.value = state.secret;
  els.audioNameHint.textContent = customAudioName || "";
  renderEditPhotos();
  els.editModal.hidden = false;
});

els.closeEdit.addEventListener("click", () => (els.editModal.hidden = true));
els.editModal.addEventListener("click", (e) => {
  if (e.target === els.editModal) els.editModal.hidden = true;
});

els.inPhotos.addEventListener("change", async (e) => {
  const files = Array.from(e.target.files || []);
  for (const file of files) {
    try {
      const src = await compressImage(file);
      draftPhotos.push({ title: "", src, bw: draftPhotos.length % 2 === 1 });
    } catch {
      // skip invalid file
    }
  }
  e.target.value = "";
  renderEditPhotos();
});

els.inAudio.addEventListener("change", (e) => {
  const file = (e.target.files || [])[0];
  if (!file) return;
  if (customAudioUrl) URL.revokeObjectURL(customAudioUrl);
  customAudioUrl = URL.createObjectURL(file);
  customAudioName = file.name;
  els.customAudio.src = customAudioUrl;
  audioMode = "custom";
  els.audioNameHint.textContent = file.name;
  if (playing) setPlaying(true);
});

els.clearAudio.addEventListener("click", () => {
  audioMode = "custom";
  customAudioName = "الأغنية المختارة";
  if (customAudioUrl) {
    URL.revokeObjectURL(customAudioUrl);
    customAudioUrl = "";
  }
  els.customAudio.src = DEFAULT_AUDIO_SRC;
  els.audioNameHint.textContent = customAudioName;
  if (playing) setPlaying(true);
});

els.editForm.addEventListener("submit", (e) => {
  e.preventDefault();
  state = {
    name: els.inName.value.trim() || DEFAULTS.name,
    password: els.inPass.value.trim() || DEFAULTS.password,
    startDate: els.inStartDate.value || DEFAULTS.startDate,
    letterTitle: els.inLetterTitle.value.trim() || DEFAULTS.letterTitle,
    letter: els.inLetter.value.trim() || DEFAULTS.letter,
    secret: els.inSecret.value.trim() || DEFAULTS.secret,
    photos: draftPhotos.length ? draftPhotos : structuredClone(DEFAULTS.photos)
  };
  saveState();
  render();
  els.editModal.hidden = true;
});

els.resetDefault.addEventListener("click", () => {
  localStorage.removeItem(STORE_KEY);
  state = structuredClone(DEFAULTS);
  audioMode = "custom";
  customAudioName = "الأغنية المختارة";
  els.customAudio.src = DEFAULT_AUDIO_SRC;
  render();
  els.editModal.hidden = true;
});

/* ---------- Falling Snow & Subtle Celebration Burst ---------- */
const snowCtx = els.snow.getContext("2d");
const burstCtx = els.burst.getContext("2d");
let w = 0;
let h = 0;
let flakes = [];
let particles = [];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function resizeCanvases() {
  w = window.innerWidth;
  h = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  [els.snow, els.burst].forEach((c) => {
    c.width = w * dpr;
    c.height = h * dpr;
    c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
  });
}

function initSnow() {
  resizeCanvases();
  flakes = Array.from({ length: w < 600 ? 38 : 62 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1 + Math.random() * 2.4,
    vy: 0.35 + Math.random() * 0.9,
    sway: Math.random() * Math.PI * 2,
    a: 0.28 + Math.random() * 0.48
  }));
}

function fireBurst(ox, oy, count = 48) {
  if (reduceMotion) return;
  const colors = ["#fcf6ec", "#c69c5b", "#e3c894", "#b5283b", "#f3d5db"];
  for (let i = 0; i < count; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 2 + Math.random() * 6;
    particles.push({
      x: ox,
      y: oy,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 2.4,
      size: 3 + Math.random() * 4.5,
      color: colors[i % colors.length],
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.2,
      life: 0.85 + Math.random() * 0.45
    });
  }
}

function animate() {
  if (snowCtx) {
    snowCtx.clearRect(0, 0, w, h);
    const onLock = document.body.classList.contains("locked");
    if (!onLock) {
      for (const f of flakes) {
        f.sway += 0.011;
        f.y += f.vy;
        f.x += Math.sin(f.sway) * 0.32;
        if (f.y > h + 6) {
          f.y = -6;
          f.x = Math.random() * w;
        }
        snowCtx.beginPath();
        snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        snowCtx.fillStyle = `rgba(255, 249, 240, ${f.a})`;
        snowCtx.fill();
      }
    }
  }

  if (burstCtx && particles.length > 0) {
    burstCtx.clearRect(0, 0, w, h);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= 0.018;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      p.vy += 0.14;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      burstCtx.save();
      burstCtx.translate(p.x, p.y);
      burstCtx.rotate(p.rot);
      burstCtx.globalAlpha = Math.min(1, p.life);
      burstCtx.fillStyle = p.color;
      burstCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      burstCtx.restore();
    }
  } else if (burstCtx) {
    burstCtx.clearRect(0, 0, w, h);
  }

  requestAnimationFrame(animate);
}

window.addEventListener("resize", resizeCanvases);

render();
initSnow();
if (!reduceMotion) requestAnimationFrame(animate);
