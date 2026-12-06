/* Language switching: reads/writes localStorage but works without it. */
(function () {
  var STORAGE_KEY = "site-lang";
  var SUPPORTED = ["kk", "ru", "en"];

  function getSavedLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.indexOf(saved) !== -1 ? saved : null;
    } catch (e) {
      return null;
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* localStorage unavailable: language still applies for this visit */
    }
  }

  function get(lang, path) {
    var value = lang;
    for (var i = 0; i < path.length; i++) {
      if (value == null) return null;
      value = value[path[i]];
    }
    return typeof value === "string" ? value : null;
  }

  function applyArray(node, items) {
    node.textContent = "";
    for (var i = 0; i < items.length; i++) {
      var li = document.createElement("li");
      li.textContent = items[i];
      node.appendChild(li);
    }
  }

  function applyTexts(lang) {
    var dict = window.SITE_TRANSLATIONS[lang];
    if (!dict) return;

    document.documentElement.setAttribute("lang", lang);

    var nav = document.querySelector(".site-nav");
    if (nav) nav.setAttribute("aria-label", dict.nav.ariaLabel || "Site");

    var langSwitch = document.querySelector(".lang-switch");
    if (langSwitch) langSwitch.setAttribute("aria-label", dict.nav.languageLabel || "Language");

    var menuButton = document.querySelector("[data-testid='menu']");
    if (menuButton) menuButton.setAttribute("aria-label", dict.menuButton || "Menu");

    var title = document.querySelector("title");
    if (title) title.textContent = dict.pageTitle;

    var description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", dict.metaDescription);

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var path = nodes[i].getAttribute("data-i18n").split(".");
      var value = get(dict, path);
      if (value !== null) nodes[i].textContent = value;
    }

    var listNodes = document.querySelectorAll("[data-i18n-array]");
    for (var a = 0; a < listNodes.length; a++) {
      var aPath = listNodes[a].getAttribute("data-i18n-array").split(".");
      var items = dict;
      for (var p = 0; p < aPath.length && items != null; p++) items = items[aPath[p]];
      if (Array.isArray(items)) applyArray(listNodes[a], items);
    }

    var contentNodes = document.querySelectorAll("[data-i18n-content]");
    for (var j = 0; j < contentNodes.length; j++) {
      var cPath = contentNodes[j].getAttribute("data-i18n-content").split(".");
      var cText = get(dict, cPath);
      if (cText !== null) contentNodes[j].setAttribute("content", cText);
    }

    var buttons = document.querySelectorAll(".lang-switch button");
    for (var k = 0; k < buttons.length; k++) {
      var isActive = buttons[k].getAttribute("data-testid") === "lang-" + lang;
      buttons[k].classList.toggle("active", isActive);
      buttons[k].setAttribute("aria-pressed", isActive ? "true" : "false");
    }
  }

  function setLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) return;
    saveLang(lang);
    applyTexts(lang);
  }

  function initMenu() {
    var button = document.querySelector("[data-testid='menu']");
    var nav = document.getElementById("site-nav");
    if (!button || !nav) return;

    function closeMenu() {
      nav.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    }

    button.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    nav.querySelectorAll(".lang-switch button").forEach(function (langButton) {
      langButton.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  function init() {
    var initial = getSavedLang() || "kk";
    applyTexts(initial);
    initMenu();

    var buttons = document.querySelectorAll(".lang-switch button");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var testId = this.getAttribute("data-testid") || "";
        setLang(testId.replace("lang-", ""));
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
