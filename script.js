// =========================================================================
// 1. PASTE YOUR DISCORD WEBHOOK URL BELOW (FREE $0 DISCORD API)
// Discord -> Channel Settings -> Integrations -> Webhooks -> Copy Webhook URL
// =========================================================================
const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1581991367180165180/EaId2pkLgfbHEXH7KRc9jLlWzeODeURfP1dci5dLNbA0OjiW2b9tapWI2c3sqQB-wMO7";

// Goated OG Gaming Era Songs Playlist
const ogSongs = [
  { title: "Faded", artist: "Alan Walker", videoId: "60ItHLz5WEA", era: "2015 OG" },
  { title: "Spectre", artist: "Alan Walker", videoId: "AOeY-nDp7hI", era: "NCS Classic" },
  { title: "On & On", artist: "Cartoon, Daniel Levi", videoId: "K4DyBUG242c", era: "NCS GOAT" },
  { title: "Heroes Tonight", artist: "Janji feat. Johnning", videoId: "3nQNiWdeH2Q", era: "Montage Era" },
  { title: "Invincible", artist: "DEAF KEV", videoId: "J2X5mJ3HDYE", era: "2015 NCS" },
  { title: "Mortals", artist: "Warriyo feat. Laura Brehm", videoId: "yJg-Y5byMMw", era: "Gaming Anthem" },
  { title: "Cradles", artist: "Sub Urban", videoId: "KBtk5FUeJbk", era: "2019 Viral" },
  { title: "My Heart", artist: "Different Heaven & EH!DE", videoId: "jK2aIUmmdP4", era: "OG Outro" }
];

// Motivational Lines
const quotes = [
  "Every legend starts at level one—stay curious, keep grinding, and turn every setback into your next comeback.",
  "Aim sharp, stay calm under pressure, and let your clutch plays speak louder than words.",
  "Try new games, build cool things, and never stop leveling up.",
  "Whether it's ranked or real life, never surrender a winnable round."
];

// Animated Cursors & Crosshairs Library (Valorant & Minecraft Focus)
const cursorsLibrary = {
  "mc-sword": {
    label: "Minecraft Diamond Sword",
    isCrosshair: false,
    svg: `<svg viewBox="0 0 16 16" width="44" height="44" shape-rendering="crispEdges">
      <rect x="12" y="1" width="3" height="3" fill="#4ee2ec"/>
      <rect x="11" y="2" width="3" height="3" fill="#2cc5d4"/>
      <rect x="10" y="3" width="3" height="3" fill="#4ee2ec"/>
      <rect x="9" y="4" width="3" height="3" fill="#2cc5d4"/>
      <rect x="8" y="5" width="3" height="3" fill="#4ee2ec"/>
      <rect x="7" y="6" width="3" height="3" fill="#2cc5d4"/>
      <rect x="6" y="7" width="3" height="3" fill="#4ee2ec"/>
      <rect x="3" y="8" width="2" height="2" fill="#177882"/>
      <rect x="5" y="9" width="2" height="2" fill="#177882"/>
      <rect x="7" y="11" width="2" height="2" fill="#177882"/>
      <rect x="3" y="11" width="2" height="2" fill="#8c5a2b"/>
      <rect x="2" y="12" width="2" height="2" fill="#6b421c"/>
      <rect x="1" y="13" width="2" height="2" fill="#2cc5d4"/>
    </svg>`
  },
  "val-kunai": {
    label: "Jett's Kunai",
    isCrosshair: false,
    svg: `<svg viewBox="0 0 64 64" width="44" height="44">
      <polygon points="8,8 34,22 22,34" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
      <polygon points="8,8 28,25 22,34" fill="#7dd3fc"/>
      <rect x="27" y="29" width="14" height="5" rx="2" transform="rotate(45 27 29)" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
      <circle cx="46" cy="46" r="7" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
      <circle cx="46" cy="46" r="3" fill="#38bdf8"/>
    </svg>`
  },
  "val-crosshair": {
    label: "Ice Blue Pro Crosshair (+)",
    isCrosshair: true,
    svg: `<svg viewBox="0 0 40 40" width="36" height="36">
      <rect x="18.5" y="4" width="3" height="10" rx="1" fill="#38bdf8" stroke="#000" stroke-width="1"/>
      <rect x="18.5" y="26" width="3" height="10" rx="1" fill="#38bdf8" stroke="#000" stroke-width="1"/>
      <rect x="4" y="18.5" width="10" height="3" rx="1" fill="#38bdf8" stroke="#000" stroke-width="1"/>
      <rect x="26" y="18.5" width="10" height="3" rx="1" fill="#38bdf8" stroke="#000" stroke-width="1"/>
      <circle cx="20" cy="20" r="1.8" fill="#ffffff"/>
    </svg>`
  },
  "dot-crosshair": {
    label: "Azure Dot Crosshair",
    isCrosshair: true,
    svg: `<svg viewBox="0 0 40 40" width="34" height="34">
      <circle cx="20" cy="20" r="11" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="6 4"/>
      <circle cx="20" cy="20" r="3.2" fill="#38bdf8" stroke="#081c36" stroke-width="1"/>
    </svg>`
  },
  "spin-reticle": {
    label: "Cyber Reticle",
    isCrosshair: true,
    svg: `<svg viewBox="0 0 44 44" width="38" height="38">
      <polygon points="22,3 41,22 22,41 3,22" fill="none" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="22" cy="22" r="3" fill="#ffffff"/>
    </svg>`
  }
};

