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
import {creerform} from "./form.js";
import { pagination } from "./paginationn.js";
import { rechercher, filtrer , trier } from "./filter.js";
import { meteo } from "./meteo.js";

creersidebar();
creeheader();
creerdashboard();
creermeteo();
meteo();
filtrerecherchetri();
creerfooter();
async function afficherplante() {
const plants = await chargerdata();
pagination(plants);
calculerKPIs(plants);
rechercher(plants);
filtrer(plants);
trier(plants);
}
afficherplante();
creerform();