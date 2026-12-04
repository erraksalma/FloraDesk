import {
    creersidebar,
    creeheader,
    creerdashboard,
    filtrerecherchetri,
    creermeteo,
    creerfooter,
    calculerKPIs
} from "./render.js";

import { chargerdata } from "./plants.js";
import { creerform, ajouterplante } from "./form.js";
import { filtrage } from "./filter.js";
import { meteo } from "./meteo.js";
import { save, recup } from "./localstorage.js";

creersidebar();
creeheader();
creerdashboard();
creermeteo();
meteo();
filtrerecherchetri();
creerfooter();
creerform();

async function afficherplante() {

    let plants = recup();

    if (plants === null) {

        plants = await chargerdata();

        if (plants === null) return;

        save(plants);
    }

    calculerKPIs(plants);

    const afficher = filtrage(plants);

    afficher();

    ajouterplante(plants, afficher);
}

afficherplante();