// ==UserScript==
// @name         2 - Custom Street View Disappearance
// @version      1.4
// @description  Hide Street View iframe after X seconds in GeoDuels
// @author       Clanker
// @match        https://geoduels.io/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    let seconds = 0.4 + 0.1; // ~0.4s delay, ~0.1s removal
    let timeactive = true;

    // ==================== MAIN FUNCTION ====================
    function hideStreetView() {
        if (!timeactive) return;

        const iframe = document.querySelector('iframe[title="Street View"]');
        if (!iframe) return;

        if (iframe.dataset.hideTimer) return;
        iframe.dataset.hideTimer = "true";

        console.log(`[StreetView] Scheduled to hide in ${seconds} seconds`);

        setTimeout(() => {
            if (!document.body.contains(iframe)) return;

            console.log("[StreetView] Hiding iframe");
            iframe.src = "about:blank";
            iframe.style.opacity = "0.08";
        }, seconds * 1000);
    }

    // ==================== OBSERVER ====================
    const observer = new MutationObserver(() => {
        hideStreetView();
    });

    observer.observe(document.body, { childList: true, subtree: true });

    // Initial run
    hideStreetView();
})();
