/* ============================================================
   BYTE CLICKER — script.js
   Every section below is labeled with the slide topic it comes
   from, so you can trace each line back to the deck.
============================================================ */

/* ---------- SLIDE 5-8 : Selecting Elements ------------------
   Three different selector methods on purpose, so all of them
   show up somewhere in this file: getElementById (fast, exact id),
   querySelector (first match, CSS syntax), querySelectorAll
   (every match, used for the delegated upgrade list + costs). */

const nameOverlay = document.getElementById("name-overlay");
const nameForm = document.getElementById("name-form");
const nameInput = document.getElementById("player-name-input");
const nameError = document.getElementById("name-error");
const greetingEl = document.querySelector("#player-greeting");

const themeToggleBtn = document.getElementById("theme-toggle");
const themeLabel = document.getElementById("theme-label");
const resetBtn = document.getElementById("reset-btn");

const powerEl = document.getElementById("power");
const powerPerClickEl = document.getElementById("power-per-click");
const autoPowerEl = document.getElementById("auto-power");

const clickTarget = document.getElementById("click-target");
const particleLayer = document.getElementById("particle-layer");

const upgradesList = document.getElementById("upgrades-list");
// querySelectorAll → static NodeList, perfect for forEach (slide 8)
const upgradeCards = document.querySelectorAll(".upgrade-card");

/* ---------- Game state --------------------------------------- */

let state = {
  playerName: "",
  power: 0,
  powerPerClick: 1,
  autoPower: 0,
  powerLevel: 0,
  autoLevel: 0,
  megaLevel: 0,
  powerCost: 25,
  autoCost: 75,
  megaCost: 300,
};

const STORAGE_KEY = "byteClickerSave";

/* ============================================================
   SLIDE 29-30 : Form Validation
   The form submit is intercepted with preventDefault() so the
   browser never actually reloads the page — JS checks the value
   first and only then continues the game.
============================================================ */

nameForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const value = nameInput.value.trim();

  if (value.length < 2) {
    // textContent: plain-text, safe way to show the error message
    nameError.textContent = "กรุณากรอกชื่ออย่างน้อย 2 ตัวอักษร";
    nameInput.style.borderColor = "#ff6b6b";
    return;
  }

  state.playerName = value;
  localStorage.setItem("byteClickerName", value);

  // classList used to hide the overlay instead of removing the node
  nameOverlay.classList.add("hidden");
  greet();
});

function greet() {
  // innerText vs textContent, both shown on purpose (slide 13-14):
  // greetingEl only ever holds plain text so textContent is the
  // correct, safer choice here.
  greetingEl.textContent = `สวัสดี, ${state.playerName} — happy compiling!`;
}

/* ============================================================
   SLIDE 18-19 : classList.toggle() dark-mode pattern
   Applied here to a light/dark theme switch, saved to
   localStorage exactly like the slide's example.
============================================================ */

function applyTheme(isLight) {
  document.body.classList.toggle("light", isLight);
  themeLabel.textContent = isLight ? "Light" : "Dark";
}

themeToggleBtn.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light");
  themeLabel.textContent = isLight ? "Light" : "Dark";
  localStorage.setItem("byteClickerTheme", isLight ? "light" : "dark");
});

/* ============================================================
   SLIDE 20-24 : createElement / append / remove
   Every click spawns a floating "+N" element built from scratch,
   attached with append(), and removed again once its CSS
   animation finishes.
============================================================ */

function spawnParticle(amount) {
  const particle = document.createElement("span"); // built off-screen
  particle.className = "particle";
  particle.textContent = `+${amount}`; // set content before it's visible

  // random-ish horizontal position across the click target
  const x = 40 + Math.random() * 60;
  particle.style.left = `${x}%`;
  particle.style.top = "36%";
  particle.style.fontSize = "18px";

  particleLayer.append(particle); // now it's live in the DOM

  // clean up after the float-up animation (0.7s) finishes
  setTimeout(() => {
    particle.remove();
  }, 700);
}

/* ---------- Click target: earn bytes -------------------------- */

