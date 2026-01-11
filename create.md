Utilisateur ouvre create.php
        ↓
Le formulaire HTML s’affiche
        ↓
L’utilisateur remplit les champs
        ↓
Clique sur "Créer le livre"
        ↓
Les données sont envoyées en POST vers create.php
        ↓
PHP récupère les données ($_POST)
        ↓
Vérification : tous les champs sont remplis ?
        ↓
OUI → Insertion dans la base de données
        ↓
Redirection vers index.php
        ↓
NON → Message d’erreur

# react
npm start

# json-server
npx json-server --watch db.json --port 3001

# serveur upload
node server.js
