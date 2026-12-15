// =========================================================================
// 1. DISCORD WEBHOOK, ADMIN KEY & ANTI-SPAM COOLDOWN CONFIGURATION
// =========================================================================
const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1581991367180165180/EaId2pkLgfbHEXH7KRc9jLlWzeODeURfP1dci5dLNbA0OjiW2b9tapWI2c3sqQB-wMO7";

// Private Admin Key required when opening your secret URL (#ichigo-admin or ?ichigo=admin)
const ICHIGO_ADMIN_KEY = "Sandeep123$";

// Cooldown durations (in seconds)
const NEW_TICKET_COOLDOWN_SEC = 45;
const REPLY_COOLDOWN_SEC = 15;

// Optional shared JSON endpoint for cross-device ticket sync
const SHARED_TICKETS_API_URL = "";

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

// Animated Cursors & Crosshairs Library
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
    label: "Cyber Pro Crosshair (+)",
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
    label: "Neon Dot Crosshair",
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

// Game Profiles (Strictly Separated: Valorant ID only in Valorant, Minecraft ID only in Minecraft)
const gamesData = {
  valorant: {
    name: "Valorant",
    badge: "VALORANT PROFILE",
    idLabel: "RIOT ID // VALORANT USERNAME",
    ign: "HisJett#goats",
    cursorKey: "val-kunai",
    style: "Aggressive Duelist / Entry",
    loadout: "Vandal + Jett Bladestorm",
    desc: "5v5 tactical character shooter. Dash onto site, hit clean Vandal headshots, and clutch up rounds.",
    logoSvg: `<svg viewBox="0 0 24 24" width="30" height="30" fill="#ff4655">
      <path d="M2 4l9.5 12.2V20L2 8.2V4zm20 0v4.2L15.6 16h-4.8L22 4z"/>
    </svg>`
  },
  minecraft: {
    name: "Minecraft",
    badge: "MINECRAFT PROFILE",
    idLabel: "JAVA & BEDROCK // MINECRAFT USERNAME",
    ign: "Alern",
    cursorKey: "mc-sword",
    style: "PvP & Hardcore Survival",
    loadout: "Sharpness V Diamond Sword",
    desc: "Default Diamond Sword equipped. Crystal/sword PvP combos, survival worlds, and building cool bases.",
    logoSvg: `<svg viewBox="0 0 24 24" width="30" height="30">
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
// 2. REACTBITS-STYLE SPOTLIGHT & MAGNETIC HOVER MICRO-INTERACTIONS
// =========================================================================
document.querySelectorAll(".spotlight-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  });
});

document.querySelectorAll(".magnetic-btn").forEach((btn) => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const offsetX = (e.clientX - rect.left - rect.width / 2) * 0.16;
    const offsetY = (e.clientY - rect.top - rect.height / 2) * 0.22;
    btn.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "";
  });
});

// =========================================================================
// 3. VISITOR LOCAL TIME + GLOBAL UTC CLOCK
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
// 4. OG SONGS JUKEBOX & YOUTUBE SEARCH PLAYER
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

  const localMatch = ogSongs.find(
    (s) => s.title.toLowerCase().includes(query.toLowerCase()) || s.artist.toLowerCase().includes(query.toLowerCase())
  );
  if (localMatch) {
    playOgSong(localMatch);
    songSearchStatus.textContent = `Playing OG track: ${localMatch.title} — ${localMatch.artist}`;
    return;
  }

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
// 5. SMOOTH PAGE TRANSITIONS + SIDEWAYS RAILS ("ichigoat.xyz") + SECRET ROUTE
// =========================================================================
const sectionOrder = ["home", "games", "ranks", "hobbies", "contact"];
let currentSectionIndex = 0;
let lastPageSwitchTime = 0;
let railOffset = 0;
let isSecretAdminRouteActive = false;

const viewSections = document.querySelectorAll(".view-section");
const navItems = document.querySelectorAll(".nav-item[data-section]");
const pageDots = document.querySelectorAll(".dot-btn[data-section]");
const warpBeam = document.getElementById("warp-beam");
const railLeftTrack = document.getElementById("rail-track-left");
const railRightTrack = document.getElementById("rail-track-right");
const sideRails = document.querySelectorAll(".side-rail");

function animateSideRails(direction) {
  railOffset += direction * 75;
  railLeftTrack.style.transform = `rotate(180deg) translateY(${railOffset}px)`;
  railRightTrack.style.transform = `translateY(${-railOffset}px)`;

  sideRails.forEach((r) => r.classList.add("boost"));
  clearTimeout(window.__railBoostTimer);
  window.__railBoostTimer = setTimeout(() => {
    sideRails.forEach((r) => r.classList.remove("boost"));
  }, 550);
}

function triggerWarpBeam(goingBackward) {
  warpBeam.classList.remove("sweep-down", "sweep-up");
  void warpBeam.offsetWidth;
  warpBeam.classList.add(goingBackward ? "sweep-up" : "sweep-down");
}

function openSecretAdminPage() {
  isSecretAdminRouteActive = true;
  viewSections.forEach((sec) => sec.classList.remove("active", "slide-next", "slide-prev"));
  const secretSec = document.getElementById("section-ichigo-secret");
  if (secretSec) secretSec.classList.add("active", "slide-next");
  navItems.forEach((item) => item.classList.remove("active"));
  pageDots.forEach((dot) => dot.classList.remove("active"));
}

function showSection(sectionId) {
  isSecretAdminRouteActive = false;
  const newIndex = sectionOrder.indexOf(sectionId);
  if (newIndex === -1) return;

  const goingBackward = newIndex < currentSectionIndex;
  const changed = newIndex !== currentSectionIndex;
  currentSectionIndex = newIndex;

  if (changed) {
    triggerWarpBeam(goingBackward);
    animateSideRails(goingBackward ? -1 : 1);
  }

  viewSections.forEach((sec) => {
    sec.classList.remove("active", "slide-next", "slide-prev");
  });

  const target = document.getElementById(`section-${sectionId}`);
  if (target) {
    target.classList.add("active", goingBackward ? "slide-prev" : "slide-next");
  }

  navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.section === sectionId);
  });

  pageDots.forEach((dot) => {
    dot.classList.toggle("active", dot.dataset.section === sectionId);
  });
}

function checkInitialRoute() {
  const hash = window.location.hash.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  if (hash === "#ichigo-admin" || params.get("ichigo") === "admin") {
    openSecretAdminPage();
  } else {
    showSection("home");
  }
}
checkInitialRoute();
window.addEventListener("hashchange", checkInitialRoute);

document.getElementById("admin-exit-home-btn").addEventListener("click", () => {
  history.replaceState(null, "", window.location.pathname);
  showSection("home");
});

function goNextSection() {
  if (isSecretAdminRouteActive) return;
  const now = Date.now();
  if (now - lastPageSwitchTime < 550) return;
  lastPageSwitchTime = now;
  const nextIdx = (currentSectionIndex + 1) % sectionOrder.length;
  showSection(sectionOrder[nextIdx]);
}

function goPrevSection() {
  if (isSecretAdminRouteActive) return;
  const now = Date.now();
  if (now - lastPageSwitchTime < 550) return;
  lastPageSwitchTime = now;
  const prevIdx = (currentSectionIndex - 1 + sectionOrder.length) % sectionOrder.length;
  showSection(sectionOrder[prevIdx]);
}

window.addEventListener("wheel", (e) => {
  if (isSecretAdminRouteActive) return;
  if (musicModalOverlay.classList.contains("open") || sidebar.classList.contains("open")) return;
  if (e.target.closest(".chat-feed, .admin-ticket-list")) return;
  if (Math.abs(e.deltaY) < 35) return;
  if (e.deltaY > 0) {
    goNextSection();
  } else {
    goPrevSection();
  }
}, { passive: true });

let touchStartY = 0;
window.addEventListener("touchstart", (e) => {
  touchStartY = e.changedTouches[0].screenY;
}, { passive: true });

window.addEventListener("touchend", (e) => {
  if (isSecretAdminRouteActive) return;
  if (musicModalOverlay.classList.contains("open") || sidebar.classList.contains("open")) return;
  if (e.target.closest(".chat-feed, .admin-ticket-list")) return;
  const touchEndY = e.changedTouches[0].screenY;
  const diffY = touchStartY - touchEndY;
  if (Math.abs(diffY) < 55) return;
  if (diffY > 0) {
    goNextSection();
  } else {
    goPrevSection();
  }
}, { passive: true });

window.addEventListener("keydown", (e) => {
  if (isSecretAdminRouteActive) return;
  if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
  if (e.key === "ArrowDown" || e.key === "PageDown") {
    goNextSection();
  } else if (e.key === "ArrowUp" || e.key === "PageUp") {
    goPrevSection();
  }
});

pageDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    if (isSecretAdminRouteActive) history.replaceState(null, "", window.location.pathname);
    showSection(dot.dataset.section);
  });
});

document.getElementById("swipe-next-cue").addEventListener("click", goNextSection);

// =========================================================================
// 6. MULTI-BACKGROUND THEME SELECTOR, SIDEBAR & GAME SELECTION
// =========================================================================
const themeSelect = document.getElementById("theme-select");
const themeValues = ["black-blue", "black-green", "black-purple", "black-crimson", "white"];

function setTheme(theme) {
  const validTheme = themeValues.includes(theme) ? theme : "black-blue";
  document.documentElement.setAttribute("data-theme", validTheme);
  localStorage.setItem("ichigo-theme-v9", validTheme);
  themeSelect.value = validTheme;
}

setTheme(localStorage.getItem("ichigo-theme-v9") || "black-blue");

themeSelect.addEventListener("change", (e) => setTheme(e.target.value));

document.getElementById("quick-theme-tile").addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = themeValues[(themeValues.indexOf(current) + 1) % themeValues.length];
  setTheme(next);
});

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
    if (isSecretAdminRouteActive) history.replaceState(null, "", window.location.pathname);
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
  document.getElementById("detail-logo").innerHTML = data.logoSvg;
  document.getElementById("detail-badge").textContent = data.badge;
  document.getElementById("detail-name").textContent = data.name;
  document.getElementById("ign-platform-label").textContent = data.idLabel;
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
  document.getElementById("detail-badge").textContent = data.badge;
  document.getElementById("detail-name").textContent = data.name;
  document.getElementById("ign-platform-label").textContent = data.idLabel;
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
  const btn = document.getElementById("copy-ign-btn");
  btn.textContent = "Copied ✓";
  setTimeout(() => { btn.textContent = "Copy 📋"; }, 1600);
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
document.getElementById("open-contact-btn").addEventListener("click", () => showSection("contact"));

document.querySelectorAll(".bento-tile[data-jump]").forEach((tile) => {
  tile.addEventListener("click", () => showSection(tile.dataset.jump));
});

// =========================================================================
// 7. FULL TICKET SYSTEM WITH ANTI-SPAM COOLDOWNS + SECRET ADMIN CONSOLE
// =========================================================================
const TICKETS_STORAGE_KEY = "ichigo_support_tickets_v1";
const MY_TICKET_IDS_KEY = "ichigo_my_ticket_ids_v1";
const COOLDOWN_CREATE_KEY = "ichigo_cd_create_until";
const COOLDOWN_REPLY_KEY = "ichigo_cd_reply_until";

let selectedAdminTicketId = null;
let activeVisitorTicketId = null;
let isAdminUnlocked = false;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getRemainingCooldown(storageKey) {
  const until = Number(localStorage.getItem(storageKey) || 0);
  const diff = Math.ceil((until - Date.now()) / 1000);
  return diff > 0 ? diff : 0;
}

function setCooldown(storageKey, seconds) {
  localStorage.setItem(storageKey, String(Date.now() + seconds * 1000));
}

async function loadTickets() {
  if (SHARED_TICKETS_API_URL) {
    try {
      const res = await fetch(SHARED_TICKETS_API_URL);
      if (res.ok) {
        const data = await res.json();
        return Array.isArray(data) ? data : (data.record || []);
      }
    } catch (e) {
      console.warn("Shared API fallback to localStorage", e);
    }
  }
  try {
    return JSON.parse(localStorage.getItem(TICKETS_STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

async function saveTickets(tickets) {
  localStorage.setItem(TICKETS_STORAGE_KEY, JSON.stringify(tickets));
  if (SHARED_TICKETS_API_URL) {
    try {
      await fetch(SHARED_TICKETS_API_URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tickets)
      });
    } catch (e) {
      console.warn("Shared API sync failed", e);
    }
  }
}

function getMyTicketIds() {
  try {
    return JSON.parse(localStorage.getItem(MY_TICKET_IDS_KEY) || "[]");
  } catch {
    return [];
  }
}

function addMyTicketId(id) {
  const list = getMyTicketIds();
  if (!list.includes(id)) {
    list.unshift(id);
    localStorage.setItem(MY_TICKET_IDS_KEY, JSON.stringify(list.slice(0, 8)));
  }
  renderRecentTicketChips();
}

async function notifyDiscordTicket(ticket, eventLabel, latestText) {
  if (!DISCORD_WEBHOOK_URL || !DISCORD_WEBHOOK_URL.startsWith("https://discord.com/api/webhooks/")) {
    console.error("Invalid Discord Webhook URL");
    return { ok: false, error: "Invalid Discord Webhook URL" };
  }
  const colorMap = { open: 3718648, replied: 2278750, closed: 15548997 };
  const safeText = String(latestText || "").slice(0, 1024) || "(empty)";
  const payload = {
    username: "Ichigo Ticket Bot",
    content: `📩 **${eventLabel}** from **${ticket.name}** (\`${ticket.id}\`)`,
    embeds: [{
      title: `🎫 [${ticket.id}] ${eventLabel}`,
      color: colorMap[ticket.status] || 3718648,
      fields: [
        { name: "From", value: `${ticket.name} (${ticket.email})`, inline: true },
        { name: "Status", value: ticket.status.toUpperCase(), inline: true },
        { name: "Topic", value: ticket.topic, inline: false },
        { name: "Message", value: safeText, inline: false }
      ],
      timestamp: new Date().toISOString()
    }]
  };

  try {
    const res = await fetch(DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      let errDetail = `HTTP ${res.status}`;
      try {
        const errJson = await res.json();
        if (errJson && errJson.message) errDetail += ` (${errJson.message})`;
      } catch (_) {}
      console.error("Discord webhook error:", errDetail);
      return { ok: false, error: errDetail };
    }
    return { ok: true };
  } catch (e) {
    console.error("Discord webhook network/CORS error:", e);
    return { ok: false, error: e.message || "Network error" };
  }
}

setInterval(() => {
  const createBtn = document.getElementById("create-ticket-btn");
  if (createBtn) {
    const remCreate = getRemainingCooldown(COOLDOWN_CREATE_KEY);
    if (remCreate > 0) {
      createBtn.disabled = true;
      createBtn.textContent = `Cooldown: Wait ${remCreate}s before opening another ticket`;
    } else if (createBtn.textContent.startsWith("Cooldown:")) {
      createBtn.disabled = false;
      createBtn.textContent = "Create Ticket & Notify Ichigo ⚡";
    }
  }

  const replyBtn = document.getElementById("visitor-reply-submit-btn");
  const replyNotice = document.getElementById("visitor-reply-cooldown");
  if (replyBtn) {
    const remReply = getRemainingCooldown(COOLDOWN_REPLY_KEY);
    if (remReply > 0) {
      replyBtn.disabled = true;
      replyBtn.textContent = `Wait ${remReply}s`;
      if (replyNotice) replyNotice.textContent = `Anti-spam cooldown active (${remReply}s remaining)...`;
    } else if (replyBtn.disabled) {
      replyBtn.disabled = false;
      replyBtn.textContent = "Send Reply";
      if (replyNotice) replyNotice.textContent = "";
    }
  }
}, 500);

const ticketTabs = document.querySelectorAll(".ticket-tab[data-tview]");
const ticketPanels = document.querySelectorAll(".ticket-panel");

function switchTicketTab(viewName) {
  ticketTabs.forEach((t) => t.classList.toggle("active", t.dataset.tview === viewName));
  ticketPanels.forEach((p) => p.classList.toggle("active", p.id === `tview-${viewName}`));
  if (viewName === "lookup") renderRecentTicketChips();
}

ticketTabs.forEach((tab) => {
  tab.addEventListener("click", () => switchTicketTab(tab.dataset.tview));
});

const createTicketForm = document.getElementById("create-ticket-form");
const createStatus = document.getElementById("create-status");

createTicketForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const rem = getRemainingCooldown(COOLDOWN_CREATE_KEY);
  if (rem > 0) {
    createStatus.className = "form-status error";
    createStatus.textContent = `Please wait ${rem}s before opening a new ticket.`;
    return;
  }

  const name = document.getElementById("ticket-name").value.trim();
  const email = document.getElementById("ticket-email").value.trim();
  const topic = document.getElementById("ticket-topic").value;
  const message = document.getElementById("ticket-message").value.trim();
  if (!name || !email || !message) return;

  const btn = document.getElementById("create-ticket-btn");
  btn.disabled = true;
  btn.textContent = "Opening Ticket...";

  const ticketId = "TKT-" + Math.floor(1000 + Math.random() * 9000);
  const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const newTicket = {
    id: ticketId,
    name,
    email,
    topic,
    status: "open",
    createdAt: new Date().toISOString(),
    messages: [
      { sender: "visitor", author: name, text: message, time: nowStr }
    ]
  };

  const tickets = await loadTickets();
  tickets.unshift(newTicket);
  await saveTickets(tickets);
  addMyTicketId(ticketId);
  const webhookResult = await notifyDiscordTicket(newTicket, "New Support Ticket Opened", message);
  setCooldown(COOLDOWN_CREATE_KEY, NEW_TICKET_COOLDOWN_SEC);

  createTicketForm.reset();
  if (webhookResult && webhookResult.ok) {
    createStatus.className = "form-status success";
    createStatus.innerHTML = `Ticket <strong>${ticketId}</strong> created & sent to Ichigo's Discord!`;
  } else {
    createStatus.className = "form-status error";
    createStatus.innerHTML = `Ticket <strong>${ticketId}</strong> saved locally, but Discord webhook returned: ${escapeHtml((webhookResult && webhookResult.error) || "Unknown error")}.`;
  }

  setTimeout(() => {
    switchTicketTab("lookup");
    document.getElementById("lookup-ticket-id").value = ticketId;
    openVisitorTicket(ticketId);
  }, 650);
});