clickTarget.addEventListener("click", () => {
  state.power += state.powerPerClick;

  // classList add/remove for a quick "compiling" squeeze animation
  clickTarget.classList.add("compiling");
  setTimeout(() => clickTarget.classList.remove("compiling"), 120);

  spawnParticle(state.powerPerClick);
  updateUI();
  saveGame();
});

/* ============================================================
   SLIDE 27 : Event Delegation
   One listener on the parent (#upgrades-list) instead of three
   separate listeners — e.target.closest() finds which card was
   actually clicked, including the fact that clicks can land on a
   child (like the <h3> upgrade name) rather than the button itself.
============================================================ */

upgradesList.addEventListener("click", (e) => {
  const card = e.target.closest(".upgrade-card");
  if (!card) return; // click landed on the title/note, not a card

  const kind = card.dataset.upgrade; // "power" | "auto" | "mega"
  buyUpgrade(kind);
});

function buyUpgrade(kind) {
  if (kind === "power") {
    if (state.power < state.powerCost) return;
    state.power -= state.powerCost;
    state.powerPerClick += 1;
    state.powerLevel += 1;
    state.powerCost = Math.floor(state.powerCost * 1.5);
  } else if (kind === "auto") {
    if (state.power < state.autoCost) return;
    state.power -= state.autoCost;
    state.autoPower += 1;
    state.autoLevel += 1;
    state.autoCost = Math.floor(state.autoCost * 1.5);
  } else if (kind === "mega") {
    if (state.power < state.megaCost) return;
    state.power -= state.megaCost;
    state.autoPower += 5;
    state.megaLevel += 1;
    state.megaCost = Math.floor(state.megaCost * 1.5);
  }

  updateUI();
  saveGame();
}

/* ============================================================
   SLIDE 12-17 : Modifying Content — textContent + classList
   updateUI() is the single place that writes every number to
   the page, and toggles the "affordable" highlight on each card.
============================================================ */

function updateUI() {
  powerEl.textContent = Math.floor(state.power);
  powerPerClickEl.textContent = state.powerPerClick;
  autoPowerEl.textContent = state.autoPower;

  document.getElementById("power-level").textContent = state.powerLevel;
  document.getElementById("power-cost").textContent = state.powerCost;
  document.getElementById("auto-level").textContent = state.autoLevel;
  document.getElementById("auto-cost").textContent = state.autoCost;
  document.getElementById("mega-level").textContent = state.megaLevel;
  document.getElementById("mega-cost").textContent = state.megaCost;

  const costs = { power: state.powerCost, auto: state.autoCost, mega: state.megaCost };

  // querySelectorAll + forEach (slide 8): re-check every card each time
  upgradeCards.forEach((card) => {
    const kind = card.dataset.upgrade;
    const canAfford = state.power >= costs[kind];
    card.classList.toggle("affordable", canAfford);
  });
}

/* ---------- Save / load (localStorage) ------------------------ */

function saveGame() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadGame() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    state = { ...state, ...JSON.parse(saved) };
  }

  const savedName = localStorage.getItem("byteClickerName");
  if (savedName) {
    state.playerName = savedName;
    nameOverlay.classList.add("hidden");
    greet();
  }

  const savedTheme = localStorage.getItem("byteClickerTheme");
  applyTheme(savedTheme === "light");
}

/* ---------- Reset ----------------------------------------------- */

resetBtn.addEventListener("click", () => {
  const confirmed = confirm("รีเซ็ตความคืบหน้าทั้งหมด แน่ใจนะ?");
  if (!confirmed) return;

  localStorage.removeItem(STORAGE_KEY);

  const name = state.playerName;
  state = {
    playerName: name,
    power: 0,
    powerPerClick: 1,
    autoPower: 0,
    powerLevel: 0,
    autoLevel: 0,
    megaLevel: 0,
    powerCost: 25,
    autoCost: 75,
    megaCost: 300,
  };

  updateUI();
  saveGame();
});

/* ---------- Idle income loop ------------------------------------ */

setInterval(() => {
  if (state.autoPower > 0) {
    state.power += state.autoPower;
    updateUI();
  }
}, 1000);

setInterval(saveGame, 15000);

/* ---------- Boot -------------------------------------------------- */

loadGame();
updateUI();