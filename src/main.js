const IMAGE_BASE_PATH = "/images";
import "./styles.css";

const IMAGE_SETS = Object.freeze({
  feature: {
    cover: `${IMAGE_BASE_PATH}/wiskenly-wide1.png`,
    couple: `${IMAGE_BASE_PATH}/wiskenly-wide2.png`,
    intro: `${IMAGE_BASE_PATH}/wiskenly-kapal.png`,
    tradition: `${IMAGE_BASE_PATH}/wiskenly3.png`,
  },
  portrait: {
    classic: `${IMAGE_BASE_PATH}/wiskenly1.png`,
    soft: `${IMAGE_BASE_PATH}/wiskenly2.png`,
    outdoor: `${IMAGE_BASE_PATH}/wiskenly5.png`,
  },
  studioFun: {
    closeEyes: `${IMAGE_BASE_PATH}/wiskenly6.JPG`,
    glasses: `${IMAGE_BASE_PATH}/wiskenly7.JPG`,
    cowboy: `${IMAGE_BASE_PATH}/wiskenly8.JPG`,
  },
});

const GALLERY_IMAGES = Object.freeze([
  {
    src: IMAGE_SETS.feature.cover,
    alt: "Wide portrait of Wiskenly and Ondris",
  },
  {
    src: IMAGE_SETS.feature.couple,
    alt: "Formal portrait of Wiskenly and Ondris",
  },
  {
    src: IMAGE_SETS.feature.intro,
    alt: "Warm portrait of Wiskenly and Ondris",
  },
  {
    src: IMAGE_SETS.portrait.soft,
    alt: "Soft portrait of Wiskenly and Ondris",
  },
  {
    src: IMAGE_SETS.portrait.classic,
    alt: "Elegant portrait of Wiskenly and Ondris",
  },
  {
    src: IMAGE_SETS.portrait.outdoor,
    alt: "Outdoor portrait of Wiskenly and Ondris",
  },
  {
    src: IMAGE_SETS.studioFun.glasses,
    alt: "Studio fun portrait of Wiskenly and Ondris",
  },
  {
    src: IMAGE_SETS.studioFun.closeEyes,
    alt: "Studio portrait of Wiskenly and Ondris with playful pose",
  },
  {
    src: IMAGE_SETS.studioFun.cowboy,
    alt: "Studio portrait of Wiskenly and Ondris with cowboy hats",
  },
]);

const weddingDate = new Date("2026-07-11T10:00:00+07:00");
const params = new URLSearchParams(window.location.search);
const guestName = params.get("to")?.trim() || "Bapak/Ibu/Saudara/i";
const API_ENDPOINTS = Object.freeze({
  rsvp: "/api/rsvp",
  messages: "/api/messages",
});
const defaultMessages = [
  {
    attendeeName: "Theo Sasuwe",
    message:
      "Selamat berbahagia Ka Ade dan Ka Yon. Semoga kebahagian dan Kesejahteraan menyertai rumah tangga ka Ade",
    updatedAt: "2026-05-17T00:00:00.000Z",
  },
];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function Cover() {
  return `
    <section class="cover" id="cover" aria-label="Invitation cover">
      <div class="cover-card">
        <div class="cover-title">
          <p class="eyebrow">Undangan Pernikahan</p>
          <h1 class="script-name">Wiskenly & Ondris</h1>
          <p class="cover-date">Sabtu, 11 Juli 2026</p>
        </div>
        <div class="guest-panel">
          <span>Kepada Yth.</span>
          <strong>${escapeHtml(guestName)}</strong>
          <button class="primary-button" id="openInvitation" type="button">
            Buka Undangan
          </button>
        </div>
      </div>
    </section>
  `;
}

function HeroSection() {
  return `
    <section class="section section-blue hero" id="home">
      <nav class="top-nav" aria-label="Main navigation">
        <a href="#home" class="brand">W & O</a>
        <div class="nav-links">
          <a href="#couple">Mempelai</a>
          <a href="#date">Tanggal</a>
          <a href="#event">Acara</a>
          <a href="#rsvp">RSVP</a>
        </div>
      </nav>
      <div class="section-inner hero-copy reveal">
        <p class="eyebrow">Pernikahan</p>
        <h2 class="script-name">Wiskenly & Ondris</h2>
        <p class="hero-date">Sabtu, 11 Juli 2026</p>
        <a class="ghost-button" href="#event"><span>Detail Acara</span></a>
      </div>
    </section>
  `;
}

