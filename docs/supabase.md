# Activer la synchronisation (Supabase) — guide pas à pas

Supabase est gratuit pour un petit projet. Il garde tes progrès en ligne pour les retrouver sur PC et téléphone.
Le compte doit être à **ton nom** (Claude ne peut pas le créer pour toi).

1. Va sur https://supabase.com et clique **Start your project**. Connecte-toi avec GitHub (le plus simple).
2. Clique **New project**. Nom : `azx-university`. Choisis un mot de passe fort et **garde-le** (gestionnaire de mots de passe). Région : la plus proche (Europe).
3. Attends 1 à 2 minutes que le projet soit prêt.
4. Dans **Project Settings › API**, note :
   - `Project URL`
   - la clé `anon` `public`
   Ne partage jamais la clé `service_role`.
5. Dis à Claude « Supabase est prêt ». Claude appliquera le schéma (`supabase/migrations/0001_init.sql`), branchera la connexion dans l'appli et te dira où coller les deux valeurs (dans Vercel, pas dans le code).

Avant de t'engager : vérifie les conditions d'âge et l'offre gratuite sur le site de Supabase.
