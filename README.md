# YapKit

A rebuilt, unofficial Yappin add-on by cvtzy. It applies local controls to the page you already have open.

- 46 opt-in plugins across chat, layout, media, shortcuts, appearance, and accessibility
- 79 theme choices, including 24 palettes and 55 Yap++ themes
- Palette overrides, font and text sizing, line spacing, corner radius, launcher placement, and local or HTTPS backgrounds
- JSON preference import/export, with all settings kept in your browser
- Bookmarklet and desktop/Android wrapper sources

## Run the bookmarklet

The permanent bookmarklet points to `cvtzy/yapkit-rebuilt` at `main/release/`. Copy the entire line from `release/bookmarklet.txt` to a bookmark URL. Click the bookmark while on Yappin. Each click on a fresh page checks GitHub for the published bundle. A browser or site policy can prevent bookmarklet execution.

## Build

Run `npm run build` to regenerate the browser bundle, bookmarklet, preload, and update digest. Commit the three tracked files in `release/` together when publishing updates.

Run `npm ci` and `npm start` for the desktop wrapper. Run `npm run package` on the target desktop platform. Android uses JDK 17, Android SDK 35, and Gradle 8.11.1. Run `npm run build`, then `gradle -p android assembleDebug`. GitHub Actions defines desktop and Android packaging for a GitHub checkout.

## Scope

YapKit applies display adjustments and user-triggered shortcuts. It does not automate sending, collect login credentials or chat history, call private APIs, or change site permissions. Use it where the platform and community rules permit client customization. Yap++ credits and upstream licensing are in NOTICE and LICENSE.