// Game Profiles (Valorant & Minecraft Only)
const gamesData = {
  valorant: {
    name: "Valorant",
    ign: "HisJett#goats",
    cursorKey: "val-kunai",
    style: "Aggressive Duelist / Entry",
    loadout: "Vandal + Jett Bladestorm",
    desc: "5v5 tactical character shooter. Dash onto site, hit clean Vandal headshots, and clutch up rounds.",
    logoSvg: `<svg viewBox="0 0 24 24" width="28" height="28" fill="#ff4655">
      <path d="M2 4l9.5 12.2V20L2 8.2V4zm20 0v4.2L15.6 16h-4.8L22 4z"/>
    </svg>`
  },
  minecraft: {
    name: "Minecraft",
    ign: "Alern",
    cursorKey: "mc-sword",
    style: "PvP & Hardcore Survival",
    loadout: "Sharpness V Diamond Sword",
    desc: "Default Diamond Sword equipped. Crystal/sword PvP combos, survival worlds, and building cool bases.",
    logoSvg: `<svg viewBox="0 0 24 24" width="28" height="28">
      <rect x="2" y="2" width="20" height="20" rx="3" fill="#22c55e"/>
      <rect x="2" y="2" width="20" height="7" rx="2" fill="#4ade80"/>
      <rect x="6" y="7" width="4" height="3" fill="#14532d"/>
      <rect x="14" y="7" width="4" height="3" fill="#14532d"/>
      <rect x="10" y="10" width="4" height="5" fill="#14532d"/>
      <rect x="8" y="13" width="8" height="3" fill="#14532d"/>
    </svg>`
  }
};

// =========================================================================
// 2. VISITOR LOCAL TIME + GLOBAL UTC CLOCK
// =========================================================================
function updateClocks() {
  const now = new Date();
  const localStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
  const utcHH = String(now.getUTCHours()).padStart(2, "0");
  const utcMM = String(now.getUTCMinutes()).padStart(2, "0");
  document.getElementById("local-clock").textContent = localStr;
  document.getElementById("utc-clock").textContent = `UTC ${utcHH}:${utcMM}`;
}
setInterval(updateClocks, 1000);
updateClocks();

try {
  const userTz = Intl.DateTimeFormat().resolvedOptions().timeZone || "LOCAL";
  document.getElementById("tz-footer").textContent = `ZONE // ${userTz.toUpperCase()}`;
} catch (e) {
  document.getElementById("tz-footer").textContent = "ZONE // LOCAL + UTC";
}

// =========================================================================
// 3. OG SONGS JUKEBOX & YOUTUBE SEARCH PLAYER
// =========================================================================
let ytPlayer = null;
let isMusicPlaying = false;
let isMusicMuted = false;
let activeVideoId = ogSongs[0].videoId;

