"use strict";
(
    function()
    {
        window.addEventListener("load",init);

        function init()
        {
            id("sm").addEventListener("click",todo);
        }

        function todo() {
    let task = id("task");
    let ol = qs("ol");
    let li = gen("li"); // <li></li>
    li.innerHTML = task.value; // contenu du li
    ol.appendChild(li);
    task.value = "";
  }
  
        function id(id)
        {
            return document.getElementById(id);
        }

        function qs(selector)
        {
            return document.querySelector(selector);
        }

         function qsa(selector)
        {
            return document.querySelectorAll(selector);
        }
        function gen(tagName)
        {
            return document.createElement(tagName);
        }
    })();