function IntroSection() {
  return `
    <section class="section section-white" id="intro">
      <div class="section-inner two-column intro-grid">
        <div class="intro-copy reveal from-left">
          <p class="eyebrow">Dengan Penuh Sukacita</p>
          <p class="intro-heading">Dengan hormat kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam hari bahagia kami.</p>
          <p class="lead">
            Menjadi kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
          </p>
        </div>
        <div class="portrait-frame reveal from-right">
          <img src="${IMAGE_SETS.feature.intro}" alt="Wiskenly and Ondris smiling together" />
        </div>
      </div>
    </section>
  `;
}

function CoupleSection() {
  return `
    <section class="section section-blue" id="couple">
      <div class="section-inner two-column">
        <div class="portrait-frame reveal from-left">
          <img src="${IMAGE_SETS.feature.couple}" alt="Wiskenly and Ondris formal portrait" />
        </div>
        <div class="name-stack reveal from-right">
          <div class="name-line">
            <p>Mempelai Wanita</p>
            <h3 class="script-name">Wiskenly Tamaka</h3>
            <span>Putri dari Alm. Bapak Hidayat Tamaka & Alm. Ibu Aghusta Sasuwe</span>
          </div>
          <div class="name-line">
            <p>Mempelai Pria</p>
            <h3 class="script-name">Ondris Jacob Zachawerus</h3>
            <span>Putra dari Alm. Bapak Edelhard Zachawerus dan Ibu Pelmi Tonggengbio</span>
          </div>
          <blockquote class="verse">
            <span>KOLOSE 3:14-15</span>
            Dan di atas semuanya itu: kenakanlah kasih, sebagai pengikat yang mempersatukan dan menyempurnakan. Hendaklah damai sejahtera Kristus memerintah dalam hatimu, karena untuk itulah kamu telah dipanggil menjadi satu tubuh. Dan bersyukurlah.
          </blockquote>
        </div>
      </div>
    </section>
  `;
}

function DateSection() {
  return `
    <section class="section section-blue" id="date">
      <div class="section-inner reveal">
        <p class="eyebrow">Simpan Tanggal</p>
        <h2 class="display-title">11 Juli 2026</h2>
        <p class="lead">Sabtu, 11 Juli 2026</p>
        <div class="countdown" aria-label="Countdown to wedding day">
          <div><strong id="days">00</strong><span>Hari</span></div>
          <div><strong id="hours">00</strong><span>Jam</span></div>
          <div><strong id="minutes">00</strong><span>Menit</span></div>
          <div><strong id="seconds">00</strong><span>Detik</span></div>
        </div>
      </div>
    </section>
  `;
}

function EventSection() {
  return `
    <section class="section section-white" id="event">
      <div class="section-inner event-panel">
        <article class="event-card reveal from-left">
          <p class="eyebrow">Detail Acara</p>
          <h2>GMIST Galilea Jakarta Utara</h2>
          <div class="schedule-list">
            <div>
              <span>Pemberkatan Nikah</span>
              <strong>13.30 - 15.00 WIB</strong>
            </div>
            <div>
              <span>Resepsi Pernikahan</span>
              <strong>15.00 - 19.00 WIB</strong>
            </div>
          </div>
          <p class="meta">Sabtu, 11 Juli 2026</p>
          <p class="body-copy">GMIST Galilea Jakarta Utara, Jalan Mengkudu No. 8</p>
          <a
            class="primary-button"
            href="https://www.google.com/maps/search/?api=1&query=GMIST%20Galilea%20Jakarta%20Utara%20Jalan%20Mengkudu%20No%208"
            target="_blank"
            rel="noreferrer"
          >
            <span>Buka Peta</span>
          </a>
        </article>
        <div class="portrait-frame reveal from-right">
          <img src="${IMAGE_SETS.feature.tradition}" alt="Wiskenly and Ondris traditional portrait" />
        </div>
      </div>
    </section>
  `;
}

