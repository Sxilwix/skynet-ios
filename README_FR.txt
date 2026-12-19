SKYNET iOS STARTER — VERSION 1.0

Ce dossier contient un prototype web progressif (PWA) pour iPhone.
Il n'est pas encore une application native App Store.

INSTALLATION SUR IPHONE
1. Il faut publier ce dossier sur un hébergement HTTPS (par exemple un dépôt GitHub avec GitHub Pages).
2. Ouvre l'adresse HTTPS publiée dans Safari sur l'iPhone.
3. Appuie sur Partager > Sur l'écran d'accueil > Ajouter.
4. Ouvre SKYNET depuis son icône. Après le premier chargement, les fichiers de base sont mis en cache pour un usage hors ligne.

LIMITES ET SÉCURITÉ
- L'analyse d'URL est locale et heuristique : elle ne certifie jamais qu'un site est sûr.
- Le prototype ne scanne pas l'iPhone, les autres applications, ni le trafic réseau.
- Aucun service IA distant n'est connecté pour le moment.
- Pour ajouter une IA en ligne, utiliser un serveur intermédiaire sécurisé. Ne jamais placer une clé API secrète dans app.js ou dans le navigateur.
- Les contrôles iOS doivent être faits dans Réglages. Une PWA ne peut pas modifier les réglages système.

PROCHAINE ÉTAPE
Publier le dossier sur un hébergement HTTPS, puis connecter un backend sécurisé pour les vérifications de réputation et l'assistant IA hybride.
