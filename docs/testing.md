# Tests

Commandes : `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.

Rust (si `rust/labo` change) : `npm run test:rust`, puis `npm run build:wasm`. Le fichier `public/wasm/azx_labo.wasm` est versionné, car Vercel n'a pas besoin de Rust.

## Résultats — 30/12/2026 (cours pilote)
- Lint, TypeScript, build : OK. Tests unitaires : 17/17 OK. Tests Rust : 13/13 OK.
- Chrome headless, 360 px, 390 px et 1280 px : 9 étapes et 5 autres écrans sans débordement ni erreur de console ; exercices, défis, mini-Internet, évaluation, projet et reprise après rechargement vérifiés.
- Hors ligne (navigateur simulé, cours jamais ouvert avant) : page, laboratoire et navigation OK.
- Non testé : vrais téléphones Android et PC Windows. Vidéos liées non visionnées.

## Résultats — 18/12/2026 (V1)
- Lint : OK, 0 erreur.
- TypeScript : OK.
- Tests unitaires : 8/8 OK (structure des 12 semaines, 72 séances, quiz valides, sources marquées, cursus, analyse RSS/Atom).
- Build : OK, 107 pages générées.
- Vérification manuelle (Chrome headless, PC 1280 px et mobile 420 px) : accueil, séance, quiz, cursus affichés correctement.
- Actualités : l'API répond mais les 4 flux étaient injoignables depuis l'environnement de développement (réseau restreint). À vérifier une fois en ligne.

## Non testé
- Installation PWA réelle sur Android et Windows, mode hors ligne sur appareil.
