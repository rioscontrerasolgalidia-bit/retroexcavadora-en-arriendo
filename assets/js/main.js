/* Arriendo de retroexcavadora — interacción del sitio */
(() => {
  "use strict";
  document.documentElement.classList.add("js");

  const cfg = window.SITE_CONFIG || {};
  const waDigits = String(cfg.whatsapp || "").replace(/\D/g, "");
  const waReady = waDigits.length >= 8 && waDigits.length <= 15;

  /* ---------- Datos editables ---------- */
  const formatPhone = (d) =>
    d.startsWith("569") && d.length === 11
      ? `+56 9 ${d.slice(3, 7)} ${d.slice(7)}`
      : "+" + d;

  const values = {
    businessName: cfg.businessName || "[NOMBRE DE LA EMPRESA]",
    hourlyPrice: cfg.hourlyPrice || "$35.000",
    whatsappDisplay: waReady ? formatPhone(waDigits) : "[NÚMERO DE WHATSAPP]",
  };
  document.querySelectorAll("[data-config]").forEach((el) => {
    const v = values[el.dataset.config];
    if (v) el.textContent = v;
  });

  if (cfg.email) {
    const row = document.querySelector(".js-email-row");
    const a = document.querySelector(".js-email");
    if (row && a) { a.href = "mailto:" + cfg.email; a.textContent = cfg.email; row.hidden = false; }
  }

  /* ---------- Enlaces de WhatsApp ---------- */
  const waUrl = (text) =>
    (waReady ? `https://wa.me/${waDigits}` : "https://wa.me/") + "?text=" + encodeURIComponent(text);

  document.querySelectorAll(".js-wa").forEach((a) => {
    a.href = waUrl(a.dataset.msg || "Hola, quiero cotizar el arriendo de retroexcavadora con operador.");
  });
  if (!waReady) console.warn("[sitio] Falta configurar el número de WhatsApp en assets/js/config.js");

  /* ---------- Header y menú ---------- */
  const header = document.getElementById("header");
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 30);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.matchMedia("(min-width: 1181px)").addEventListener("change", (m) => m.matches && setMenu(false));

  /* ---------- Sección activa en el menú ---------- */
  const links = [...document.querySelectorAll(".nav__list a")];
  const targets = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  targets.forEach((t) => spy.observe(t));

  /* ---------- Aparición al hacer scroll ---------- */
  const reveals = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  // pequeño escalonado entre hermanos
  reveals.forEach((el) => {
    const sibs = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
    const i = sibs.indexOf(el);
    if (i > 0) el.style.setProperty("--d", Math.min(i * 0.08, 0.4) + "s");
    io.observe(el);
  });

  /* ---------- Parallax suave del hero ---------- */
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const par = document.querySelector("[data-parallax]");
  if (par && !reduce) {
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        par.style.translate = `0 ${y * 0.18}px`;
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Formulario → WhatsApp ---------- */
  const comunas = ["Algarrobo","Cabildo","Calle Larga","Cartagena","Casablanca","Catemu","Concón","El Quisco","El Tabo","Hijuelas","Isla de Pascua","Juan Fernández","La Calera","La Cruz","La Ligua","Limache","Llaillay","Los Andes","Nogales","Olmué","Panquehue","Papudo","Petorca","Puchuncaví","Putaendo","Quillota","Quilpué","Quintero","Rinconada","San Antonio","San Esteban","San Felipe","Santa María","Santo Domingo","Valparaíso","Villa Alemana","Viña del Mar","Zapallar"];
  const dl = document.getElementById("comunas");
  if (dl) dl.innerHTML = comunas.map((c) => `<option value="${c}">`).join("");

  const date = document.getElementById("f-date");
  if (date) {
    const t = new Date(); t.setMinutes(t.getMinutes() - t.getTimezoneOffset());
    date.min = t.toISOString().slice(0, 10);
  }

  const form = document.getElementById("quote-form");
  const note = form && form.querySelector(".form__note");

  const validate = (el) => {
    const field = el.closest(".field");
    let ok = el.checkValidity() && String(el.value).trim() !== "";
    if (!el.required && el.value === "") ok = true;
    if (field) field.classList.toggle("is-invalid", !ok);
    return ok;
  };

  if (form) {
    form.querySelectorAll("[required]").forEach((el) => {
      el.addEventListener("blur", () => validate(el));
      el.addEventListener("input", () => el.closest(".field").classList.contains("is-invalid") && validate(el));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const required = [...form.querySelectorAll("[required]")];
      const bad = required.filter((el) => !validate(el));
      if (bad.length) {
        bad[0].focus();
        note.textContent = "Revisa los campos marcados.";
        note.classList.add("is-warn");
        return;
      }
      const d = new FormData(form);
      const fecha = d.get("fecha")
        ? new Date(d.get("fecha") + "T12:00:00").toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" })
        : "Por definir";
      const lines = [
        "Hola, quiero cotizar el arriendo de retroexcavadora con operador.",
        "",
        `*Nombre:* ${d.get("nombre").trim()}`,
        `*Teléfono:* ${d.get("telefono").trim()}`,
        `*Comuna:* ${d.get("comuna").trim()}`,
        `*Servicio:* ${d.get("servicio")}`,
        `*Modalidad:* ${d.get("modalidad")}`,
        `*Fecha estimada:* ${fecha}`,
      ];
      const desc = String(d.get("descripcion") || "").trim();
      if (desc) lines.push(`*Proyecto:* ${desc}`);

      window.open(waUrl(lines.join("\n")), "_blank", "noopener");
      note.classList.toggle("is-warn", !waReady);
      note.textContent = waReady
        ? "Abrimos WhatsApp con tu consulta. Solo presiona enviar."
        : "Abrimos WhatsApp con tu consulta. (El número del negocio aún no está configurado: elige el contacto en WhatsApp.)";
    });
  }

  /* ---------- Año ---------- */
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
