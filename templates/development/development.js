/* =========================================================
   [NAME]'s Development folder — JavaScript
   Loads ONLY in [FIRST]'s Canvas Development sub-account (and its courses),
   in browsers and the Canvas app, after the main SALT theme. Free range.
   Never copy salt.js (or any part of it) into this file.
   See development/[folder]/CLAUDE.md for the few rules.
   ========================================================= */
(function () {
    "use strict";

    var KEY = "development-[folder]";
    window.DTCProgramLoaded = window.DTCProgramLoaded || {};
    if (window.DTCProgramLoaded[KEY]) {
        return; /* already loaded on this page */
    }
    window.DTCProgramLoaded[KEY] = true;

    function whenReady(callback) {
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", callback);
        } else {
            callback();
        }
    }

    whenReady(function () {
        /* Experiments go here. */
    });
})();
