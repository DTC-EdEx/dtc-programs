/* Drafting and Design (Canvas sub-account: Architecture): program JavaScript.
   Two activities moved from the Canvas sub-account theme on 2026-12-23 with no code changes.
   GitHub is now the source: change it here, not in the Canvas Theme Editor.
   Only Trae or Wes merge changes (HTML-only phase). */
////////////////////////////////////////////////////
// ARCHITECTURE ELECTRICAL SYSTEMS GLOSSARY      //
// Davis Tech Canvas Interactive Gallery        //
////////////////////////////////////////////////////

(function () {
    "use strict";

    // Use the class Canvas preserves.
    const SELECTOR = ".dt-visual-glossary";

    const BLUE = "#0072B2";
    const DARK_BLUE = "#005A90";

    ////////////////////////////////////////////////////
    // ADD GALLERY STYLES                             //
    ////////////////////////////////////////////////////

    function installStyles() {

        if (document.getElementById(
            "dt-architecture-glossary-styles"
        )) {
            return;
        }

        const style = document.createElement("style");

        style.id = "dt-architecture-glossary-styles";

        style.textContent = `

            /* MAIN GALLERY */

            ${SELECTOR} {
                background: #ffffff !important;
                color: #262626 !important;
                border: 1px solid #d0d9dc !important;
                border-radius: 14px !important;
                overflow: hidden !important;
                font-size: 16px !important;
                line-height: 1.6 !important;
            }

            /* BLUE HEADER */

            ${SELECTOR} .dt-glossary-header {
                background: ${BLUE} !important;
                padding: 25px 24px !important;
            }

            ${SELECTOR} .dt-glossary-header h2 {
                color: #ffffff !important;
                font-size: 26px !important;
                font-weight: 700 !important;
                line-height: 1.3 !important;
                margin: 0 0 8px !important;
                padding: 0 !important;
                border: none !important;
            }

            ${SELECTOR} .dt-glossary-header p {
                color: #ffffff !important;
                font-size: 16px !important;
                margin: 0 !important;
            }

            /* CONTENT */

            ${SELECTOR} .dt-glossary-content {
                padding: 24px !important;
            }

            /* LIGHT BLUE TAB AREA */

            ${SELECTOR} .dt-glossary-navigation {
                display: flex !important;
                flex-wrap: wrap !important;
                justify-content: center !important;
                align-items: center !important;
                gap: 10px !important;
                background: #EAF5FA !important;
                border: none !important;
                border-radius: 10px !important;
                padding: 20px !important;
                margin: 0 0 20px !important;
            }

            /* TAB BUTTONS */

            ${SELECTOR} .dt-glossary-navigation button {
                appearance: none !important;
                display: inline-flex !important;
                justify-content: center !important;
                align-items: center !important;
                background: #ffffff !important;
                color: ${DARK_BLUE} !important;
                border: 2px solid #91C5DF !important;
                border-radius: 9px !important;
                padding: 12px 16px !important;
                min-height: 48px !important;
                font-family: inherit !important;
                font-size: 15px !important;
                font-weight: 700 !important;
                line-height: 1.3 !important;
                text-decoration: none !important;
                box-shadow: none !important;
                cursor: pointer !important;
            }

            ${SELECTOR}
            .dt-glossary-navigation button:hover:not([aria-current="true"]) {
                background: #DCEEF8 !important;
            }

            ${SELECTOR}
            .dt-glossary-navigation button[aria-current="true"] {
                background: ${BLUE} !important;
                color: #ffffff !important;
                border-color: ${BLUE} !important;
            }

            /* WHITE INFORMATION CARD */

            ${SELECTOR} .dt-glossary-panel {
                background: #ffffff !important;
                border: 1px solid #d0d9dc !important;
                border-radius: 10px !important;
                padding: 24px !important;
                margin: 0 0 20px !important;
            }

            /* HIDE INACTIVE PANELS */

            ${SELECTOR} .dt-glossary-panel[hidden] {
                display: none !important;
            }

            ${SELECTOR} .dt-glossary-panel h3 {
                color: ${DARK_BLUE} !important;
                font-size: 23px !important;
                font-weight: 700 !important;
                margin: 0 0 18px !important;
                padding: 0 !important;
                border: none !important;
            }

            ${SELECTOR} .dt-glossary-panel h4 {
                color: ${DARK_BLUE} !important;
                font-size: 19px !important;
                font-weight: 400 !important;
                margin: 0 0 12px !important;
            }

            ${SELECTOR} .dt-glossary-panel p {
                font-size: 16px !important;
                line-height: 1.6 !important;
            }

            /* REFERENCE IMAGE AND DEFINITION */

            ${SELECTOR} .dt-glossary-layout {
                display: flex !important;
                flex-wrap: wrap !important;
                align-items: flex-start !important;
                gap: 24px !important;
            }

            ${SELECTOR} .dt-glossary-image {
                flex: 1 1 240px !important;
                min-width: 0 !important;
            }

            ${SELECTOR} .dt-glossary-definition {
                flex: 2 1 300px !important;
                min-width: 0 !important;
            }

            /* IMAGES */

            ${SELECTOR} img {
                display: block !important;
                max-width: 100% !important;
                height: auto !important;
                border-radius: 8px !important;
            }

            ${SELECTOR} .dt-glossary-image img {
                width: 100% !important;
                max-width: 340px !important;
                object-fit: contain !important;
            }

            /* FIELD EXAMPLES */

            ${SELECTOR} .dt-glossary-example {
                background: #F5FAFD !important;
                border-left: 4px solid ${BLUE} !important;
                border-radius: 6px !important;
                padding: 18px !important;
                margin-top: 24px !important;
            }

            /* "Field Example" headings stay bold */

            ${SELECTOR} .dt-glossary-example h4 {
                font-weight: 700 !important;
                margin-top: 0 !important;
            }

            ${SELECTOR} figure {
                margin: 0 !important;
            }

            ${SELECTOR} .dt-glossary-example img {
                width: 100% !important;
                max-width: 680px !important;
                height: auto !important;
            }

            ${SELECTOR} figcaption {
                color: #404040 !important;
                font-size: 14px !important;
                line-height: 1.5 !important;
                margin-top: 8px !important;
            }

            /* MULTIPLE FIELD IMAGES */

            ${SELECTOR} .dt-glossary-image-grid {
                display: grid !important;
                grid-template-columns:
                    repeat(
                        auto-fit,
                        minmax(min(100%, 240px), 1fr)
                    ) !important;
                gap: 20px !important;
            }

            ${SELECTOR} .dt-glossary-image-grid img {
                width: 100% !important;
            }

            /* LINKS */

            ${SELECTOR} a {
                color: ${DARK_BLUE} !important;
                text-decoration: underline !important;
                text-underline-offset: 3px !important;
            }

            /* PREVIOUS AND NEXT */

            ${SELECTOR} .dt-glossary-controls {
                display: flex !important;
                justify-content: space-between !important;
                align-items: center !important;
                flex-wrap: wrap !important;
                gap: 12px !important;
                margin-top: 18px !important;
            }

            ${SELECTOR} .dt-glossary-controls button {
                appearance: none !important;
                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;
                background: ${BLUE} !important;
                color: #ffffff !important;
                border: 1px solid ${BLUE} !important;
                border-radius: 7px !important;
                padding: 10px 15px !important;
                font-family: inherit !important;
                font-size: 14px !important;
                font-weight: 700 !important;
                line-height: 1.3 !important;
                text-decoration: none !important;
                box-shadow: none !important;
                cursor: pointer !important;
            }

            ${SELECTOR} .dt-glossary-controls button:disabled {
                opacity: 0.45 !important;
                cursor: not-allowed !important;
            }

            ${SELECTOR} .dt-glossary-controls button:hover:not(:disabled) {
                background: ${DARK_BLUE} !important;
            }

            ${SELECTOR} [data-glossary-progress] {
                color: #262626 !important;
                font-size: 15px !important;
                font-weight: 600 !important;
            }

            /* PROGRESS BAR */

            ${SELECTOR} .dt-glossary-progress {
                margin-top: 14px !important;
            }

            ${SELECTOR} .dt-glossary-progress-track {
                width: 100% !important;
                height: 8px !important;
                background: #E4E9EB !important;
                border-radius: 20px !important;
                overflow: hidden !important;
            }

            ${SELECTOR} .dt-glossary-progress-bar {
                height: 100% !important;
                background: ${BLUE} !important;
                border-radius: 20px !important;
                transition: width 0.2s ease !important;
            }

            ${SELECTOR} .dt-glossary-explored {
                font-size: 14px !important;
                color: #404040 !important;
                margin: 8px 0 0 !important;
            }

            /* KEYBOARD FOCUS */

            ${SELECTOR} button:focus-visible,
            ${SELECTOR} a:focus-visible {
                outline: 3px solid #F2A900 !important;
                outline-offset: 3px !important;
            }

            /* STATUS ANNOUNCEMENT */

            ${SELECTOR} .dt-glossary-status:empty {
                display: none !important;
            }

            /* MOBILE */

            @media (max-width: 600px) {

                ${SELECTOR} .dt-glossary-content {
                    padding: 15px !important;
                }

                ${SELECTOR} .dt-glossary-header {
                    padding: 20px 15px !important;
                }

                ${SELECTOR} .dt-glossary-header h2 {
                    font-size: 23px !important;
                }

                ${SELECTOR} .dt-glossary-panel {
                    padding: 16px !important;
                }

                ${SELECTOR} .dt-glossary-navigation button {
                    flex: 1 1 140px !important;
                }

                ${SELECTOR} .dt-glossary-controls {
                    justify-content: space-between !important;
                }
            }

            @media (prefers-reduced-motion: reduce) {

                ${SELECTOR} *,
                ${SELECTOR} *::before,
                ${SELECTOR} *::after {
                    transition: none !important;
                    animation: none !important;
                }
            }
        `;

        document.head.appendChild(style);
    }


    ////////////////////////////////////////////////////
    // CREATE BUTTON                                 //
    ////////////////////////////////////////////////////

    function createButton(label) {

        const button = document.createElement("button");

        button.type = "button";
        button.textContent = label;

        return button;
    }


    ////////////////////////////////////////////////////
    // INITIALIZE GALLERY                            //
    ////////////////////////////////////////////////////

    function initializeGallery(root) {

        if (
            root.getAttribute("data-glossary-initialized") === "true"
        ) {
            return;
        }

        const navigation = root.querySelector(
            ".dt-glossary-navigation"
        );

        const panels = Array.from(
            root.querySelectorAll(".dt-glossary-panel")
        );

        const controls = root.querySelector(
            ".dt-glossary-controls"
        );

        const progressBar = root.querySelector(
            ".dt-glossary-progress-bar"
        );

        const exploredCount = root.querySelector(
            ".dt-glossary-explored"
        );

        const progressTrack = root.querySelector(
            ".dt-glossary-progress-track"
        );

        let status = root.querySelector(
            ".dt-glossary-status"
        );

        if (
            !navigation ||
            panels.length === 0 ||
            !controls
        ) {

            console.warn(
                "[Davis Tech] Architecture glossary HTML is incomplete.",
                {
                    navigationFound: !!navigation,
                    panelsFound: panels.length,
                    controlsFound: !!controls
                }
            );

            return;
        }


        ////////////////////////////////////////////////////
        // CREATE TABS                                   //
        ////////////////////////////////////////////////////

        const tabs = [];

        const galleryNumber = Array.from(
            document.querySelectorAll(SELECTOR)
        ).indexOf(root);

        const prefix =
            "dt-architecture-glossary-" + galleryNumber;

        navigation.replaceChildren();

        panels.forEach((panel, index) => {

            const heading = panel.querySelector("h3");

            const label = heading
                ? heading.textContent.trim()
                : "Glossary Term " + (index + 1);

            if (!panel.id) {
                panel.id =
                    prefix + "-panel-" + (index + 1);
            }

            const button = createButton(label);

            button.setAttribute(
                "aria-controls",
                panel.id
            );

            button.setAttribute(
                "aria-current",
                "false"
            );

            navigation.appendChild(button);

            tabs.push(button);
        });


        ////////////////////////////////////////////////////
        // CREATE PREVIOUS / NEXT                       //
        ////////////////////////////////////////////////////

        const previous = createButton("Previous");

        const next = createButton("Next");

        const counter = document.createElement("span");

        counter.setAttribute(
            "data-glossary-progress",
            ""
        );

        controls.replaceChildren(
            previous,
            counter,
            next
        );


        ////////////////////////////////////////////////////
        // SCREEN READER STATUS                         //
        ////////////////////////////////////////////////////

        if (!status) {

            status = document.createElement("p");

            status.className = "dt-glossary-status";

            root.appendChild(status);
        }

        status.setAttribute("role", "status");

        status.setAttribute("aria-live", "polite");

        status.setAttribute("aria-atomic", "true");


        ////////////////////////////////////////////////////
        // PROGRESS BAR ACCESSIBILITY                   //
        ////////////////////////////////////////////////////

        if (progressTrack) {

            progressTrack.setAttribute(
                "role",
                "progressbar"
            );

            progressTrack.setAttribute(
                "aria-label",
                "Glossary terms explored"
            );

            progressTrack.setAttribute(
                "aria-valuemin",
                "0"
            );

            progressTrack.setAttribute(
                "aria-valuemax",
                String(panels.length)
            );
        }

        if (progressBar) {

            progressBar.setAttribute(
                "aria-hidden",
                "true"
            );
        }


        ////////////////////////////////////////////////////
        // GALLERY STATE                                //
        ////////////////////////////////////////////////////

        let current = 0;

        const visited = new Set([0]);


        ////////////////////////////////////////////////////
        // UPDATE PROGRESS                              //
        ////////////////////////////////////////////////////

        function updateProgress() {

            const total = panels.length;

            const explored = visited.size;

            const percentage = explored / total * 100;

            if (progressBar) {

                progressBar.style.setProperty(
                    "width",
                    percentage + "%",
                    "important"
                );
            }

            if (exploredCount) {

                exploredCount.textContent =
                    explored + " of " +
                    total + " terms explored" +
                    (explored === total
                        ? " \u2014 Complete!"
                        : "");
            }

            if (progressTrack) {

                progressTrack.setAttribute(
                    "aria-valuenow",
                    String(explored)
                );

                progressTrack.setAttribute(
                    "aria-valuetext",
                    explored + " of " +
                    total + " terms explored"
                );
            }
        }


        ////////////////////////////////////////////////////
        // DISPLAY SELECTED TERM                        //
        ////////////////////////////////////////////////////

        function showTerm(index, announce = true) {

            if (
                index < 0 ||
                index >= panels.length
            ) {
                return;
            }

            current = index;

            visited.add(index);

            panels.forEach((panel, i) => {

                panel.hidden = i !== current;
            });

            tabs.forEach((tab, i) => {

                tab.setAttribute(
                    "aria-current",
                    String(i === current)
                );
            });

            previous.disabled = current === 0;

            next.disabled =
                current === panels.length - 1;

            counter.textContent =
                (current + 1) +
                " of " +
                panels.length;

            updateProgress();

            if (announce) {

                const heading =
                    panels[current].querySelector("h3");

                const name = heading
                    ? heading.textContent.trim()
                    : "Glossary term";

                status.textContent =
                    name +
                    ", " +
                    (current + 1) +
                    " of " +
                    panels.length;
            }
        }


        ////////////////////////////////////////////////////
        // TAB EVENTS                                   //
        ////////////////////////////////////////////////////

        tabs.forEach((tab, index) => {

            tab.addEventListener("click", () => {

                showTerm(index, true);
            });
        });


        ////////////////////////////////////////////////////
        // PREVIOUS / NEXT EVENTS                      //
        ////////////////////////////////////////////////////

        previous.addEventListener("click", () => {

            showTerm(current - 1, true);
        });

        next.addEventListener("click", () => {

            showTerm(current + 1, true);
        });


        ////////////////////////////////////////////////////
        // INITIAL DISPLAY                             //
        ////////////////////////////////////////////////////

        root.setAttribute(
            "data-glossary-initialized",
            "true"
        );

        showTerm(0, false);

        console.info(
            "[Davis Tech] Architecture glossary initialized:",
            panels.length + " terms"
        );
    }


    ////////////////////////////////////////////////////
    // FIND GALLERIES ON PAGE                         //
    ////////////////////////////////////////////////////

    function initializeAll() {

        const galleries = document.querySelectorAll(
            SELECTOR
        );

        if (!galleries.length) {
            return;
        }

        installStyles();

        galleries.forEach(initializeGallery);
    }


    ////////////////////////////////////////////////////
    // PAGE LOAD                                     //
    ////////////////////////////////////////////////////

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeAll
        );

    } else {

        initializeAll();
    }


    ////////////////////////////////////////////////////
    // CANVAS NAVIGATION SUPPORT                      //
    ////////////////////////////////////////////////////

    document.addEventListener(
        "turbo:load",
        initializeAll
    );

    // Retry briefly in case Canvas/DesignPLUS renders
    // the page content after the initial document load.

    let attempts = 0;

    const retry = setInterval(() => {

        initializeAll();

        attempts++;

        if (attempts >= 12) {
            clearInterval(retry);
        }

    }, 500);

})();


