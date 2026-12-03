import {
    creersidebar,
    creeheader,
    creerdashboard,
    filtrerecherchetri,
    creermeteo,
    creerfooter,
    calculerKPIs
} from "./render.js";
import { chargerdata, creercarte  } from "./plants.js";
import {creerform, ajouterplante} from "./form.js";
import { pagination } from "./paginationn.js";
import { rechercher, filtrer , trier } from "./filter.js";
import { meteo } from "./meteo.js";
import { save, recup } from "./localstorage.js";

creersidebar();
creeheader();
creerdashboard();
creermeteo();
meteo();
filtrerecherchetri();
creerfooter();
async function afficherplante() {
    let plants=recup();
    if (plants === null) {
    plants = await chargerdata();
    save(plants);
}
pagination(plants);
calculerKPIs(plants);
rechercher(plants);
filtrer(plants);
trier(plants);
ajouterplante(plants);
}
creerform();
afficherplante();