// Mobile nav toggle
const hamburger = document.getElementById("hamburger");
const mobileNav = document.getElementById("mobileNav");
if (hamburger && mobileNav) {
  hamburger.addEventListener("click", () => {
    mobileNav.classList.toggle("show");
  });
}

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Dashboard: fill scale bar based on score
function setScoreUI(score) {
  const scoreValue = document.getElementById("scoreValue");
  const scoreGrade = document.getElementById("scoreGrade");
  const scaleFill = document.getElementById("scaleFill");

  if (!scoreValue || !scoreGrade || !scaleFill) return;

  scoreValue.textContent = score;

  let grade = "Fair";
  if (score >= 800) grade = "Excellent";
  else if (score >= 740) grade = "Very Good";
  else if (score >= 670) grade = "Good";
  else if (score >= 580) grade = "Fair";
  else grade = "Poor";

  scoreGrade.textContent = grade;

  // map 300-850 => 0-100%
  const pct = Math.max(0, Math.min(100, ((score - 300) / (850 - 300)) * 100));
  scaleFill.style.width = pct + "%";
}

const scoreEl = document.getElementById("scoreValue");
if (scoreEl) {
  const initial = parseInt(scoreEl.textContent || "742", 10);
  setScoreUI(initial);
}

// Simulate score change
const simulateBtn = document.getElementById("simulateBtn");
const lastChange = document.getElementById("lastChange");
if (simulateBtn && lastChange) {
  simulateBtn.addEventListener("click", () => {
    const current = parseInt(document.getElementById("scoreValue").textContent, 10);
    const delta = Math.floor(Math.random() * 21) - 10; // -10 to +10
    const next = Math.max(300, Math.min(850, current + delta));
    lastChange.textContent = (delta >= 0 ? "+" : "") + delta;
    setScoreUI(next);
  });
}

// Night mode toggle (simple)
const toggleDark = document.getElementById("toggleDark");
if (toggleDark) {
  toggleDark.addEventListener("click", () => {
    document.body.classList.toggle("night");
  });
}

// Offers search
const offerSearch = document.getElementById("offerSearch");
if (offerSearch) {
  offerSearch.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase().trim();
    document.querySelectorAll(".offer").forEach(card => {
      const name = (card.getAttribute("data-name") || "").toLowerCase();
      card.style.display = name.includes(q) ? "block" : "none";
    });
  });
}

// Report modal
const modalBackdrop = document.getElementById("modalBackdrop");
const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");

function openModal() {
  if (!modalBackdrop) return;
  modalBackdrop.classList.add("show");
  modalBackdrop.setAttribute("aria-hidden", "false");
}
function closeModal() {
  if (!modalBackdrop) return;
  modalBackdrop.classList.remove("show");
  modalBackdrop.setAttribute("aria-hidden", "true");
}

if (openModalBtn) openModalBtn.addEventListener("click", openModal);
if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
if (modalBackdrop) {
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
}

const disputeForm = document.getElementById("disputeForm");
if (disputeForm) {
  disputeForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Dispute submitted (demo only).");
    closeModal();
  });
}

// Demo download
const downloadBtn = document.getElementById("downloadBtn");
if (downloadBtn) {
  downloadBtn.addEventListener("click", () => {
    alert("Demo: PDF download would happen here (requires backend).");
  });
}
