/* =========================================================
   Automation Technology / Control Systems and Robotics — program JavaScript (program.js)
   Owner: the program's designer. Loads on EVERY Canvas page in this sub-account, in
   browsers and the Canvas app, after the main SALT theme.
   Applies to: its own .salt-pilot- activities.
   Follow docs/salt-look-and-feel.md. Every change needs Jodie's
   accessibility approval before it merges (docs/accessibility-review.md).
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
