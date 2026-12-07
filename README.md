# AURELLE Private Residences

A conceptual luxury residential website for Saadiyat Island, Abu Dhabi. Based on the approved nine-section V2 interactive prototype.

## Files

- `index.html`: nine sections, shared overlay, scoped templates for amenities, location and invitation.
- `css/site.css`: main page styling, responsive layout and shared overlay.
- `js/`: eight commented feature scripts, loaded in their original order.
- `residences/`: three selector pages and three interior galleries; loaded in same-origin iframes.
- `assets/`: original images and construction film extracted from the approved HTML, with no recompression.

## Run locally

From the project folder, run `python3 -m http.server 8000` and open `http://localhost:8000/` in a browser. Use a local server rather than double-clicking the file: the selectors and gallery communicate with their parent page and need a shared origin.

## Publish with GitHub Pages

1. Create an empty GitHub repository (e.g. `aurelle`).
2. Copy the CONTENTS of this folder into the repository root, keeping the folder names and paths.
3. Commit and push with Git or GitHub Desktop. The original video exceeds GitHub’s 25 MiB browser-upload limit, but is below the 100 MiB Git individual-file limit.
4. In the repository, open Settings → Pages. Choose Deploy from a branch, `main`, `/ (root)`, and save.
5. Open the Pages URL when deployment completes. All site paths are relative so a project repository can serve the files.

## Review checklist

- Desktop and mobile widths: 320, 390, 768, 1440 px.
- Film playback, final frame, replay and progress bar.
- Header links: The Vision, Residences, The Address and Private Viewing.
- Every A/B/C selector, all three galleries, previous/next/play/fullscreen/close.
- All six amenity doors and close/keyboard navigation.
- Saadiyat reveal and final invitation envelope; inquiry dialog; footer return-to-top.
- Test in Safari and Chrome, including mobile touch and reduced-motion preference.

## Status

All eight main scripts and the six inline residence scripts passed Node syntax checks. All 46 distinct media paths were verified. The automated Chromium preview was blocked by the environment; rendered responsive and interaction testing remains required. The inquiry form is a demonstration only and does not transmit or store submissions. Property configurations and visualizations are conceptual, not verified construction plans. Before public release, verify rights to publish supplied imagery and confirm factual location and ownership copy.