const musicPlayBtn = document.getElementById("music-play-btn");
const musicMuteBtn = document.getElementById("music-mute-btn");
const heroMusicBtn = document.getElementById("hero-music-btn");
const eqBars = document.getElementById("eq-bars");
const currentTrackTitle = document.getElementById("current-track-title");
const currentTrackArtist = document.getElementById("current-track-artist");

const ytScript = document.createElement("script");
ytScript.src = "https://www.youtube.com/iframe_api";
document.head.appendChild(ytScript);

window.onYouTubeIframeAPIReady = function () {
  ytPlayer = new YT.Player("yt-music-host", {
    height: "1",
    width: "1",
    videoId: activeVideoId,
    playerVars: {
      autoplay: 0,
      controls: 0,
      loop: 1,
      playlist: activeVideoId
    },
    events: {
      onStateChange: (event) => {
        if (event.data === YT.PlayerState.PLAYING) {
          setMusicUI(true);
        } else if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
          setMusicUI(false);
        }
      }
    }
  });
};

function setMusicUI(playing) {
  isMusicPlaying = playing;
  musicPlayBtn.textContent = playing ? "⏸" : "▶";
  heroMusicBtn.textContent = playing ? `⏸ Pause ${currentTrackTitle.textContent}` : `🎵 Play ${currentTrackTitle.textContent}`;
  eqBars.classList.toggle("paused", !playing);
}

function playOgSong(song) {
  activeVideoId = song.videoId;
  currentTrackTitle.textContent = song.title;
  currentTrackArtist.textContent = song.artist;
  renderOgPlaylist();

  if (ytPlayer && typeof ytPlayer.loadVideoById === "function") {
    ytPlayer.setVolume(45);
    ytPlayer.loadVideoById({ videoId: song.videoId });
  }
}

function toggleMusicPlay() {
  if (!ytPlayer || typeof ytPlayer.playVideo !== "function") return;
  if (isMusicPlaying) {
    ytPlayer.pauseVideo();
  } else {
    ytPlayer.setVolume(45);
    ytPlayer.playVideo();
  }
}

function toggleMusicMute() {
  if (!ytPlayer || typeof ytPlayer.mute !== "function") return;
  if (isMusicMuted) {
    ytPlayer.unMute();
    isMusicMuted = false;
    musicMuteBtn.textContent = "🔊";
  } else {
    ytPlayer.mute();
    isMusicMuted = true;
    musicMuteBtn.textContent = "🔇";
  }
}

musicPlayBtn.addEventListener("click", toggleMusicPlay);
heroMusicBtn.addEventListener("click", toggleMusicPlay);
musicMuteBtn.addEventListener("click", toggleMusicMute);

// Jukebox Modal & Song Search
const musicModalOverlay = document.getElementById("music-modal-overlay");
const ogPlaylistEl = document.getElementById("og-playlist");
const songSearchForm = document.getElementById("song-search-form");
const songSearchInput = document.getElementById("song-search-input");
const songSearchStatus = document.getElementById("song-search-status");

function renderOgPlaylist() {
  ogPlaylistEl.innerHTML = ogSongs.map((song) => `
    <button type="button" class="og-track-item ${song.videoId === activeVideoId ? "playing" : ""}" data-vid="${song.videoId}">
      <div class="og-track-meta">
        <strong>${song.title}</strong>
        <span>${song.artist}</span>
      </div>
      <span class="og-badge">${song.videoId === activeVideoId ? "ACTIVE" : song.era}</span>
    </button>
  `).join("");

  ogPlaylistEl.querySelectorAll(".og-track-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = ogSongs.find((s) => s.videoId === btn.dataset.vid);
      if (found) playOgSong(found);
    });
  });
}
renderOgPlaylist();

document.getElementById("open-music-modal-btn").addEventListener("click", () => {
  musicModalOverlay.classList.add("open");
});
document.getElementById("hero-jukebox-btn").addEventListener("click", () => {
  musicModalOverlay.classList.add("open");
});
document.getElementById("close-music-modal").addEventListener("click", () => {
  musicModalOverlay.classList.remove("open");
});
musicModalOverlay.addEventListener("click", (e) => {
  if (e.target === musicModalOverlay) musicModalOverlay.classList.remove("open");
});

songSearchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const query = songSearchInput.value.trim();
  if (!query) return;

  // Check if query matches one of the OG tracks first
  const localMatch = ogSongs.find(
    (s) => s.title.toLowerCase().includes(query.toLowerCase()) || s.artist.toLowerCase().includes(query.toLowerCase())
  );
  if (localMatch) {
    playOgSong(localMatch);
    songSearchStatus.textContent = `Playing OG track: ${localMatch.title} — ${localMatch.artist}`;
    return;
  }

  // Otherwise play top YouTube search result directly inside the player
  if (ytPlayer && typeof ytPlayer.loadPlaylist === "function") {
    activeVideoId = "custom-search";
    currentTrackTitle.textContent = query;
    currentTrackArtist.textContent = "Custom Search";
    renderOgPlaylist();
    ytPlayer.setVolume(45);
    ytPlayer.loadPlaylist({ listType: "search", list: query });
    songSearchStatus.textContent = `Searching & playing "${query}"...`;
  }
});

// =========================================================================
// 4. SWIPE DOWN / WHEEL / KEYBOARD PAGE NAVIGATION
// =========================================================================
const sectionOrder = ["home", "games", "ranks", "hobbies", "socials", "contact"];
let currentSectionIndex = 0;
let lastPageSwitchTime = 0;

const viewSections = document.querySelectorAll(".view-section");
const navItems = document.querySelectorAll(".nav-item[data-section]");
const pageDots = document.querySelectorAll(".dot-btn[data-section]");

function showSection(sectionId) {
  const newIndex = sectionOrder.indexOf(sectionId);
  if (newIndex === -1) return;

  const goingBackward = newIndex < currentSectionIndex;
  currentSectionIndex = newIndex;

  viewSections.forEach((sec) => {
    sec.classList.remove("active", "slide-prev");
  });

  const target = document.getElementById(`section-${sectionId}`);
  if (target) {
    if (goingBackward) target.classList.add("slide-prev");
    target.classList.add("active");
  }

  navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.section === sectionId);
  });

  pageDots.forEach((dot) => {
    dot.classList.toggle("active", dot.dataset.section === sectionId);
  });
}

function goNextSection() {
  const now = Date.now();
  if (now - lastPageSwitchTime < 550) return;
  lastPageSwitchTime = now;
  const nextIdx = (currentSectionIndex + 1) % sectionOrder.length;
  showSection(sectionOrder[nextIdx]);
}

function goPrevSection() {
  const now = Date.now();
  if (now - lastPageSwitchTime < 550) return;
  lastPageSwitchTime = now;
  const prevIdx = (currentSectionIndex - 1 + sectionOrder.length) % sectionOrder.length;
  showSection(sectionOrder[prevIdx]);
}

// Mouse Wheel / Trackpad Scroll Support
window.addEventListener("wheel", (e) => {
  if (musicModalOverlay.classList.contains("open") || sidebar.classList.contains("open")) return;
  if (Math.abs(e.deltaY) < 35) return;
  if (e.deltaY > 0) {
    goNextSection();
  } else {
    goPrevSection();
  }
}, { passive: true });

