// 1. Menu button for phones
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.addEventListener("click", () => navLinks.classList.remove("open"));

// 2. Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// 3. Role text in the hero panel changes every 2.5 seconds
const roles = ["Data Analyst", "ML Enthusiast", "Python Developer", "Problem Solver"];
const roleEl = document.getElementById("role");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let i = 0;
if (!reduceMotion) {
  setInterval(() => {
    i = (i + 1) % roles.length;
    roleEl.textContent = roles[i];
  }, 2500);
}