"use strict";
(function () {
  window.addEventListener("load", init);

  function init() {
    id("daffy").addEventListener("click", hideDaffy);
    id("porky").addEventListener("click", hidePorky);
    id("bugs").addEventListener("click", hideBugs);
  }

  function hideActor(e) {
    // importante
    e.currentTarget.src = "daffy_endormi.jpg";
    e.currentTarget.classList.add("older");
  }

  function hideDaffy() {
    id("daffy").src = "daffy_endormi.jpg";
    id("daffy").classList.add("older");
  }

  function hidePorky() {
    id("porky").classList.add("mystery");
  }

  function hideBugs() {
    id("bugs").classList.add("older");
  }

  function id(id) {
    return document.getElementById(id);
  }
})();
