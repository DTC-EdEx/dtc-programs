/* =========================================================
   Heather Andicochea's sandbox — JavaScript
   Loads ONLY in Heather's Canvas sandbox sub-account (and its courses),
   in browsers and the Canvas app, after the main SALT theme.
   Practice freely. See sandboxes/heather/CLAUDE.md for the rules.

   1. Start class names, data- attributes and storage keys with salt-pilot-.
   2. Act only on pages that contain your activity's class.
   3. Never copy salt.js (or any part of it) into this file.
   ========================================================= */
(function () {
    "use strict";

    var SANDBOX = "sandbox-heather";
    window.DTCProgramLoaded = window.DTCProgramLoaded || {};
    if (window.DTCProgramLoaded[SANDBOX]) {
        return; /* already loaded on this page */
    }
    window.DTCProgramLoaded[SANDBOX] = true;

    function whenReady(callback) {
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", callback);
        } else {
            callback();
        }
    }

    whenReady(function () {
        /* Experiments go here. Pattern:

        document.querySelectorAll(".salt-pilot-example").forEach(function (el) {
            // set up the activity inside el only
        });
        */
    });
})();
