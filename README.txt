SAP EWM Question Loading Fix

IMPORTANT: Upload/replace these files in the ROOT of your GitHub repository:
index.html
app.js
topics.json
sw.js
manifest.webmanifest

The key fix is topics.json: the previous file was not valid JSON, so app.js could not parse it and the questions did not load. This file has been converted to valid JSON and checked.

Current included bank: 30 topics, 60 interview Q&A entries, 30 quiz questions. This fixes loading; it does NOT yet include every question from the scanned source PDFs.

After committing, open the live app and hard refresh (Ctrl+Shift+R). On Android Chrome, clear site data for the app if the old cached version remains.
