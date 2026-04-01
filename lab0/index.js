"use strict";
(
    function()
    {
        window.addEventListener("load",init);

        function init()
        {
          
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