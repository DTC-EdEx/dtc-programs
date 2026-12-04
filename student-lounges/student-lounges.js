/* =========================================================
   Student Lounges — JavaScript (Keith Collinwood)
   Loads ONLY in the "Student Lounges" Canvas sub-account (every page there,
   including Gradebook and Quizzes), in browsers and the Canvas app, after SALT.

   1. Act only on Student Lounge pages (.salt-home) or your own
      .salt-pilot-lounge- elements. Leave every other page alone.
   2. Start new classes, data- attributes and storage keys with salt-pilot-lounge-.
   3. Never copy salt.js (or any part of it) into this file.
   See student-lounges/CLAUDE.md and docs/salt-look-and-feel.md.
   ========================================================= */
(function () {
    "use strict";

    var KEY = "student-lounges";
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
        /* Student Lounge code goes here. Pattern:

        document.querySelectorAll(".salt-pilot-lounge-example").forEach(function (el) {
            // set up inside el only
        });
        */
    });
})();
