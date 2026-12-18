# Tests

Commandes : `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`.

## Résultats — 18/12/2026 (V1)
- Lint : OK, 0 erreur.
- TypeScript : OK.
- Tests unitaires : 8/8 OK (structure des 12 semaines, 72 séances, quiz valides, sources marquées, cursus, analyse RSS/Atom).
- Build : OK, 107 pages générées.
- Vérification manuelle (Chrome headless, PC 1280 px et mobile 420 px) : accueil, séance, quiz, cursus affichés correctement.
- Actualités : l'API répond mais les 4 flux étaient injoignables depuis l'environnement de développement (réseau restreint). À vérifier une fois en ligne.

## Non testé
- Installation PWA réelle sur Android et Windows, mode hors ligne sur appareil.
