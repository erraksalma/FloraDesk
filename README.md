# FloraDesk

## Présentation

FloraDesk est une application web de gestion de pépinière réalisée dans le cadre de la formation YouCode. Elle permet de gérer l'inventaire des plantes, de suivre les stocks et de consulter la météo locale afin d'adapter leur entretien.

## Fonctionnalités

- Chargement initial des plantes depuis un fichier JSON.
- Ajout, modification et suppression des plantes avec confirmation de suppression.
- Formulaire dans une modale avec validation Regex en temps réel.
- Affichage d'une alerte lorsque le stock est inférieur ou égal à 5.
- Tableau de bord : nombre de références, quantité totale et valeur du stock en DH.
- Recherche par nom commun ou scientifique, filtre par catégorie et tri par nom, prix ou quantité.
- Pagination de 6 plantes par page.
- Consultation de la météo par ville avec Open-Meteo et conseil d'entretien.
- Gestion des états de chargement, des erreurs et des résultats vides.
- Sauvegarde de l'inventaire avec localStorage.
- Interface responsive adaptée aux différents écrans.

## Technologies utilisées

- HTML5 : structure de l'interface.
- Tailwind CSS : mise en page et responsive.
- JavaScript Vanilla (ES6+) : logique et manipulation du DOM.
- JSON : données initiales.
- Open-Meteo API : données météorologiques.
- localStorage : persistance des données.
- Git, GitHub et Jira : versioning et suivi du projet.

## Structure du projet

```text
FloraDesk/
├── index.html
├── css/
│   ├── input.css
│   └── output.css
├── data/
│   └── plants.json
├── js/
│   ├── main.js
│   ├── render.js
│   ├── plants.js
│   ├── form.js
│   ├── filter.js
│   ├── paginationn.js
│   ├── meteo.js
│   └── localstorage.js
└── README.md
```

## Instructions de lancement

1. Cloner le dépôt :

   ```bash
   git clone https://github.com/erraksalma/FloraDesk.git
   cd FloraDesk
   ```

2. Ouvrir le projet dans Visual Studio Code.
3. Ouvrir `index.html` avec l’extension Live Server.

Pour modifier les styles Tailwind CSS, installer les dépendances et lancer la compilation dans un terminal :

```bash
npm install
npx @tailwindcss/cli -i ./css/input.css -o ./css/output.css --watch
```

Une connexion Internet est nécessaire pour consulter la météo.



- Dépôt GitHub : https://github.com/erraksalma/FloraDesk
- Tableau Jira : https://salmaerrak7.atlassian.net/jira/software/projects/FLORA/boards/37
