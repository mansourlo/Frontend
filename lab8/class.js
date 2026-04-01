"use strict";
(
    function()
    {
        window.addEventListener("load",init);

  function init() {
    id("add").addEventListener("click", addClass);
    id("add-another").addEventListener("click", addAnotherClass);
    id("remove").addEventListener("click",removeClass);
    id("toggle").addEventListener("click",toggleClass);
    id("contain").addEventListener("click",containClass);
  }

  function addClass() {
    id("text").classList.add("mystery"); // <p id="text" class="mystery">
  }

  function addAnotherClass() {
    id("text").classList.add("surprise"); // <p id="text" class="surprise">
  }

    function removeClass()
    {
        id("text").classList.remove("mystery");
    }
    function toggleClass()
    {
        id("text").classList.toggle("mystery");
    }

    function containClass()
    {
     let result = id("text").classList.contains("mystery");
      if (result) {
        id("answer").textContent = "yEp!"; //.innerHTML
      } else {
        id("answer").textContent = "nOpE :(";
      } 
        
    }
        function id(id)
        {
            return document.getElementById(id);
        }
    })();