function GallerySection() {
  return `
    <section class="section section-blue" id="gallery">
      <div class="section-inner">
        <div class="reveal">
          <p class="eyebrow">Galeri</p>
          <h2>Momen dalam biru dan putih.</h2>
        </div>
        <div class="gallery-grid">
          ${GALLERY_IMAGES.map(
            (image) => `
              <button
                class="portrait-frame gallery-card reveal zoom"
                type="button"
                data-gallery-src="${image.src}"
                data-gallery-alt="${escapeHtml(image.alt)}"
                aria-label="Lihat foto ${escapeHtml(image.alt)}"
              >
                <img src="${image.src}" alt="${image.alt}" />
              </button>
            `
          ).join("")}
        </div>
      </div>
    </section>
  `;
}

function RsvpSection() {
  return `
    <section class="section section-white" id="rsvp">
      <div class="section-inner rsvp-layout">
        <div class="reveal from-left">
          <p class="eyebrow">Konfirmasi Kehadiran</p>
          <h2>RSVP</h2>
          <p class="lead">
            Mohon konfirmasi kehadiran Bapak/Ibu/Saudara/i. Ucapan dan doa akan tampil pada bagian pesan di bawah.
          </p>
        </div>
        <form class="rsvp-form reveal from-right" id="rsvpForm">
          <label>
            Nama
            <input type="text" name="name" autocomplete="name" required />
          </label>
          <label>
            Kehadiran
            <select name="attendance" required>
              <option value="">Pilih salah satu</option>
              <option value="attending">Ya, saya akan hadir</option>
              <option value="not-attending">Maaf, saya belum bisa hadir</option>
            </select>
          </label>
          <label>
            Jumlah Tamu
            <input type="number" name="guests" min="1" max="5" value="1" />
          </label>
          <label>
            Ucapan dan Doa
            <textarea name="message" rows="4"></textarea>
          </label>
          <button class="primary-button" type="submit"><span>Kirim RSVP</span></button>
          <p class="form-status" id="formStatus" role="status"></p>
        </form>
      </div>
    </section>
  `;
}

function WeddingGiftSection() {
  return `
    <section class="section section-white" id="wedding-gift">
      <div class="section-inner gift-layout">
        <div class="reveal from-left">
          <p class="eyebrow">Wedding Gift</p>
          <h2>Tanda kasih untuk kami.</h2>
          <p class="lead">
            Tanpa mengurangi rasa hormat, bagi Bapak/Ibu/Saudara/i yang ingin memberikan tanda kasih kepada kami, dapat melalui transfer rekening di bawah ini. Doa dan kehadiran Anda tetap menjadi hadiah yang paling berarti bagi kami.
          </p>
        </div>
        <div class="gift-cards reveal from-right">
          <article class="gift-card">
            <span>Bank BCA</span>
            <div class="gift-account-row">
              <strong>4142305881</strong>
              <button
                class="copy-button"
                type="button"
                data-copy-value="4142305881"
                aria-label="Salin nomor rekening BCA"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 9a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2z" />
                  <path d="M6 15H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v1" />
                </svg>
                Salin
              </button>
            </div>
            <p>Atas nama Wiskenly Tamaka</p>
          </article>
          <article class="gift-card">
            <span>Bank Mandiri</span>
            <div class="gift-account-row">
              <strong>2131203129219</strong>
              <button
                class="copy-button"
                type="button"
                data-copy-value="2131203129219"
                aria-label="Salin nomor rekening Mandiri"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 9a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2z" />
                  <path d="M6 15H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v1" />
                </svg>
                Salin
              </button>
            </div>
            <p>Atas nama Ondris Jacob Zachawerus</p>
          </article>
        </div>
      </div>
    </section>
  `;
}

function EInvitationSection() {
  return `
    <section class="section section-white" id="e-invitation">
      <div class="section-inner e-invite-layout">
        <div class="reveal from-left">
          <p class="eyebrow">E-Invitation</p>
          <h2>Undangan digital pribadi.</h2>
          <p class="lead">
            Buat file PDF undangan yang berisi nama tamu dan detail acara untuk disimpan atau dibagikan kembali.
          </p>
        </div>
        <div class="download-card reveal from-right">
          <span>Nama Tamu</span>
          <strong>${escapeHtml(guestName)}</strong>
          <p>PDF akan memuat foto, nama tamu, tanggal, waktu pemberkatan, resepsi, dan alamat gereja.</p>
          <button class="primary-button" id="generateInvite" type="button">
            <span>Unduh Undangan Digital</span>
          </button>
          <p class="form-status" id="pdfStatus" role="status"></p>
        </div>
      </div>
    </section>
  `;
}

