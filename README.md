# Lernglas

Lern-App für die 6. Klasse (Berlin): GeWi, NaWi, Mathe, Deutsch, Englisch, Musik.
Inhalte stehen in `inhalt.js`, der Ablauf in `app.js`. 

Anmeldung und Stand liegen in Firebase (Auth + Firestore, Projekt `lernglas`). Quelle ist `src/cloud.js`; neu bauen mit
`npm i firebase@13.5.0 esbuild && npx esbuild src/cloud.js --bundle --minify --outfile=cloud.js`.
