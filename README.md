# EvoluPaie

Plateforme pour **évoluer ses compétences** en paie.

Matching donnant-donnant entre Gestionnaires de Paie, partage d’astuces, nouveautés, formations live privées et documents.

## Stack prévue
- Frontend : HTML + Tailwind + Vanilla JS (prototype actuel)
- Hébergement : Vercel
- Base de données + Auth : Supabase
- Code : GitHub

## Utilisation actuelle

Ouvrez `index.html` dans un navigateur moderne. Le prototype garde un mode démo local pour les visiteurs, tandis que les membres connectés utilisent Supabase.

La configuration publique est dans `supabase-config.js`. Elle ne contient que l'URL du projet et une clé publishable : ne jamais y placer une clé `service_role` ou `sb_secret`.

### Parcours connecté

1. Cliquez sur **Connexion**, puis créez un compte ou connectez-vous.
2. Renseignez **Mon Espace** pour synchroniser profil et compétences.
3. Les astuces, nouveautés, commentaires, documents, sessions, messages et notifications sont enregistrés dans Supabase selon les fonctionnalités disponibles.

Le schéma de référence est disponible dans `supabase/migrations/20261204193000_initial_schema.sql`. Les tables exposées sont protégées par Row Level Security.

## Prochaines étapes
1. Déploiement sur Vercel
2. Activation de Realtime sur les tables `messages`, `posts` et `notifications`
3. Ajout d'une page de gestion de profil et de modération

## Fonctionnalités
- Questionnaire « Mon Espace » (logiciels maîtrisés / à apprendre + temps)
- Matching donnant-donnant
- Astuces & Nouveautés (avec création de Live)
- Partage de documents, Excel, vidéos, publications
- Chat, planification, calendrier
- Sessions privées
- Chatbot IA, notifications, mode sombre

