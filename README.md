# YouTube Shorts Blocker

A simple Chrome extension to block YouTube Shorts and prevent doomscrolling.

## Features

- **Redirects Shorts to normal video format**: Converts `youtube.com/shorts/XYWZ` to `youtube.com/watch?v=XYWZ`
  - Still lets you watch videos shared by friends
  - Removes infinite scroll, autoplay, and replay features
  - Uses standard YouTube player interface

- **Removes Shorts from feeds**: Hides Shorts sections from:
  - YouTube homepage
  - Search results
  - Sidebar navigation
  - Recommended videos

## Installation

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top-right corner)
3. Click "Load unpacked"
4. Select this folder (`shorts-blocker`)
5. The extension is now active!

## How It Works

- **Content Script**: Runs on all YouTube pages to detect and redirect Shorts URLs
- **CSS Blocking**: Immediately hides Shorts elements as pages load
- **MutationObserver**: Watches for dynamically loaded content and removes Shorts sections

## Files

- `manifest.json` - Extension configuration
- `content.js` - Main script that handles redirects and element removal
- `styles.css` - CSS rules to hide Shorts elements
- `README.md` - This file

## Testing

1. Visit `youtube.com` - Shorts sections should be hidden from your feed
2. Click a Shorts link (e.g., `youtube.com/shorts/abc123`) - Should redirect to normal video player
3. Check the browser console (F12) for `[Shorts Blocker]` messages

## Notes

- Works on Chrome, Edge, Brave, and other Chromium-based browsers
- Links from friends will still work, just in a less addictive format
- The extension doesn't collect any data or require special permissions