////////////////////////////////////////////////////
// END ARCHITECTURE VISUAL GLOSSARY               //
////////////////////////////////////////////////////

////////////////////////////////////////////////////
// DAVIS TECH INTERACTIVE THREAD CALLOUTS        //
// Unified Thread Standard + Metric Thread       //
// Architecture / Drafting Blue: #0072B2         //
////////////////////////////////////////////////////

(function () {
    "use strict";

    const SELECTOR =
        ".dt-uts-callout, .dt-metric-callout";

    const BLUE = "#0072B2";
    const DARK_BLUE = "#005A90";

    ////////////////////////////////////////////////////
    // INSTALL STYLES                                 //
    ////////////////////////////////////////////////////

    function installStyles() {

        if (
            document.getElementById(
                "dt-thread-callout-styles"
            )
        ) {
            return;
        }

        const style = document.createElement("style");

        style.id = "dt-thread-callout-styles";

        style.textContent = `

            /* MAIN ACTIVITY */

            ${SELECTOR} {
                background: #ffffff !important;
                color: #262626 !important;
                border: 1px solid #c8dce8 !important;
                border-radius: 16px !important;
                overflow: hidden !important;
                max-width: 850px !important;
                margin: 24px auto !important;
            }

            /* NOTATION NAVIGATION */

            .dt-uts-callout .dt-callout-navigation,
            .dt-metric-callout .dt-callout-navigation {
                display: flex !important;
                flex-wrap: wrap !important;
                justify-content: center !important;
                align-items: center !important;
                gap: 10px !important;
                padding: 24px 12px !important;
                background: #EEF7FC !important;
                border-radius: 12px !important;
            }

            /* NOTATION BUTTONS */

            .dt-uts-callout .dt-callout-navigation button,
            .dt-metric-callout .dt-callout-navigation button {
                appearance: none !important;
                background: #ffffff !important;
                color: ${DARK_BLUE} !important;
                border: 2px solid #91C5DF !important;
                border-radius: 9px !important;
                padding: 13px 20px !important;
                min-height: 50px !important;
                font-family: inherit !important;
                font-size: 20px !important;
                font-weight: 700 !important;
                line-height: 1.3 !important;
                cursor: pointer !important;
                box-shadow: none !important;
                text-decoration: none !important;
            }

            /* SELECTED BUTTON */

            .dt-uts-callout
            .dt-callout-navigation button[aria-pressed="true"],

            .dt-metric-callout
            .dt-callout-navigation button[aria-pressed="true"] {
                background: ${BLUE} !important;
                color: #ffffff !important;
                border-color: ${BLUE} !important;
            }

            /* HOVER */

            .dt-uts-callout
            .dt-callout-navigation button:hover:not([aria-pressed="true"]),

            .dt-metric-callout
            .dt-callout-navigation button:hover:not([aria-pressed="true"]) {
                background: #DCEEF8 !important;
            }

            /* MULTIPLICATION SYMBOL */

            .dt-callout-times {
                color: #445566 !important;
                font-size: 28px !important;
                font-weight: 600 !important;
                padding: 0 3px !important;
            }

            /* HIDE INACTIVE PANELS */

            .dt-uts-callout .dt-callout-panel[hidden],
            .dt-metric-callout .dt-callout-panel[hidden] {
                display: none !important;
            }

            /* EXPLANATION PANEL */

            .dt-uts-callout .dt-callout-panel,
            .dt-metric-callout .dt-callout-panel {
                background: #ffffff !important;
                border: 1px solid #bfd9e8 !important;
                border-radius: 12px !important;
                padding: 22px !important;
                margin: 0 !important;
            }

            /* PANEL HEADING */

            .dt-uts-callout .dt-callout-panel h4,
            .dt-metric-callout .dt-callout-panel h4 {
                color: ${DARK_BLUE} !important;
                font-size: 21px !important;
                font-weight: 700 !important;
                line-height: 1.4 !important;
                margin: 0 0 12px !important;
            }

            /* EXPLANATION TEXT */

            .dt-uts-callout .dt-callout-panel p,
            .dt-metric-callout .dt-callout-panel p {
                font-size: 16px !important;
                line-height: 1.6 !important;
            }

            /* HINT BOX */

            .dt-uts-callout .dt-callout-hint,
            .dt-metric-callout .dt-callout-hint {
                background: #F2F7FA !important;
                border-left: 4px solid ${BLUE} !important;
                padding: 14px !important;
                line-height: 1.6 !important;
                font-size: 16px !important;
                border-radius: 0 6px 6px 0 !important;
            }

            /* PREVIOUS / NEXT AREA */

            .dt-uts-callout .dt-callout-controls,
            .dt-metric-callout .dt-callout-controls {
                display: flex !important;
                justify-content: space-between !important;
                align-items: center !important;
                flex-wrap: wrap !important;
                gap: 12px !important;
                margin-top: 18px !important;
            }

            /* PREVIOUS / NEXT BUTTONS */

            .dt-uts-callout .dt-callout-controls button,
            .dt-metric-callout .dt-callout-controls button {
                appearance: none !important;
                background: ${BLUE} !important;
                color: #ffffff !important;
                border: 1px solid ${BLUE} !important;
                border-radius: 7px !important;
                padding: 11px 16px !important;
                min-height: 44px !important;
                font-family: inherit !important;
                font-size: 15px !important;
                font-weight: 700 !important;
                line-height: 1.3 !important;
                cursor: pointer !important;
                box-shadow: none !important;
                text-decoration: none !important;
            }

            /* DISABLED BUTTON */

            .dt-uts-callout .dt-callout-controls button:disabled,
            .dt-metric-callout .dt-callout-controls button:disabled {
                opacity: 0.45 !important;
                cursor: not-allowed !important;
            }

            /* BUTTON HOVER */

            .dt-uts-callout
            .dt-callout-controls button:hover:not(:disabled),

            .dt-metric-callout
            .dt-callout-controls button:hover:not(:disabled) {
                background: ${DARK_BLUE} !important;
            }

            /* COMPONENT COUNTER */

            .dt-callout-step {
                color: #262626 !important;
                font-size: 15px !important;
                font-weight: 600 !important;
            }

            /* PROGRESS BAR */

            .dt-uts-callout .dt-callout-progress-track,
            .dt-metric-callout .dt-callout-progress-track {
                width: 100% !important;
                height: 8px !important;
                background: #E4E9EB !important;
                border-radius: 20px !important;
                overflow: hidden !important;
            }

            .dt-uts-callout .dt-callout-progress-bar,
            .dt-metric-callout .dt-callout-progress-bar {
                height: 100% !important;
                background: ${BLUE} !important;
                border-radius: 20px !important;
                transition: width 0.2s ease !important;
            }

            /* KEYBOARD ACCESSIBILITY */

            .dt-uts-callout button:focus-visible,
            .dt-metric-callout button:focus-visible {
                outline: 3px solid #F2A900 !important;
                outline-offset: 3px !important;
            }

            /* SCREEN READER STATUS */

            .dt-callout-status {
                position: absolute !important;
                width: 1px !important;
                height: 1px !important;
                padding: 0 !important;
                margin: -1px !important;
                overflow: hidden !important;
                clip: rect(0, 0, 0, 0) !important;
                white-space: nowrap !important;
                border: 0 !important;
            }

            /* MOBILE */

            @media (max-width: 600px) {

                .dt-uts-callout .dt-callout-navigation button,
                .dt-metric-callout .dt-callout-navigation button {
                    padding: 11px 14px !important;
                    font-size: 17px !important;
                }

                .dt-uts-callout .dt-callout-panel,
                .dt-metric-callout .dt-callout-panel {
                    padding: 16px !important;
                }

                .dt-uts-callout .dt-callout-controls button,
                .dt-metric-callout .dt-callout-controls button {
                    padding: 10px 12px !important;
                    font-size: 14px !important;
                }
            }

            /* REDUCED MOTION */

            @media (prefers-reduced-motion: reduce) {

                .dt-uts-callout *,
                .dt-metric-callout * {
                    transition: none !important;
                    animation: none !important;
                }
            }
        `;

        document.head.appendChild(style);
    }


    ////////////////////////////////////////////////////
    // CREATE BUTTON                                 //
    ////////////////////////////////////////////////////

    function createButton(text) {

        const button = document.createElement("button");

        button.type = "button";
        button.textContent = text;

        return button;
    }


    ////////////////////////////////////////////////////
    // INITIALIZE ONE ACTIVITY                        //
    ////////////////////////////////////////////////////

    function initializeActivity(root) {

        // Prevent duplicate initialization.
        if (
            root.getAttribute(
                "data-dt-callout-initialized"
            ) === "true"
        ) {
            return;
        }

        const navigation = root.querySelector(
            ".dt-callout-navigation"
        );

        const panels = Array.from(
            root.querySelectorAll(".dt-callout-panel")
        );

        const controls = root.querySelector(
            ".dt-callout-controls"
        );

        const progressBar = root.querySelector(
            ".dt-callout-progress-bar"
        );

        const exploredCount = root.querySelector(
            ".dt-callout-explored"
        );

        const progressTrack = root.querySelector(
            ".dt-callout-progress-track"
        );

        let status = root.querySelector(
            ".dt-callout-status"
        );

        if (
            !navigation ||
            !controls ||
            panels.length === 0
        ) {
            console.warn(
                "[Davis Tech] Thread Callout HTML is incomplete.",
                root
            );
            return;
        }


        ////////////////////////////////////////////////////
        // IDENTIFY UTS OR METRIC                       //
        ////////////////////////////////////////////////////

        const isMetric = root.classList.contains(
            "dt-metric-callout"
        );

        const labels = isMetric
            ? ["M8", "1.25", "THRU"]
            : ["\u00BC-20", "UNC", "2B", "\u21A7 .75"];

        if (panels.length !== labels.length) {

            console.warn(
                "[Davis Tech] Unexpected number of thread panels.",
                {
                    type: isMetric ? "Metric" : "UTS",
                    expected: labels.length,
                    found: panels.length
                }
            );

            return;
        }


        ////////////////////////////////////////////////////
        // CREATE COMPONENT BUTTONS                     //
        ////////////////////////////////////////////////////

        const buttons = [];

        navigation.replaceChildren();

        labels.forEach((label, index) => {

            // Add the multiplication symbol between M8 and 1.25.
            if (isMetric && index === 1) {

                const times = document.createElement("span");

                times.className = "dt-callout-times";

                times.textContent = "\u00D7";

                times.setAttribute(
                    "aria-hidden",
                    "true"
                );

                navigation.appendChild(times);
            }

            const button = createButton(label);

            button.setAttribute(
                "aria-pressed",
                "false"
            );

            navigation.appendChild(button);

            buttons.push(button);
        });


        ////////////////////////////////////////////////////
        // CREATE PREVIOUS / NEXT                       //
        ////////////////////////////////////////////////////

       const previous = createButton("Previous");

        const next = createButton("Next");

        const counter = document.createElement("span");

        counter.className = "dt-callout-step";

        controls.replaceChildren(
            previous,
            counter,
            next
        );


        ////////////////////////////////////////////////////
        // ACCESSIBLE PROGRESS BAR                      //
        ////////////////////////////////////////////////////

        if (progressTrack) {

            progressTrack.setAttribute(
                "role",
                "progressbar"
            );

            progressTrack.setAttribute(
                "aria-label",
                isMetric
                    ? "Metric thread components explored"
                    : "Unified thread components explored"
            );

            progressTrack.setAttribute(
                "aria-valuemin",
                "0"
            );

            progressTrack.setAttribute(
                "aria-valuemax",
                String(panels.length)
            );
        }

        if (progressBar) {

            progressBar.setAttribute(
                "aria-hidden",
                "true"
            );
        }


        ////////////////////////////////////////////////////
        // SCREEN READER STATUS                         //
        ////////////////////////////////////////////////////

        if (!status) {

            status = document.createElement("p");

            status.className = "dt-callout-status";

            root.appendChild(status);
        }

        status.setAttribute("role", "status");
        status.setAttribute("aria-live", "polite");
        status.setAttribute("aria-atomic", "true");


        ////////////////////////////////////////////////////
        // ACTIVITY STATE                               //
        ////////////////////////////////////////////////////

        let current = 0;

        // Only the first component is explored initially.
        const visited = new Set([0]);


        ////////////////////////////////////////////////////
        // UPDATE PROGRESS                              //
        ////////////////////////////////////////////////////

        function updateProgress() {

            const total = panels.length;

            const explored = visited.size;

            const percentage =
                (explored / total) * 100;

            if (progressBar) {

                progressBar.style.setProperty(
                    "width",
                    percentage + "%",
                    "important"
                );
            }

            if (exploredCount) {

                exploredCount.textContent =
                    explored +
                    " of " +
                    total +
                    " components explored" +
                    (
                        explored === total
                            ? " \u2014 Complete!"
                            : ""
                    );
            }

            if (progressTrack) {

                progressTrack.setAttribute(
                    "aria-valuenow",
                    String(explored)
                );

                progressTrack.setAttribute(
                    "aria-valuetext",
                    explored +
                    " of " +
                    total +
                    " components explored"
                );
            }
        }


        ////////////////////////////////////////////////////
        // SHOW SELECTED COMPONENT                      //
        ////////////////////////////////////////////////////

        function showComponent(index, announce = true) {

            if (
                index < 0 ||
                index >= panels.length
            ) {
                return;
            }

            current = index;

            // Mark only the selected component as explored.
            visited.add(index);

            // Hide every panel except the selected panel.
            panels.forEach((panel, i) => {

                panel.hidden = i !== current;
            });

            // Update selected button appearance.
            buttons.forEach((button, i) => {

                button.setAttribute(
                    "aria-pressed",
                    String(i === current)
                );
            });

            // Update Previous and Next.
            previous.disabled = current === 0;

            next.disabled =
                current === panels.length - 1;

            // Update position counter.
            counter.textContent =
                (current + 1) +
                " of " +
                panels.length;

            // Update explored progress.
            updateProgress();

            // Announce selected component to screen readers.
            if (announce) {

                const heading = panels[current].querySelector(
                    "h4"
                );

                const title = heading
                    ? heading.textContent.trim()
                    : labels[current];

                status.textContent =
                    title +
                    " selected. Component " +
                    (current + 1) +
                    " of " +
                    panels.length +
                    ".";
            }
        }


        ////////////////////////////////////////////////////
        // COMPONENT BUTTON EVENTS                     //
        ////////////////////////////////////////////////////

        buttons.forEach((button, index) => {

            button.addEventListener("click", () => {

                showComponent(index, true);
            });
        });


        ////////////////////////////////////////////////////
        // PREVIOUS BUTTON EVENT                       //
        ////////////////////////////////////////////////////

        previous.addEventListener("click", () => {

            showComponent(current - 1, true);
        });


        ////////////////////////////////////////////////////
        // NEXT BUTTON EVENT                           //
        ////////////////////////////////////////////////////

        next.addEventListener("click", () => {

            showComponent(current + 1, true);
        });


        ////////////////////////////////////////////////////
        // INITIAL DISPLAY                             //
        ////////////////////////////////////////////////////

        root.setAttribute(
            "data-dt-callout-initialized",
            "true"
        );

        showComponent(0, false);

        console.info(
            "[Davis Tech] " +
            (isMetric ? "Metric" : "UTS") +
            " Thread Callout initialized with " +
            panels.length +
            " components."
        );
    }


    ////////////////////////////////////////////////////
    // FIND ACTIVITIES ON PAGE                        //
    ////////////////////////////////////////////////////

    function initializeAll() {

        const activities = document.querySelectorAll(
            SELECTOR
        );

        if (!activities.length) {
            return;
        }

        installStyles();

        activities.forEach(initializeActivity);
    }


    ////////////////////////////////////////////////////
    // INITIAL PAGE LOAD                              //
    ////////////////////////////////////////////////////

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeAll
        );

    } else {

        initializeAll();
    }


    ////////////////////////////////////////////////////
    // CANVAS PAGE NAVIGATION SUPPORT                 //
    ////////////////////////////////////////////////////

    document.addEventListener(
        "turbo:load",
        initializeAll
    );

    // Retry briefly if Canvas loads content
    // after the initial document load.

    let attempts = 0;

    const retry = setInterval(() => {

        initializeAll();

        attempts++;

        if (attempts >= 12) {

            clearInterval(retry);
        }

    }, 500);

})();


////////////////////////////////////////////////////
// END DAVIS TECH INTERACTIVE THREAD CALLOUTS     //
////////////////////////////////////////////////////
