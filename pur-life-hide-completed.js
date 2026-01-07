// ==UserScript==
// @name         Pur-Life Remove Completed Videos + Toggle (Fixed Placement)
// @namespace    http://tampermonkey.net/
// @version      1.4
// @description  Add toggle to hide completed videos on pur-life.de
// @match        https://pur-life.de/kurs/*
// @run-at       document-end
// ==/UserScript==

(function() {
    'use strict';

    let hideCompleted = true;
    let button;

    function findTopVideoCard(element) {
        // Walk upward until we find the 350px-wide card container
        return element.closest('div[style*="width: 350px"]');
    }

    function hideCards() {
        if (!hideCompleted) return;

        const completedBadges = document.querySelectorAll(
            'div.css-g5y9jx[style*="rgb(156, 204, 101)"]'
        );

        completedBadges.forEach(badge => {
            const card = findTopVideoCard(badge);
            if (card) card.style.display = "none";
        });
    }

    function showCards() {
        const completedBadges = document.querySelectorAll(
            'div.css-g5y9jx[style*="rgb(156, 204, 101)"]'
        );

        completedBadges.forEach(badge => {
            const card = findTopVideoCard(badge);
            if (card) card.style.display = "";
        });
    }

    function toggle() {
        hideCompleted = !hideCompleted;
        button.textContent = hideCompleted ? "Abgeschlossene anzeigen" : "Abgeschlossene ausblenden";

        if (hideCompleted) hideCards();
        else showCards();
    }

    function insertButton() {
        const interval = setInterval(() => {
            // Find the top-level header container that wraps:
            // [ Videos ] [ Neuste ] [ Filtern ]
            const headerContainer = [...document.querySelectorAll("div.css-g5y9jx")]
            .find(el =>
                  el.className.includes("r-18u37iz") &&
                  el.className.includes("r-1w6e6rj") &&
                  el.className.includes("r-lcslpx")
                 );

            if (!headerContainer) return;

            clearInterval(interval);

            // Create the button
            button = document.createElement("button");
            button.textContent = "Abgeschlossene anzeigen";

            /* --- Premium Pur‑Life Look --- */
            button.style.marginLeft = "14px";
            button.style.padding = "10px 22px";
            button.style.borderRadius = "30px";
            button.style.border = "none";
            button.style.cursor = "pointer";
            button.style.fontSize = "15px";
            button.style.fontWeight = "600";
            button.style.fontFamily = '"Open Sans", sans-serif';
            button.style.color = "white";

            /* Farbverlauf wie moderne UI‑Buttons */
            button.style.background = "linear-gradient(135deg, rgb(40,181,246), rgb(30,160,220))";

            /* Leichter Glanz-Effekt */
            button.style.boxShadow = "0 3px 8px rgba(0,0,0,0.18)";
            button.style.transition =
                "background 0.25s ease, transform 0.15s ease, box-shadow 0.25s ease";

            /* Hover-Effekt */
            button.onmouseenter = () => {
                button.style.background = "linear-gradient(135deg, rgb(30,160,220), rgb(20,140,200))";
                button.style.transform = "translateY(-2px)";
                button.style.boxShadow = "0 6px 14px rgba(0,0,0,0.22)";
            };

            /* Normalzustand */
            button.onmouseleave = () => {
                button.style.background = "linear-gradient(135deg, rgb(40,181,246), rgb(30,160,220))";
                button.style.transform = "translateY(0)";
                button.style.boxShadow = "0 3px 8px rgba(0,0,0,0.18)";
            };

            button.addEventListener("click", toggle);

            // Insert button at the END of the right-side controls
            // (the container that holds Neuste + Filtern)
            const rightControls = headerContainer.children[1];
            rightControls.appendChild(button);

        }, 300);
    }

    // Observe dynamic content
    const observer = new MutationObserver(() => {
        if (hideCompleted) hideCards();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    insertButton();
    hideCards();

})();
