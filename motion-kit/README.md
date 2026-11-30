# AJAYNXT Motion Kit

Lightweight motion runtime for AJAYNXT pages.

## Goals
- Keep the main HTML smaller over time.
- Lazy-load motion code only when the page is near the viewport.
- Pause off-screen CSS animations to reduce CPU/GPU work.
- Change the active section palette as visitors scroll.
- Respect prefers-reduced-motion.
- Keep heavy industry/camera effects modular so they can later move to a standalone repository/CDN without rewriting page markup.

## Files
- loader.js: tiny lazy loader.
- runtime.js: section observer, color/palette cycling, off-screen pausing.
- runtime.css: shared motion runtime styles.

Future effects should be added as separate modules instead of expanding page inline code whenever practical.
