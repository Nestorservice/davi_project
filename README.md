# Saveurs d’Afrique — interface de restaurant

Prototype web pour un restaurant camerounais : vitrine, menu, parcours de commande à table et interfaces de travail séparées pour le service, la cuisine et la caisse.

## Aperçu local

Depuis la racine, démarrez un serveur statique (par exemple `python -m http.server 8000` si Python est installé), puis ouvrez `http://localhost:8000`. Le dépôt ne contient pas de manifeste de dépendances ni de serveur applicatif. Un aperçu statique ne valide ni paiement réel, ni enregistrement des commandes, ni accès administrateur.

## Où regarder

- `index.html` : vitrine ; `client-menu.html`, `panier.html`, `reservation.html` : parcours client.
- `table-scan.html` et `suivi-commande.html` : entrée à table et suivi.
- `serveur-dashboard.html`, `cuisine-dashboard.html`, `caissier-dashboard.html` : écrans métier.
- `admin/` : écrans menu, tables, QR codes, stock et statistiques.
