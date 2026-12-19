SKYNET v1.1 — AI CORE

Prototype PWA iPhone. Cette version ajoute une interface de conversation locale à réponses prédéfinies. Ce n'est PAS encore un grand modèle d'IA ni une connexion hybride à un service distant.

Mise à jour : remplacer à la racine du dépôt GitHub les fichiers index.html, style.css, app.js, manifest.webmanifest et sw.js par ceux de cette archive. Conserver les icônes existantes. Committer les changements. Recharger le site sur iPhone. Si l'ancienne version reste affichée, fermer SKYNET complètement puis rouvrir; le service worker utilise un nouveau nom de cache.

Confidentialité : les messages sont conservés uniquement dans la page ouverte et ne sont pas envoyés à un serveur. Les réponses sont des règles locales simples. Ne colle pas de données confidentielles.

La connexion IA hybride réelle nécessitera un backend HTTPS sécurisé; aucune clé API ne doit être stockée dans le JavaScript public.