function MessagesSection() {
  return `
    <section class="section section-blue" id="messages">
      <div class="section-inner messages-layout">
        <div class="reveal from-left">
          <p class="eyebrow">Ucapan Tamu</p>
          <h2>Ucapan Yang Terkirim</h2>
          <p class="lead">Ucapan yang dikirim melalui RSVP dari website akan ditampilkan di sini.</p>
        </div>
        <div class="message-list reveal from-right" id="messageList"></div>
      </div>
    </section>
  `;
}

function EndSection() {
  return `
    <section class="end-section">
      <p>Made with ❤︎ by Sasuwe Technology</p>
    </section>
  `;
}

function App() {
  return `
    <div class="app">
      ${Cover()}
      <div class="site" id="site" aria-hidden="true">
        ${HeroSection()}
        ${IntroSection()}
        ${CoupleSection()}
        ${DateSection()}
        ${EventSection()}
        ${GallerySection()}
        ${RsvpSection()}
        ${WeddingGiftSection()}
        ${EInvitationSection()}
        ${MessagesSection()}
        ${EndSection()}
      </div>
      <div class="lightbox" id="galleryLightbox" hidden aria-hidden="true">
        <button class="lightbox-backdrop" id="lightboxBackdrop" type="button" aria-label="Tutup preview foto"></button>
        <div class="lightbox-dialog" role="dialog" aria-modal="true" aria-labelledby="lightboxCaption">
          <div class="lightbox-toolbar">
            <p class="lightbox-caption" id="lightboxCaption"></p>
            <div class="lightbox-actions">
              <button class="lightbox-button" id="lightboxZoomButton" type="button" aria-pressed="false">
                Zoom
              </button>
              <button class="lightbox-button" id="lightboxCloseButton" type="button" aria-label="Tutup preview foto">
                Tutup
              </button>
            </div>
          </div>
          <div class="lightbox-viewport" id="lightboxViewport">
            <img id="lightboxImage" alt="" />
          </div>
        </div>
      </div>
      <button class="music-button is-muted" id="musicButton" type="button" hidden>
        <span>Musik Nonaktif</span>
      </button>
      <audio id="weddingMusic" loop preload="auto">
        <source src="/assets/audio/audio.mp3" type="audio/mpeg" />
      </audio>
    </div>
  `;
}

document.querySelector("#root").innerHTML = App();
document.body.classList.add("cover-active");

const cover = document.querySelector("#cover");
const site = document.querySelector("#site");
const openInvitation = document.querySelector("#openInvitation");
const music = document.querySelector("#weddingMusic");
const musicButton = document.querySelector("#musicButton");
const rsvpForm = document.querySelector("#rsvpForm");
const formStatus = document.querySelector("#formStatus");
const messageList = document.querySelector("#messageList");
const generateInvite = document.querySelector("#generateInvite");
const pdfStatus = document.querySelector("#pdfStatus");
const galleryCards = document.querySelectorAll(".gallery-card");
const copyButtons = document.querySelectorAll(".copy-button");
const galleryLightbox = document.querySelector("#galleryLightbox");
const lightboxBackdrop = document.querySelector("#lightboxBackdrop");
const lightboxCloseButton = document.querySelector("#lightboxCloseButton");
const lightboxZoomButton = document.querySelector("#lightboxZoomButton");
const lightboxViewport = document.querySelector("#lightboxViewport");
const lightboxImage = document.querySelector("#lightboxImage");
const lightboxCaption = document.querySelector("#lightboxCaption");
let lastActiveGalleryCard = null;
let liveMessages = [...defaultMessages];

function setMusicState(isPlaying) {
  musicButton.classList.toggle("is-muted", !isPlaying);
  musicButton.querySelector("span").textContent = isPlaying ? "Musik Aktif" : "Musik Nonaktif";
}

function playMusic() {
  return music.play().then(() => setMusicState(true)).catch(() => setMusicState(false));
}

function openSite() {
  cover.classList.add("is-hidden");
  site.classList.add("is-open");
  site.removeAttribute("aria-hidden");
  document.body.classList.remove("cover-active");
  musicButton.hidden = false;
  playMusic();
}

openInvitation.addEventListener("click", openSite);

musicButton.addEventListener("click", () => {
  if (music.paused) {
    playMusic();
    return;
  }

  music.pause();
  setMusicState(false);
});

