# NeoZen Scroll Fix

Small Sine / Zen Browser mod that fixes Neo Zen tab groups when scrolling inside a large group scrolls the whole tab column instead.

## What It Fixes

Neo Zen limits expanded tab groups to a fixed height, but newer Zen sidebar behavior can still route wheel scrolling to the outer vertical tab list. This mod keeps Neo Zen's group sizing and styling while making expanded tab groups scroll vertically inside the group.

## Install

Install this folder/repository as a Sine mod.

The mod id is `zz-neozen-scroll-fix` so Sine loads it after `Neo-Zen` and other tab mods. That lets the override win without editing Neo Zen directly.

Mouse-wheel and trackpad scrolling require the included `wheel-fix.uc.mjs` userscript. If you install this from a local folder or external repo, Sine may block that script while `sine.allow-unsafe-js` is disabled. In that case, enable unsafe JS for Sine or install it through a trusted Sine marketplace source.

## Notes

- Requires Zen Browser with vertical tabs.
- Intended to be used with Neo Zen enabled.
- Does not modify page content.
- Does not disable Neo Zen's tab-group styling.