function renderRecentTicketChips() {
  const bar = document.getElementById("recent-tickets-bar");
  const ids = getMyTicketIds();
  if (!ids.length) {
    bar.innerHTML = "";
    return;
  }
  bar.innerHTML = `<span>Your Tickets:</span>` + ids.map((id) =>
    `<button type="button" class="recent-chip" data-open-id="${escapeHtml(id)}">${escapeHtml(id)}</button>`
  ).join("");

  bar.querySelectorAll(".recent-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const id = chip.dataset.openId;
      document.getElementById("lookup-ticket-id").value = id;
      openVisitorTicket(id);
    });
  });
}
renderRecentTicketChips();

document.getElementById("lookup-ticket-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("lookup-ticket-id").value.trim().toUpperCase();
  if (id) openVisitorTicket(id);
});

async function openVisitorTicket(ticketId) {
  activeVisitorTicketId = ticketId;
  const container = document.getElementById("visitor-thread-container");
  const tickets = await loadTickets();
  const ticket = tickets.find((t) => t.id.toUpperCase() === ticketId.toUpperCase());

  if (!ticket) {
    container.innerHTML = `<p class="empty-hint">No ticket found with ID <strong>${escapeHtml(ticketId)}</strong>.</p>`;
    return;
  }

  const statusClass = `status-${ticket.status}`;
  const msgsHtml = ticket.messages.map((m) => `
    <div class="chat-msg ${m.sender === "staff" ? "staff" : "visitor"}">
      <div class="chat-meta">
        <span>${m.sender === "staff" ? "🛡️ Ichigo (Owner)" : escapeHtml(m.author)}</span>
        <span>${escapeHtml(m.time)}</span>
      </div>
      <div>${escapeHtml(m.text)}</div>
    </div>
  `).join("");

  const remReply = getRemainingCooldown(COOLDOWN_REPLY_KEY);

  const replyControls = ticket.status === "closed"
    ? `<div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
         <span style="color:#f87171; font-size:0.85rem;">This ticket has been closed.</span>
         <button type="button" id="visitor-reopen-btn" class="btn-action-sm">Reopen Ticket ↻</button>
       </div>`
    : `<form id="visitor-reply-form" class="reply-bar">
         <input type="text" id="visitor-reply-input" placeholder="Write a follow-up message..." required />
         <button type="submit" id="visitor-reply-submit-btn" class="btn-primary" ${remReply > 0 ? "disabled" : ""}>
           ${remReply > 0 ? `Wait ${remReply}s` : "Send Reply"}
         </button>
       </form>
       <div id="visitor-reply-cooldown" class="cooldown-notice">${remReply > 0 ? `Anti-spam cooldown active (${remReply}s remaining)...` : ""}</div>`;

  container.innerHTML = `
    <div class="thread-header">
      <div>
        <strong>${escapeHtml(ticket.id)}</strong> — <span>${escapeHtml(ticket.topic)}</span>
        <div style="font-size:0.78rem; color:var(--text-muted);">Opened by ${escapeHtml(ticket.name)} (${escapeHtml(ticket.email)})</div>
      </div>
      <span class="status-pill ${statusClass}">${escapeHtml(ticket.status)}</span>
    </div>
    <div class="chat-feed" id="visitor-chat-feed">${msgsHtml}</div>
    ${replyControls}
  `;

  const feed = document.getElementById("visitor-chat-feed");
  if (feed) feed.scrollTop = feed.scrollHeight;

  const replyForm = document.getElementById("visitor-reply-form");
  if (replyForm) {
    replyForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const rem = getRemainingCooldown(COOLDOWN_REPLY_KEY);
      if (rem > 0) return;

      const text = document.getElementById("visitor-reply-input").value.trim();
      if (!text) return;

      const all = await loadTickets();
      const target = all.find((t) => t.id === ticket.id);
      if (!target) return;
      const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      target.messages.push({ sender: "visitor", author: target.name, text, time: nowStr });
      if (target.status === "replied") target.status = "open";
      await saveTickets(all);
      await notifyDiscordTicket(target, "Visitor Replied to Ticket", text);
      setCooldown(COOLDOWN_REPLY_KEY, REPLY_COOLDOWN_SEC);
      openVisitorTicket(target.id);
    });
  }

  const reopenBtn = document.getElementById("visitor-reopen-btn");
  if (reopenBtn) {
    reopenBtn.addEventListener("click", async () => {
      const rem = getRemainingCooldown(COOLDOWN_REPLY_KEY);
      if (rem > 0) return;
      const all = await loadTickets();
      const target = all.find((t) => t.id === ticket.id);
      if (!target) return;
      target.status = "open";
      const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      target.messages.push({ sender: "visitor", author: target.name, text: "Reopened the ticket.", time: nowStr });
      await saveTickets(all);
      await notifyDiscordTicket(target, "Ticket Reopened by Visitor", "Visitor reopened this ticket.");
      setCooldown(COOLDOWN_REPLY_KEY, REPLY_COOLDOWN_SEC);
      openVisitorTicket(target.id);
    });
  }
}