// Touch Swipe Support (Swipe Down or Swipe Up moves through pages)
let touchStartY = 0;
window.addEventListener("touchstart", (e) => {
  touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

window.addEventListener("touchend", (e) => {
  if (musicModalOverlay.classList.contains("open") || sidebar.classList.contains("open")) return;
  const touchEndY = e.changedTouches[0].screenY;
  const diffY = touchStartY - touchEndY;
  if (Math.abs(diffY) < 55) return;
  // Both downward gesture and upward scroll-down gesture advance smoothly
  if (diffY > 0) {
    goNextSection();
  } else {
    goNextSection();
  }
}, { passive: true });

// Keyboard ArrowDown / ArrowUp Support
window.addEventListener("keydown", (e) => {
  if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
  if (e.key === "ArrowDown" || e.key === "PageDown") {
    goNextSection();
  } else if (e.key === "ArrowUp" || e.key === "PageUp") {
    goPrevSection();
  }
});

pageDots.forEach((dot) => {
  dot.addEventListener("click", () => showSection(dot.dataset.section));
});

document.getElementById("swipe-next-cue").addEventListener("click", goNextSection);

// =========================================================================
// 5. SIDEBAR, THEME TOGGLE, CURSORS & SOCIALS
// =========================================================================
const menuToggle = document.getElementById("menu-toggle");
const closeMenu = document.getElementById("close-menu");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebar-overlay");
const gamesToggle = document.getElementById("games-toggle");
const gamesSubmenu = document.getElementById("games-submenu");
const subItems = document.querySelectorAll(".sub-item[data-game]");
const gamePills = document.querySelectorAll(".game-pill[data-game]");

const customCursor = document.getElementById("custom-cursor");
const cursorGraphic = document.getElementById("cursor-graphic");
const crosshairSelect = document.getElementById("crosshair-select");
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeLabel = document.getElementById("theme-label");

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("ichigo-theme", theme);
  if (theme === "light") {
    themeIcon.textContent = "🌙";
    themeLabel.textContent = "Black";
  } else {
    themeIcon.textContent = "☀️";
    themeLabel.textContent = "White";
  }
}

setTheme(localStorage.getItem("ichigo-theme") || "dark");

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});

function openSidebar() {
  sidebar.classList.add("open");
  sidebarOverlay.classList.add("open");
  menuToggle.setAttribute("aria-expanded", "true");
}

function closeSidebar() {
  sidebar.classList.remove("open");
  sidebarOverlay.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", openSidebar);
closeMenu.addEventListener("click", closeSidebar);
sidebarOverlay.addEventListener("click", closeSidebar);

gamesToggle.addEventListener("click", () => {
  const isOpen = gamesSubmenu.classList.toggle("open");
  gamesToggle.setAttribute("aria-expanded", String(isOpen));
});

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    const section = item.dataset.section;
    showSection(section);
    if (section !== "games") closeSidebar();
  });
});

function applyCursor(cursorKey) {
  if (cursorKey === "default" || !cursorsLibrary[cursorKey]) {
    document.body.classList.remove("custom-cursor-active");
    customCursor.classList.add("hidden");
    crosshairSelect.value = "default";
    return;
  }

  const item = cursorsLibrary[cursorKey];
  cursorGraphic.innerHTML = item.svg;
  customCursor.classList.toggle("crosshair-mode", item.isCrosshair);
  customCursor.classList.remove("hidden");
  document.body.classList.add("custom-cursor-active");
  crosshairSelect.value = cursorKey;
}

crosshairSelect.addEventListener("change", (e) => applyCursor(e.target.value));

function selectGame(gameKey) {
  const data = gamesData[gameKey];
  if (!data) return;

  showSection("games");
  document.getElementById("game-title").textContent = data.name;
  document.getElementById("game-subtitle").textContent = `Username: ${data.ign} • Equipped: ${cursorsLibrary[data.cursorKey].label}`;
  document.getElementById("detail-logo").innerHTML = data.logoSvg;
  document.getElementById("detail-name").textContent = data.name;
  document.getElementById("detail-ign").textContent = data.ign;
  document.getElementById("detail-weapon-name").textContent = `Cursor: ${cursorsLibrary[data.cursorKey].label}`;
  document.getElementById("detail-desc").textContent = data.desc;
  document.getElementById("detail-style").textContent = data.style;
  document.getElementById("detail-loadout").textContent = data.loadout;
  document.getElementById("detail-cursor").textContent = cursorsLibrary[data.cursorKey].label;

  subItems.forEach((btn) => btn.classList.toggle("active", btn.dataset.game === gameKey));
  gamePills.forEach((btn) => btn.classList.toggle("active", btn.dataset.game === gameKey));

  applyCursor(data.cursorKey);
  closeSidebar();
}

(function initDefaultGamePreview() {
  const data = gamesData.valorant;
  document.getElementById("detail-logo").innerHTML = data.logoSvg;
  document.getElementById("detail-name").textContent = data.name;
  document.getElementById("detail-ign").textContent = data.ign;
})();

subItems.forEach((btn) => btn.addEventListener("click", () => selectGame(btn.dataset.game)));
gamePills.forEach((btn) => btn.addEventListener("click", () => selectGame(btn.dataset.game)));
document.querySelectorAll(".duo-card[data-game], .rank-card[data-game]").forEach((card) => {
  card.addEventListener("click", () => selectGame(card.dataset.game));
});

