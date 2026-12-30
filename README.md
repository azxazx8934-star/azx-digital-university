# AZX DIGITAL UNIVERSITY

École numérique personnelle d'Azx : une application web installable (PWA) sur PC et Android, en français, avec thème clair/sombre et fonctionnement hors ligne.

**Apprendre. Construire. Maîtriser.**

## Ce que contient la V1

- **Tableau de bord** : séance du jour, reprise de la dernière séance, série de jours, progression (consulté / compris / validé), nouveautés et actualités.
- **Formation intensive 3 mois** : 12 semaines × 6 séances, cours, exercices avec corrections, notes par séance, quiz de 10 questions par semaine, projets de fin de mois avec livrables à cocher.
  - Semaine 1 : texte du cours complet du PDF.
  - Semaines 2 à 12 : rédigées par Claude à partir du programme du PDF, **marquées « À vérifier »**.
- **Cours interactifs** : cours pilote en 9 étapes, avec laboratoire en Rust/WebAssembly.
- **Cursus 3 ans** : 8 départements, années Construire, Maîtriser et Innover.
- **Carnet de progression** : une entrée par séance (compris / difficile / résultat) + toutes les notes.
- **Ressources** : bibliothèque de liens du PDF.
- **Actualités** : nouveaux cours de l'école + actualités tech (flux RSS, mis à jour toutes les heures).
- **Paramètres** : thème, téléchargement de tous les cours pour le hors ligne, export lisible de l'activité (pour Claude), sauvegarde/restauration, effacement.

## Lancer en local

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # version de production (service worker actif)
npm run lint && npm run typecheck && npm test
```

## Publier (gratuit)

Recommandé : **Vercel** (offre gratuite), connecté au dépôt GitHub. Chaque push sur `main` met l'appli à jour, et les nouveaux cours arrivent automatiquement sur les appareils connectés. Voir `docs/deploiement.md`.

## Documentation

- `AGENTS.md` — règles pour les agents (Claude, Codex, Manus).
- `docs/architecture.md` — organisation du code et des données.
- `docs/decisions.md` — décisions et points à vérifier.
- `docs/testing.md` — tests et résultats.
- `docs/progress.md` — avancement par lot.
- `docs/supabase.md` — guide pas à pas pour activer la synchronisation.
- `docs/deploiement.md` — mise en ligne.

> AZX DIGITAL UNIVERSITY est un projet personnel de formation. Son contenu ne constitue pas un diplôme d'État ni une certification professionnelle reconnue.