// =========================================================================
// 8. PRIVATE SECRET ADMIN PORTAL (KEY: Sandeep123$)
// =========================================================================
document.getElementById("admin-login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const key = document.getElementById("admin-pin-input").value.trim();
  const statusEl = document.getElementById("admin-login-status");
  if (key === ICHIGO_ADMIN_KEY) {
    isAdminUnlocked = true;
    document.getElementById("admin-lock-box").style.display = "none";
    document.getElementById("admin-dashboard").style.display = "block";
    statusEl.textContent = "";
    renderAdminDashboard();
  } else {
    statusEl.className = "form-status error";
    statusEl.textContent = "Access Denied: Invalid Admin Key.";
  }
});

document.getElementById("admin-logout-btn").addEventListener("click", () => {
  isAdminUnlocked = false;
  document.getElementById("admin-pin-input").value = "";
  document.getElementById("admin-dashboard").style.display = "none";
  document.getElementById("admin-lock-box").style.display = "block";
});

document.getElementById("admin-refresh-btn").addEventListener("click", renderAdminDashboard);

async function renderAdminDashboard() {
  const tickets = await loadTickets();
  document.getElementById("admin-ticket-count").textContent = tickets.length;
  const listEl = document.getElementById("admin-ticket-list");

  if (!tickets.length) {
    listEl.innerHTML = `<p class="empty-hint">No tickets yet.</p>`;
    document.getElementById("admin-thread-view").innerHTML = `<p class="empty-hint">Waiting for incoming tickets...</p>`;
    return;
  }

  if (!selectedAdminTicketId || !tickets.some((t) => t.id === selectedAdminTicketId)) {
    selectedAdminTicketId = tickets[0].id;
  }

  listEl.innerHTML = tickets.map((t) => `
    <button type="button" class="admin-ticket-item ${t.id === selectedAdminTicketId ? "active" : ""}" data-admin-id="${escapeHtml(t.id)}">
      <div class="admin-ticket-item-top">
        <strong>${escapeHtml(t.id)}</strong>
        <span class="status-pill status-${t.status}">${escapeHtml(t.status)}</span>
      </div>
      <div style="font-size:0.84rem; font-weight:700;">${escapeHtml(t.name)}</div>
      <div style="font-size:0.74rem; color:var(--text-muted);">${escapeHtml(t.topic)}</div>
    </button>
  `).join("");

  listEl.querySelectorAll(".admin-ticket-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedAdminTicketId = btn.dataset.adminId;
      renderAdminDashboard();
    });
  });

  renderAdminThread(tickets.find((t) => t.id === selectedAdminTicketId));
}

