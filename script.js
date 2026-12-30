const navButtons = Array.from(document.querySelectorAll("[data-view]"));
const views = Array.from(document.querySelectorAll(".view"));
const pageName = document.getElementById("pageName");
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2600);
}

function openView(name) {
  views.forEach(function (view) {
    view.classList.toggle("active", view.id === "view-" + name);
  });
  document.querySelectorAll(".nav-link").forEach(function (button) {
    button.classList.toggle("active", button.dataset.view === name);
  });
  const activeNav = document.querySelector('.nav-link[data-view="' + name + '"]');
  pageName.textContent = activeNav ? activeNav.textContent.trim() : "Conference details";
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const name = button.dataset.view;
    if (name) openView(name);
  });
});

document.getElementById("menuToggle").addEventListener("click", function () {
  document.getElementById("sidebar").classList.toggle("open");
});

document.querySelectorAll("[data-message]").forEach(function (button) {
  button.addEventListener("click", function () {
    showToast(button.dataset.message);
  });
});

document.querySelectorAll(".topic-chips button").forEach(function (button) {
  button.addEventListener("click", function () {
    document.getElementById("topicSearch").value = button.textContent;
    document.getElementById("topicSearch").focus();
  });
});

function searchNotice() {
  const input = document.getElementById("topicSearch");
  const value = input.value.trim();
  const notice = document.getElementById("searchNotice");
  notice.textContent = value
    ? 'Search for "' + value + '" is ready to connect to your UN document search service.'
    : "Enter a topic or choose one of the suggested research paths.";
}
document.getElementById("searchButton").addEventListener("click", searchNotice);
document.getElementById("topicSearch").addEventListener("keydown", function (event) {
  if (event.key === "Enter") searchNotice();
});

const outlineFields = Array.from(document.querySelectorAll(".paper-section textarea"));
outlineFields.forEach(function (field, index) {
  field.value = localStorage.getItem("delegateDeskOutline" + index) || "";
});
document.getElementById("saveDraft").addEventListener("click", function () {
  outlineFields.forEach(function (field, index) {
    localStorage.setItem("delegateDeskOutline" + index, field.value);
  });
  document.getElementById("saveStatus").textContent = "Outline saved on this device.";
});

document.querySelectorAll(".checklist input").forEach(function (checkbox, index) {
  const key = "delegateDeskChecklist" + index;
  const saved = localStorage.getItem(key);
  if (saved !== null) checkbox.checked = saved === "true";
  checkbox.addEventListener("change", function () {
    localStorage.setItem(key, String(checkbox.checked));
  });
});