document.getElementById("copy-ign-btn").addEventListener("click", () => {
  const ign = document.getElementById("detail-ign").textContent;
  navigator.clipboard.writeText(ign);
  const badge = document.getElementById("copy-ign-btn");
  const original = badge.innerHTML;
  badge.innerHTML = `<span class="ign-label">COPIED:</span> <strong>${ign}</strong> ✓`;
  setTimeout(() => { badge.innerHTML = original; }, 1600);
});

document.addEventListener("mousemove", (e) => {
  customCursor.style.left = `${e.clientX}px`;
  customCursor.style.top = `${e.clientY}px`;
});

document.addEventListener("mousedown", () => {
  if (!document.body.classList.contains("custom-cursor-active")) return;
  customCursor.classList.remove("clicking");
  void customCursor.offsetWidth;
  customCursor.classList.add("clicking");
});

document.getElementById("explore-games-btn").addEventListener("click", () => selectGame("valorant"));
document.getElementById("open-socials-btn").addEventListener("click", () => showSection("socials"));

document.querySelectorAll(".module-tile[data-jump]").forEach((tile) => {
  tile.addEventListener("click", () => showSection(tile.dataset.jump));
});

const cursorKeys = Object.keys(cursorsLibrary);
let cursorCycleIdx = 0;
document.getElementById("quick-crosshair-tile").addEventListener("click", () => {
  const nextKey = cursorKeys[cursorCycleIdx % cursorKeys.length];
  cursorCycleIdx++;
  applyCursor(nextKey);
});

// Socials Click-to-Copy
const copyToast = document.getElementById("copy-toast");
document.querySelectorAll("[data-copy]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.stopPropagation();
    const handle = el.dataset.copy;
    const platform = el.dataset.platform;
    navigator.clipboard.writeText(handle);
    copyToast.textContent = `Copied ${platform} handle: ${handle} ✓`;
    setTimeout(() => { copyToast.textContent = ""; }, 2600);
  });
});

// Contact Me -> Discord Webhook
const discordForm = document.getElementById("discord-form");
const messageInput = document.getElementById("sender-message");
const emailInput = document.getElementById("sender-email");
const formStatus = document.getElementById("form-status");
const sendBtn = document.getElementById("send-btn");

messageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    discordForm.requestSubmit();
  }
});

discordForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();
  if (!email || !message) return;

  if (!DISCORD_WEBHOOK_URL || DISCORD_WEBHOOK_URL.includes("PASTE_YOUR")) {
    formStatus.className = "form-status error";
    formStatus.textContent = "Paste your Discord Webhook URL at line 5 of script.js to receive messages!";
    return;
  }

  sendBtn.disabled = true;
  sendBtn.textContent = "Sending to Discord...";
  formStatus.textContent = "";

  try {
    const response = await fetch(DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "Ichigo's World Bot",
        embeds: [{
          title: "📩 New Message from ichigoat.xyz",
          color: 3718648,
          fields: [
            { name: "From Email", value: email, inline: false },
            { name: "Message", value: message, inline: false }
          ],
          timestamp: new Date().toISOString()
        }]
      })
    });

    if (response.ok) {
      formStatus.className = "form-status success";
      formStatus.textContent = "Sent! Your message landed in Ichigo's Discord.";
      discordForm.reset();
    } else {
      throw new Error(`HTTP ${response.status}`);
    }
  } catch (err) {
    formStatus.className = "form-status error";
    formStatus.textContent = "Failed to send. Check your Discord Webhook URL in script.js.";
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = "Send to Discord ⚡";
  }
});

// Ambient Black & Electric Blue Particle Canvas
const canvas = document.getElementById("particle-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

for (let i = 0; i < 46; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.8,
    dx: (Math.random() - 0.5) * 0.35,
    dy: (Math.random() - 0.5) * 0.35
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const color = getComputedStyle(document.documentElement).getPropertyValue("--particle-color").trim() || "rgba(56, 189, 248, 0.45)";
  particles.forEach((p) => {
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();
