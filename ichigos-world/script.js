// =========================================================================
// 1. PASTE YOUR DISCORD WEBHOOK URL BELOW (FREE $0 DISCORD API)
// How to get it: Discord Server -> Channel Settings -> Integrations -> Webhooks
// =========================================================================
const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1581991367180165180/EaId2pkLgfbHEXH7KRc9jLlWzeODeURfP1dci5dLNbA0OjiW2b9tapWI2c3sqQB-wMO7";

// Motivational Lines
const quotes = [
  "Every legend starts at level one—stay locked in, keep grinding, and turn every setback into your next comeback.",
  "Aim sharp, stay calm under pressure, and let your clutch plays speak louder than words.",
  "Greatness isn't given in the lobby—it's earned round after round when nobody is watching.",
  "Whether it's ranked or real life, never surrender a winnable round."
];

// Game Profiles & Custom Animated SVG Weapon Cursors
const gamesData = {
  minecraft: {
    name: "Minecraft",
    weapon: "Diamond Sword",
    style: "Crystal & Sword PvP / Hardcore Survival",
    loadout: "Sharpness V Diamond Sword + Ender Pearls",
    desc: "From speed-bridging and combo-locking opponents in PvP to building emerald-lit bases in survival worlds.",
    svg: `<svg viewBox="0 0 64 64" width="44" height="44">
      <path d="M52 6 L58 12 L26 44 L20 38 Z" fill="#22d3ee" stroke="#083344" stroke-width="2"/>
      <path d="M52 6 L55 9 L23 41 L20 38 Z" fill="#a5f3fc"/>
      <path d="M14 34 L30 50 L26 54 L10 38 Z" fill="#0e7490" stroke="#083344" stroke-width="2"/>
      <path d="M16 44 L20 48 L11 57 L7 53 Z" fill="#92400e" stroke="#451a03" stroke-width="2"/>
      <rect x="6" y="52" width="7" height="7" rx="1" fill="#22d3ee" stroke="#083344" stroke-width="1.5"/>
    </svg>`
  },
  valorant: {
    name: "Valorant",
    weapon: "Jett's Kunai (Bladestorm)",
    style: "Aggressive Entry Duelist",
    loadout: "Vandal + Jett Bladestorm Knives",
    desc: "High-mobility entry fragger. Updraft, dash onto site, and hit crisp mid-air right-click kunai clutches.",
    svg: `<svg viewBox="0 0 64 64" width="44" height="44">
      <polygon points="8,8 34,22 22,34" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/>
      <polygon points="8,8 28,25 22,34" fill="#7dd3fc"/>
      <rect x="27" y="29" width="14" height="5" rx="2" transform="rotate(45 27 29)" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
      <circle cx="46" cy="46" r="7" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
      <circle cx="46" cy="46" r="3" fill="#00ff88"/>
    </svg>`
  },
  freefire: {
    name: "Free Fire",
    weapon: "Desert Eagle (One-Tap)",
    style: "Rusher / One-Tap Headshot Specialist",
    loadout: "Desert Eagle + MP40 + Gloo Walls",
    desc: "Fast drag-headshot precision with the Desert Eagle in Clash Squad and rapid 360-degree gloo-wall plays.",
    svg: `<svg viewBox="0 0 64 64" width="46" height="46">
      <path d="M10 18 L52 18 L55 24 L50 28 L26 28 L22 46 L12 46 L16 28 L10 26 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
      <rect x="14" y="20" width="36" height="4" fill="#f8fafc"/>
      <rect x="14" y="30" width="8" height="14" rx="2" fill="#1e293b"/>
      <circle cx="56" cy="21" r="3" fill="#00ff88"/>
    </svg>`
  },
  bgmi: {
    name: "BGMI",
    weapon: "Golden Pan (Iconic Melee)",
    style: "Assaulter & IGL",
    loadout: "M416 (6x Spray) + AKM + Level 3 Gear",
    desc: "Blocking bullets with the legendary Golden Pan and dominating final circles in Erangel and Miramar.",
    svg: `<svg viewBox="0 0 64 64" width="44" height="44">
      <circle cx="24" cy="24" r="16" fill="#facc15" stroke="#713f12" stroke-width="2.5"/>
      <circle cx="24" cy="24" r="11" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
      <rect x="35" y="33" width="22" height="6" rx="3" transform="rotate(42 35 33)" fill="#1e293b" stroke="#facc15" stroke-width="1.5"/>
    </svg>`
  },
  roblox: {
    name: "Roblox",
    weapon: "Emerald Bloxy Katana",
    style: "All-Rounder / Battlegrounds Grinder",
    loadout: "Emerald Katana + Custom Avatar",
    desc: "Grinding anime battlegrounds, obbies, and competitive Roblox arenas with custom gear.",
    svg: `<svg viewBox="0 0 64 64" width="44" height="44">
      <path d="M10 10 L18 10 L50 42 L44 48 L12 16 Z" fill="#00ff88" stroke="#022c22" stroke-width="2"/>
      <rect x="38" y="44" width="14" height="4" rx="2" transform="rotate(-45 38 44)" fill="#facc15"/>
      <rect x="46" y="46" width="12" height="5" rx="2" transform="rotate(45 46 46)" fill="#0f172a"/>
    </svg>`
  }
};