function renderAdminThread(ticket) {
  const viewEl = document.getElementById("admin-thread-view");
  if (!ticket) return;

  const msgsHtml = ticket.messages.map((m) => `
    <div class="chat-msg ${m.sender === "staff" ? "staff" : "visitor"}">
      <div class="chat-meta">
        <span>${m.sender === "staff" ? "🛡️ Ichigo (You)" : escapeHtml(m.author)}</span>
        <span>${escapeHtml(m.time)}</span>
      </div>
      <div>${escapeHtml(m.text)}</div>
    </div>
  `).join("");

  const toggleCloseBtn = ticket.status === "closed"
    ? `<button type="button" id="admin-reopen-btn" class="btn-action-sm">Reopen Ticket ↻</button>`
    : `<button type="button" id="admin-close-btn" class="btn-danger">Close Ticket ✕</button>`;

  viewEl.innerHTML = `
    <div class="thread-header">
      <div>
        <strong>${escapeHtml(ticket.id)}</strong> • ${escapeHtml(ticket.name)}
        <div style="font-size:0.75rem; color:var(--text-muted);">${escapeHtml(ticket.email)} • ${escapeHtml(ticket.topic)}</div>
      </div>
      <span class="status-pill status-${ticket.status}">${escapeHtml(ticket.status)}</span>
    </div>

    <div class="admin-actions-row">
      ${toggleCloseBtn}
      <button type="button" id="admin-delete-btn" class="btn-danger">Delete Ticket 🗑️</button>
    </div>

    <div class="chat-feed" id="admin-chat-feed">${msgsHtml}</div>

    <form id="admin-reply-form" class="reply-bar">
      <input type="text" id="admin-reply-input" placeholder="Reply as Ichigo..." required />
      <button type="submit" class="btn-primary">Reply ⚡</button>
    </form>
  `;

  const feed = document.getElementById("admin-chat-feed");
  if (feed) feed.scrollTop = feed.scrollHeight;

  document.getElementById("admin-reply-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = document.getElementById("admin-reply-input").value.trim();
    if (!text) return;
    const all = await loadTickets();
    const target = all.find((t) => t.id === ticket.id);
    if (!target) return;
    const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    target.messages.push({ sender: "staff", author: "Ichigo", text, time: nowStr });
    if (target.status !== "closed") target.status = "replied";
    await saveTickets(all);
    await notifyDiscordTicket(target, "Ichigo Replied to Ticket", text);
    renderAdminDashboard();
  });

  const closeBtn = document.getElementById("admin-close-btn");
  if (closeBtn) {
    closeBtn.addEventListener("click", async () => {
      const all = await loadTickets();
      const target = all.find((t) => t.id === ticket.id);
      if (!target) return;
      target.status = "closed";
      const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      target.messages.push({ sender: "staff", author: "Ichigo", text: "Ticket marked as CLOSED by Ichigo.", time: nowStr });
      await saveTickets(all);
      await notifyDiscordTicket(target, "Ticket Closed by Ichigo", "This ticket has been closed.");
      renderAdminDashboard();
    });
  }

  const reopenBtn = document.getElementById("admin-reopen-btn");
  if (reopenBtn) {
    reopenBtn.addEventListener("click", async () => {
      const all = await loadTickets();
      const target = all.find((t) => t.id === ticket.id);
      if (!target) return;
      target.status = "open";
      const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      target.messages.push({ sender: "staff", author: "Ichigo", text: "Ticket REOPENED by Ichigo.", time: nowStr });
      await saveTickets(all);
      renderAdminDashboard();
    });
  }

  document.getElementById("admin-delete-btn").addEventListener("click", async () => {
    const all = await loadTickets();
    const filtered = all.filter((t) => t.id !== ticket.id);
    await saveTickets(filtered);
    selectedAdminTicketId = null;
    renderAdminDashboard();
  });
}

// =========================================================================
// 9. AMBIENT DYNAMIC THEME PARTICLE CANVAS
// =========================================================================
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
