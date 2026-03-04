// YouTube Shorts Blocker
// Redirects /shorts/ URLs to /watch?v= and removes Shorts from feeds

(function() {
  'use strict';

  // Redirect /shorts/ URLs to /watch?v= format
  function redirectShortsToWatch() {
    const currentUrl = window.location.href;
    const shortsMatch = currentUrl.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/);

    if (shortsMatch) {
      const videoId = shortsMatch[1];
      const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
      console.log('[Shorts Blocker] Redirecting to:', watchUrl);
      window.location.replace(watchUrl);
    }
  }

  // Remove Shorts sections from the page
  function removeShortsElements() {
    // Selectors for Shorts-related elements
    const selectors = [
      // Shorts shelf on homepage
      'ytd-reel-shelf-renderer',
      // Shorts in grid
      'ytd-rich-section-renderer', // Often contains Shorts
      // Individual Shorts items
      'ytd-reel-video-renderer',
      // Shorts tab
      'ytd-guide-entry-renderer a[title="Shorts"]',
      'ytd-mini-guide-entry-renderer a[title="Shorts"]',
      // Shorts button in navigation
      '[aria-label="Shorts"]',
      // Additional selectors
      'yt-shorts-lockup-view-model',
      'ytd-rich-shelf-renderer[is-shorts]'
    ];

    let removedCount = 0;

    selectors.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      elements.forEach(element => {
        // Check if this is actually Shorts-related
        const elementText = element.textContent.toLowerCase();
        const elementHtml = element.innerHTML.toLowerCase();

        if (elementText.includes('shorts') ||
            elementHtml.includes('shorts') ||
            element.hasAttribute('is-shorts') ||
            selector.includes('reel')) {
          element.remove();
          removedCount++;
        } else if (selector.includes('rich-section')) {
          // For rich-section, check if it contains reels
          const hasReels = element.querySelector('ytd-reel-shelf-renderer');
          if (hasReels) {
            element.remove();
            removedCount++;
          }
        } else {
          element.remove();
          removedCount++;
        }
      });
    });

    if (removedCount > 0) {
      console.log(`[Shorts Blocker] Removed ${removedCount} Shorts elements`);
    }
  }

  // Watch for dynamically loaded content
  function observePageChanges() {
    const observer = new MutationObserver((mutations) => {
      removeShortsElements();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  // Initialize
  function init() {
    // Check for redirect first
    redirectShortsToWatch();

    // Remove existing Shorts elements
    removeShortsElements();

    // Watch for new content
    if (document.body) {
      observePageChanges();
    } else {
      // Wait for body to be available
      const bodyObserver = new MutationObserver(() => {
        if (document.body) {
          bodyObserver.disconnect();
          observePageChanges();
        }
      });
      bodyObserver.observe(document.documentElement, { childList: true });
    }
  }

  // Run on page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Also handle YouTube's single-page app navigation
  let lastUrl = location.href;
  new MutationObserver(() => {
    const currentUrl = location.href;
    if (currentUrl !== lastUrl) {
      lastUrl = currentUrl;
      console.log('[Shorts Blocker] URL changed, re-checking...');
      redirectShortsToWatch();
      removeShortsElements();
    }
  }).observe(document.querySelector('title'), {
    childList: true,
    subtree: true
  });

})();
