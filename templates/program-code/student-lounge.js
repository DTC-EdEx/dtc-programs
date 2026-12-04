/* =========================================================
   [PROGRAM NAME] — Student Lounge code (student-lounge.js)
   Owner: Keith Collinwood. Loads on EVERY Canvas page in this sub-account, in
   browsers and the Canvas app, after the main SALT theme.
   Applies to: Student Lounge pages only: every selector starts with [data-salt-pilot-page="student-lounge"].
   Follow docs/salt-look-and-feel.md. Never copy salt.js into this file, and
   never change Canvas's own menus, buttons, Gradebook, or Quizzes.
   ========================================================= */
(function () {
    "use strict";

    var KEY = "[program-folder]:" + "student-lounge";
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

        document.querySelectorAll('[data-salt-pilot-page="student-lounge"]').forEach(function (el) {
            // set up inside el only
        });
        */
    });
})();
