const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "✕" : "☰";
});
document.querySelectorAll(".menu-tab").forEach(tab => tab.addEventListener("click", () => {
  document.querySelectorAll(".menu-tab").forEach(t => t.classList.remove("selected"));
  tab.classList.add("selected");
  const filter = tab.dataset.filter;
  document.querySelectorAll(".dish").forEach(dish => {
    dish.hidden = filter !== "all" && dish.dataset.category !== filter;
  });
}));
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];
const form = document.getElementById("reservationForm");
if (form) form.addEventListener("submit", e => {
  e.preventDefault();
  const data = new FormData(form);
  const output = document.getElementById("formMessage");
  output.textContent = `Enquiry preview ready for ${data.get("name")} — ${data.get("guests")}, ${data.get("date")} at ${data.get("time")}. This is a demo only; please contact the restaurant to confirm.`;
  output.classList.add("visible");
});
