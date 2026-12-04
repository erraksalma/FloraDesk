FloraDesk

Présentation:

FloraDesk est une application web de gestion de pépinière réalisée dans le cadre de la formation YouCode. Elle permet de gérer l'inventaire des plantes, de suivre les stocks et de consulter la météo locale afin d'adapter leur entretien.

Fonctionnalités:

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

Technologies utilisées:

- HTML5 : structure de l'interface.
- Tailwind CSS : mise en page et responsive.
- JavaScript Vanilla (ES6+) : logique et manipulation du DOM.
- JSON : données initiales.
- Open-Meteo API : données météorologiques.
- localStorage : persistance des données.
- Git, GitHub et Jira : versioning et suivi du projet.

Structure du projet:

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
