/* [PROGRAM NAME]: upload in the sub-account theme as BOTH the JavaScript file and the Mobile app JavaScript file. Do not edit. */
(function () {
    ["program", "home-page", "student-lounge"].forEach(function (name) {
        var s = document.createElement("script");
        s.src = "https://dtc-edex.github.io/dtc-programs/programs/[program-folder]/" + name + ".js";
        document.head.appendChild(s);
    });
})();
