/* =========================================================
   Automation Technology / Control Systems and Robotics — program JavaScript (program.js)
   Owner: Trae or Wes for now (HTML-only phase, 2026-12-11). Loads on EVERY Canvas page in this sub-account, in
   browsers and the Canvas app, after the main SALT theme.
   Applies to: its own .salt-pilot- activities.
   Follow docs/salt-look-and-feel.md. Paused: stays empty while designers
   build HTML only (see "Program code (paused)" in CLAUDE.md).
   Never copy salt.js into this file, and never change Canvas's own menus,
   buttons, Gradebook, or Quizzes.
   ========================================================= */
(function () {
    "use strict";

    var KEY = "automation-control-systems-robotics:program";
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
        /* Code goes here. Only act inside matching elements, for example:

        document.querySelectorAll('.salt-pilot-example').forEach(function (el) {
            // set up inside el only
        });
        */
    });
})();