function formatNumber(value) {
  return String(value).padStart(2, "0");
}

function updateCountdown() {
  const now = new Date();
  const distance = Math.max(0, weddingDate.getTime() - now.getTime());
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  document.querySelector("#days").textContent = formatNumber(days);
  document.querySelector("#hours").textContent = formatNumber(hours);
  document.querySelector("#minutes").textContent = formatNumber(minutes);
  document.querySelector("#seconds").textContent = formatNumber(seconds);
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.22 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

function closeLightbox() {
  galleryLightbox.hidden = true;
  galleryLightbox.setAttribute("aria-hidden", "true");
  galleryLightbox.classList.remove("is-open");
  lightboxViewport.classList.remove("is-zoomed");
  lightboxZoomButton.setAttribute("aria-pressed", "false");
  lightboxZoomButton.textContent = "Zoom";
  document.body.classList.remove("lightbox-open");

  if (lastActiveGalleryCard) {
    lastActiveGalleryCard.focus();
  }
}

function openLightbox(src, alt, trigger) {
  lastActiveGalleryCard = trigger;
  lightboxImage.src = src;
  lightboxImage.alt = alt;
  lightboxCaption.textContent = alt;
  galleryLightbox.hidden = false;
  galleryLightbox.setAttribute("aria-hidden", "false");
  galleryLightbox.classList.add("is-open");
  document.body.classList.add("lightbox-open");
  lightboxViewport.classList.remove("is-zoomed");
  lightboxZoomButton.setAttribute("aria-pressed", "false");
  lightboxZoomButton.textContent = "Zoom";
  lightboxCloseButton.focus();
}

galleryCards.forEach((card) => {
  card.addEventListener("click", () => {
    openLightbox(card.dataset.gallerySrc, card.dataset.galleryAlt, card);
  });
});

lightboxBackdrop.addEventListener("click", closeLightbox);
lightboxCloseButton.addEventListener("click", closeLightbox);

lightboxZoomButton.addEventListener("click", () => {
  const isZoomed = lightboxViewport.classList.toggle("is-zoomed");
  lightboxZoomButton.setAttribute("aria-pressed", String(isZoomed));
  lightboxZoomButton.textContent = isZoomed ? "Zoom Out" : "Zoom";
});

lightboxImage.addEventListener("click", () => {
  const isZoomed = lightboxViewport.classList.toggle("is-zoomed");
  lightboxZoomButton.setAttribute("aria-pressed", String(isZoomed));
  lightboxZoomButton.textContent = isZoomed ? "Zoom Out" : "Zoom";
});

document.addEventListener("keydown", (event) => {
  if (galleryLightbox.hidden) {
    return;
  }

  if (event.key === "Escape") {
    closeLightbox();
  }
});

async function copyText(value) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const helperInput = document.createElement("input");
  helperInput.value = value;
  helperInput.setAttribute("readonly", "");
  helperInput.style.position = "absolute";
  helperInput.style.left = "-9999px";
  document.body.append(helperInput);
  helperInput.select();
  document.execCommand("copy");
  helperInput.remove();
}

copyButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const originalLabel = button.textContent;
    button.disabled = true;

    try {
      await copyText(button.dataset.copyValue || "");
      button.textContent = "Tersalin";
    } catch {
      button.textContent = "Gagal";
    }

    window.setTimeout(() => {
      button.textContent = originalLabel;
      button.disabled = false;
    }, 1600);
  });
});

rsvpForm.addEventListener("submit", (event) => {
  event.preventDefault();
  submitRsvp().catch((error) => {
    formStatus.textContent = error.message;
  });
});

generateInvite.addEventListener("click", async () => {
  generateInvite.disabled = true;
  pdfStatus.textContent = "Sedang membuat PDF...";

  try {
    await generateInvitationPdf();
    pdfStatus.textContent = "PDF undangan berhasil dibuat.";
  } catch {
    pdfStatus.textContent = "Maaf, PDF belum bisa dibuat. Silakan coba lagi.";
  } finally {
    generateInvite.disabled = false;
  }
});

async function fetchJson(url, init = {}) {
  const response = await fetch(url, init);
  const data = await response.json().catch(() => ({}));

  if (!response.ok || data.ok === false) {
    throw new Error(data.message || "Terjadi kendala saat berkomunikasi dengan server.");
  }

  return data;
}