// DOM Elements
const menuToggle = document.getElementById("menu-toggle");
const closeMenu = document.getElementById("close-menu");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebar-overlay");
const gamesToggle = document.getElementById("games-toggle");
const gamesSubmenu = document.getElementById("games-submenu");
const navItems = document.querySelectorAll(".nav-item[data-section]");
const subItems = document.querySelectorAll(".sub-item[data-game]");
const gamePills = document.querySelectorAll(".game-pill[data-game]");
const viewSections = document.querySelectorAll(".view-section");

const customCursor = document.getElementById("custom-cursor");
const cursorGraphic = document.getElementById("cursor-graphic");
const cursorBadgeText = document.getElementById("cursor-badge-text");
const resetCursorBtn = document.getElementById("reset-cursor-btn");

// Open / Close Sidebar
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

// Toggle Games Submenu
gamesToggle.addEventListener("click", () => {
  const isOpen = gamesSubmenu.classList.toggle("open");
  gamesToggle.setAttribute("aria-expanded", String(isOpen));
});

// Switch Sections
function showSection(sectionId) {
  viewSections.forEach((sec) => sec.classList.remove("active"));
  const target = document.getElementById(`section-${sectionId}`);
  if (target) target.classList.add("active");

  navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.section === sectionId);
  });
}

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    const section = item.dataset.section;
    showSection(section);
    if (section !== "games") {
      closeSidebar();
    }
  });
});

// Equip Custom Weapon Cursor & Update Game Panel
function selectGame(gameKey) {
  const data = gamesData[gameKey];
  if (!data) return;

  showSection("games");
  document.getElementById("game-title").textContent = data.name;
  document.getElementById("game-subtitle").textContent = `Custom cursor equipped: ${data.weapon}`;
  document.getElementById("detail-name").textContent = data.name;
  document.getElementById("detail-weapon-name").textContent = `Equipped: ${data.weapon}`;
  document.getElementById("detail-desc").textContent = data.desc;
  document.getElementById("detail-style").textContent = data.style;
  document.getElementById("detail-loadout").textContent = data.loadout;
  document.getElementById("detail-cursor").textContent = `Animated ${data.weapon}`;

  // Highlight active submenu & pill
  subItems.forEach((btn) => btn.classList.toggle("active", btn.dataset.game === gameKey));
  gamePills.forEach((btn) => btn.classList.toggle("active", btn.dataset.game === gameKey));

  // Activate Custom Animated Cursor
  cursorGraphic.innerHTML = data.svg;
  customCursor.classList.remove("hidden");
  document.body.classList.add("custom-cursor-active");
  cursorBadgeText.textContent = `Cursor: ${data.weapon}`;

  closeSidebar();
}

subItems.forEach((btn) => {
  btn.addEventListener("click", () => selectGame(btn.dataset.game));
});

gamePills.forEach((btn) => {
  btn.addEventListener("click", () => selectGame(btn.dataset.game));
});

document.querySelectorAll(".rank-card[data-game]").forEach((card) => {
  card.addEventListener("click", () => selectGame(card.dataset.game));
});

resetCursorBtn.addEventListener("click", () => {
  document.body.classList.remove("custom-cursor-active");
  customCursor.classList.add("hidden");
  cursorBadgeText.textContent = "Cursor: Neon Default";
  subItems.forEach((btn) => btn.classList.remove("active"));
  gamePills.forEach((btn) => btn.classList.remove("active"));
});

// Mouse Tracking & Click Slash Animation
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

// Hero Buttons & Motivational Quote Rotator
document.getElementById("explore-games-btn").addEventListener("click", () => {
  selectGame("valorant");
});

let quoteIndex = 0;
document.getElementById("new-quote-btn").addEventListener("click", () => {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  document.getElementById("motivational-quote").textContent = `"${quotes[quoteIndex]}"`;
});

// Contact Me -> Send to Discord Webhook on Enter or Submit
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
    formStatus.textContent = "Setup needed: Paste your free Discord Webhook URL at line 5 of script.js to receive messages!";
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
        embeds: [
          {
            title: "📩 New Message from ichigoat.xyz",
            color: 65416,
            fields: [
              { name: "From Email", value: email, inline: false },
              { name: "Message", value: message, inline: false }
            ],
            timestamp: new Date().toISOString()
          }
        ]
      })
    });

    if (response.ok) {
      formStatus.className = "form-status success";
      formStatus.textContent = "Sent! Your message just landed in Ichigo's Discord.";
      discordForm.reset();
    } else {
      throw new Error(`Discord returned status ${response.status}`);
    }
  } catch (err) {
    formStatus.className = "form-status error";
    formStatus.textContent = "Failed to send message. Double-check your Discord Webhook URL in script.js.";
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = "Send to Discord ⚡";
  }
});

// Ambient Emerald Particle Background
const canvas = document.getElementById("particle-canvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

for (let i = 0; i < 45; i++) {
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
  particles.forEach((p) => {
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0, 255, 136, 0.35)";
    ctx.fill();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();
