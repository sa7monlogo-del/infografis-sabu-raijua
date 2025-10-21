// ==== Visitor Chart Data ====
const visitors = [30, 40, 50, 65, 80, 100, 120, 95, 75, 55, 45, 35];
const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const chart = document.getElementById("chart");

// Generate chart bars
visitors.forEach((v, i) => {
  const barContainer = document.createElement("div");
  barContainer.style.display = "flex";
  barContainer.style.flexDirection = "column";
  barContainer.style.alignItems = "center";
  barContainer.style.flex = "1";

  const bar = document.createElement("div");
  bar.className = "bar";
  bar.style.height = v + "%";

  const tooltip = document.createElement("div");
  tooltip.className = "tooltip";
  tooltip.innerText = `${months[i]}: ${v} visitors`;
  bar.appendChild(tooltip);

  const label = document.createElement("div");
  label.className = "bar-label";
  label.innerText = months[i];

  barContainer.appendChild(bar);
  barContainer.appendChild(label);
  chart.appendChild(barContainer);
});

// ==== Dark Mode Toggle ====
function toggleMode() {
  document.body.classList.toggle("dark");
  const btn = document.querySelector(".toggle-btn");
  btn.textContent = document.body.classList.contains("dark") ? "☀️ Light" : "🌙 Dark";
}

// ==== Smooth Scroll Navigation ====
document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

