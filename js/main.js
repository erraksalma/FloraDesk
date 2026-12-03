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
import { pagination } from "./paginationn.js";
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
        save(plants);
    }

    pagination(plants);
    calculerKPIs(plants);
    filtrage(plants);
    ajouterplante(plants);
}

afficherplante();