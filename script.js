// Menú mobile
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle?.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

// Cerrar menú al hacer clic en un link
document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});

// Filtro de sabores
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    menuCards.forEach(card => {
      const region = card.dataset.region;
      const show = filter === "todas" || filter === region;

      card.classList.toggle("hidden", !show);
    });
  });
});

// Calculadora de kilómetros
const amountInput = document.getElementById("amount");
const calcBtn = document.getElementById("calcBtn");
const calcResult = document.getElementById("calcResult");

function getLevel(km) {
  if (km > 5000) return "Leyenda Ruta 40";
  if (km >= 2001) return "Pionero";
  if (km >= 501) return "Aventurero";
  return "Explorador";
}

calcBtn?.addEventListener("click", () => {
  const amount = Number(amountInput.value || 0);
  const km = amount / 100; // $1.000 = 10 km

  if (!amount || amount <= 0) {
    calcResult.textContent = "Ingresá un monto válido para ver tus kilómetros.";
    return;
  }

  const level = getLevel(km);
  calcResult.innerHTML = `
    <strong>${amount.toLocaleString("es-AR", { style: "currency", currency: "ARS" })}</strong>
    equivale a <strong>${km.toFixed(0)} km</strong>.
    <br><span style="color:#7A5230">Nivel estimado:</span> ${level}
  `;
});

// Acordeón
document.querySelectorAll(".accordion-item").forEach(button => {
  button.addEventListener("click", () => {
    const isActive = button.classList.contains("active");

    document.querySelectorAll(".accordion-item").forEach(b => {
      b.classList.remove("active");
      b.setAttribute("aria-expanded", "false");
    });

    if (!isActive) {
      button.classList.add("active");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

// Animación al entrar en pantalla
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

reveals.forEach(el => observer.observe(el));

// Resaltar navegación activa según sección visible
const sections = document.querySelectorAll("section[id]");

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll(".nav a").forEach(a => a.classList.remove("active"));
      const activeLink = document.querySelector(`.nav a[href="#${entry.target.id}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
}, {
  threshold: 0.35
});

sections.forEach(section => navObserver.observe(section));