function renderMessages() {
  const responses = liveMessages.filter((response) => response.message?.trim());

  if (!responses.length) {
    messageList.innerHTML = `
      <article class="message-card is-empty">
        <p>Belum ada ucapan yang terkirim.</p>
      </article>
    `;
    return;
  }

  messageList.innerHTML = responses
    .map((response) => `
      <article class="message-card">
        <p>${escapeHtml(response.message)}</p>
        <span>${escapeHtml(response.attendeeName || response.name || "Tamu Undangan")}</span>
      </article>
    `)
    .join("");
}

async function loadMessages() {
  try {
    const data = await fetchJson(API_ENDPOINTS.messages);
    liveMessages = [...(data.messages || []), ...defaultMessages];
  } catch {
    liveMessages = [...defaultMessages];
  }

  renderMessages();
}

async function submitRsvp() {
  const formData = new FormData(rsvpForm);
  const payload = {
    recipientName: guestName,
    attendeeName: String(formData.get("name") || "").trim(),
    attendance: String(formData.get("attendance") || ""),
    guestCount: Number(formData.get("guests") || 1),
    message: String(formData.get("message") || "").trim(),
  };

  formStatus.textContent = "Sedang mengirim RSVP...";

  const data = await fetchJson(API_ENDPOINTS.rsvp, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  formStatus.textContent = data.message || "RSVP berhasil dikirim.";
  rsvpForm.reset();
  rsvpForm.elements.guests.value = "1";
  await loadMessages();
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

function wrapCanvasText(context, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let currentY = y;

  words.forEach((word, index) => {
    const testLine = `${line}${word} `;
    if (context.measureText(testLine).width > maxWidth && index > 0) {
      context.fillText(line.trim(), x, currentY);
      line = `${word} `;
      currentY += lineHeight;
      return;
    }

    line = testLine;
  });

  context.fillText(line.trim(), x, currentY);
  return currentY + lineHeight;
}

function wrapCanvasTextCenter(context, text, centerX, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  const lines = [];
  let line = "";

  words.forEach((word, index) => {
    const testLine = `${line}${word} `;
    if (context.measureText(testLine).width > maxWidth && index > 0) {
      lines.push(line.trim());
      line = `${word} `;
      return;
    }

    line = testLine;
  });

  lines.push(line.trim());
  lines.forEach((textLine, index) => {
    context.fillText(textLine, centerX, y + index * lineHeight);
  });

  return y + lines.length * lineHeight;
}

function drawCoverImage(context, image, x, y, width, height) {
  const sourceRatio = image.width / image.height;
  const targetRatio = width / height;
  let sourceWidth = image.width;
  let sourceHeight = image.height;
  let sourceX = 0;
  let sourceY = 0;

  if (sourceRatio > targetRatio) {
    sourceWidth = image.height * targetRatio;
    sourceX = (image.width - sourceWidth) / 2;
  } else {
    sourceHeight = image.width / targetRatio;
    sourceY = (image.height - sourceHeight) / 2;
  }

  context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, x, y, width, height);
}

async function generateInvitationPdf() {
  await document.fonts.ready;

  const canvas = document.createElement("canvas");
  canvas.width = 1240;
  canvas.height = 1754;
  const context = canvas.getContext("2d");
  const image = await loadImage(IMAGE_SETS.feature.cover);

  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  drawCoverImage(context, image, 0, 0, canvas.width, 660);

  const gradient = context.createLinearGradient(0, 0, 0, 660);
  gradient.addColorStop(0, "rgba(0, 21, 42, 0.15)");
  gradient.addColorStop(1, "rgba(0, 21, 42, 0.88)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, 660);

  context.strokeStyle = "#d8bd73";
  context.lineWidth = 3;
  context.strokeRect(42, 42, canvas.width - 84, canvas.height - 84);

  context.textAlign = "center";
  context.fillStyle = "#ffffff";
  context.font = "56px Playfair Display, Georgia, serif";
  context.fillText("Undangan Pernikahan", canvas.width / 2, 488);
  context.font = "112px Lavishly Yours, cursive";
  context.fillText("Wiskenly & Ondris", canvas.width / 2, 590);

  context.fillStyle = "#003a6b";
  context.font = "30px Elms Sans, Arial, sans-serif";
  context.fillText("Kepada Yth.", canvas.width / 2, 770);
  context.font = "46px Playfair Display, Georgia, serif";
  let currentY = wrapCanvasTextCenter(context, guestName, canvas.width / 2, 820, 880, 56) + 38;

  context.fillStyle = "#6c8295";
  context.font = "27px Elms Sans, Arial, sans-serif";
  currentY = wrapCanvasTextCenter(
    context,
    "Dengan hormat kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam hari bahagia kami.",
    canvas.width / 2,
    currentY,
    880,
    39
  ) + 6;
  currentY = wrapCanvasTextCenter(
    context,
    "Menjadi kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",
    canvas.width / 2,
    currentY,
    880,
    39
  ) + 52;

  context.fillStyle = "#003a6b";
  context.font = "38px Playfair Display, Georgia, serif";
  context.fillText("Sabtu, 11 Juli 2026", canvas.width / 2, currentY);
  currentY += 68;

  context.font = "29px Elms Sans, Arial, sans-serif";
  context.fillText("Pemberkatan Nikah: 13.00 - 15.00 WIB", canvas.width / 2, currentY);
  currentY += 44;
  context.fillText("Resepsi Pernikahan: 15.00 - 18.00 WIB", canvas.width / 2, currentY);
  currentY += 74;

  context.font = "34px Playfair Display, Georgia, serif";
  context.fillText("GMIST Galilea Jakarta Utara", canvas.width / 2, currentY);
  currentY += 42;
  context.fillStyle = "#6c8295";
  context.font = "27px Elms Sans, Arial, sans-serif";
  currentY = wrapCanvasTextCenter(context, "Jalan Mengkudu No. 8", canvas.width / 2, currentY, 880, 38) + 58;

  context.fillStyle = "#003a6b";
  context.font = "24px Elms Sans, Arial, sans-serif";
  context.fillText("1 Korintus 1:4", canvas.width / 2, currentY);
  currentY += 40;
  context.fillStyle = "#6c8295";
  context.font = "25px Playfair Display, Georgia, serif";
  wrapCanvasTextCenter(
    context,
    "Kami senantiasa mengucap syukur kepada Allah karena kasih karunia-Nya yang dianugerahkan dalam Kristus Yesus.",
    canvas.width / 2,
    currentY,
    880,
    38
  );

  const jpegData = canvas.toDataURL("image/jpeg", 0.92);
  const pdfBlob = createPdfFromJpeg(jpegData, canvas.width, canvas.height);
  const link = document.createElement("a");
  link.href = URL.createObjectURL(pdfBlob);
  link.download = `undangan-wiskenly-ondris-${slugify(guestName)}.pdf`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "tamu";
}

function createPdfFromJpeg(dataUrl, imageWidth, imageHeight) {
  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const imageBytes = base64ToBytes(dataUrl.split(",")[1]);
  const encoder = new TextEncoder();
  const parts = [];
  const offsets = [0];
  let offset = 0;

  function add(part) {
    const bytes = typeof part === "string" ? encoder.encode(part) : part;
    parts.push(bytes);
    offset += bytes.length;
  }

  function addObject(number, bodyParts) {
    offsets[number] = offset;
    add(`${number} 0 obj\n`);
    bodyParts.forEach(add);
    add("\nendobj\n");
  }

  add("%PDF-1.4\n");
  addObject(1, ["<< /Type /Catalog /Pages 2 0 R >>"]);
  addObject(2, ["<< /Type /Pages /Kids [3 0 R] /Count 1 >>"]);
  addObject(3, [
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`,
  ]);
  addObject(4, [
    `<< /Type /XObject /Subtype /Image /Width ${imageWidth} /Height ${imageHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imageBytes.length} >>\nstream\n`,
    imageBytes,
    "\nendstream",
  ]);

  const content = `q\n${pageWidth} 0 0 ${pageHeight} 0 0 cm\n/Im0 Do\nQ`;
  addObject(5, [`<< /Length ${content.length} >>\nstream\n${content}\nendstream`]);

  const xrefOffset = offset;
  add(`xref\n0 6\n0000000000 65535 f \n`);
  for (let index = 1; index <= 5; index += 1) {
    add(`${String(offsets[index]).padStart(10, "0")} 00000 n \n`);
  }
  add(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

  return new Blob(parts, { type: "application/pdf" });
}

function base64ToBytes(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}

updateCountdown();
setInterval(updateCountdown, 1000);
loadMessages();
