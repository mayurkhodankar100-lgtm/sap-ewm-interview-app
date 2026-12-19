SAP EWM Interview Studio — free static PWA

LOCAL PREVIEW:
Open index.html in a browser. For full PWA install/offline behavior, serve over HTTPS.

FREE HOSTING WITH CLOUDFLARE PAGES:
1. Create a free GitHub account and a new public or private repository.
2. Upload the contents of this folder (index.html, app.js, topics.json, manifest.webmanifest, sw.js, assets/).
3. In Cloudflare, open Workers & Pages → Create → Pages → Connect to Git.
4. Select the repository. Framework preset: None. Build command: leave blank. Build output directory: / (root).
5. Deploy. Cloudflare gives a stable *.pages.dev URL.
6. Open that URL on Android Chrome → menu ⋮ → Add to Home screen / Install app.
7. To update later, replace files in the same GitHub repository and commit. Cloudflare redeploys to the same URL.

Notes:
- The 41 uploaded cheat-sheet images are included unchanged as source study material.
- Starter Q&A and quiz prompts are additional practice content, not extracted verbatim from the cheat sheets.
- Progress/bookmarks are stored locally in the browser on this device; there is no cloud account or cross-device sync.


UPDATE: Added a New PDFs tab with three interview cheat sheets: SAP Introduction, Organizational Structures, and Putaway Strategies. Upload the complete updated folder contents to the existing GitHub repository and commit changes. Cloudflare will redeploy to the same Worker URL.
