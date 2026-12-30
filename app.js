(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const pageNames = {
    dashboard: "DASHBOARD", guides: "GAME GUIDES", tools: "DEVELOPER TOOLS",
    checklist: "PROJECT CHECKLIST", settings: "SETTINGS", about: "ABOUT"
  };
  const storageKey = "curry-ac-vr-v1";
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch (_) { saved = {}; }

  function toast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove("show"), 2300);
  }

  function showPage(name) {
    if (!pageNames[name]) return;
    $$(".page").forEach(page => page.classList.toggle("active", page.id === `page-${name}`));
    $$(".nav-item").forEach(button => {
      const active = button.dataset.page === name;
      button.classList.toggle("active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    $("#crumb").textContent = pageNames[name];
    $("#sidebar").classList.remove("open");
    $("#menuToggle").setAttribute("aria-expanded", "false");
    window.location.hash = name;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  $$(".nav-item").forEach(button => button.addEventListener("click", () => showPage(button.dataset.page)));
  $$("[data-go]").forEach(button => button.addEventListener("click", () => showPage(button.dataset.go)));
  $("#quickSettings").addEventListener("click", () => showPage("settings"));
  $("#menuToggle").addEventListener("click", () => {
    const open = $("#sidebar").classList.toggle("open");
    $("#menuToggle").setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", event => {
    if (window.innerWidth <= 760 && $("#sidebar").classList.contains("open") &&
        !$("#sidebar").contains(event.target) && !$("#menuToggle").contains(event.target)) {
      $("#sidebar").classList.remove("open");
      $("#menuToggle").setAttribute("aria-expanded", "false");
    }
  });

  const taskInputs = $$("[data-task]");
  function updateTasks() {
    const completed = taskInputs.filter(input => input.checked).length;
    const percent = Math.round(completed / taskInputs.length * 100);
    $("#taskCount").textContent = `${String(completed).padStart(2, "0")} / 04`;
    $("#progressLabel").textContent = `${percent}% COMPLETE`;
    $("#progressFill").style.width = `${percent}%`;
    saved.tasks = Object.fromEntries(taskInputs.map(input => [input.dataset.task, input.checked]));
    persist();
  }
  taskInputs.forEach(input => {
    input.checked = Boolean(saved.tasks && saved.tasks[input.dataset.task]);
    input.addEventListener("change", updateTasks);
  });
  updateTasks();

  function persist() {
    try { localStorage.setItem(storageKey, JSON.stringify(saved)); }
    catch (_) { toast("Browser storage is unavailable."); }
  }

  $("#resetChecklist").addEventListener("click", () => {
    taskInputs.forEach(input => { input.checked = false; });
    updateTasks();
    toast("Checklist reset.");
  });

  $("#displayName").value = saved.displayName || "";
  $("#reduceMotion").checked = Boolean(saved.reduceMotion);
  $("#glowLevel").value = saved.glowLevel || "normal";
  function applyPreferences() {
    document.body.classList.toggle("reduce-motion", Boolean(saved.reduceMotion));
    document.body.classList.remove("glow-soft", "glow-strong");
    if (saved.glowLevel === "soft") document.body.classList.add("glow-soft");
    if (saved.glowLevel === "strong") document.body.classList.add("glow-strong");
  }
  applyPreferences();
  $("#saveSettings").addEventListener("click", () => {
    saved.displayName = $("#displayName").value.trim().slice(0, 24);
    saved.reduceMotion = $("#reduceMotion").checked;
    saved.glowLevel = $("#glowLevel").value;
    persist();
    applyPreferences();
    $("#saveStatus").textContent = "Saved on this device.";
    toast("Settings saved.");
    setTimeout(() => { $("#saveStatus").textContent = ""; }, 3000);
  });

  $("#year").textContent = new Date().getFullYear();
  const initialPage = window.location.hash.replace("#", "");
  if (pageNames[initialPage]) showPage(initialPage);
})();