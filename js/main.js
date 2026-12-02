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
creersidebar();
creeheader();
creerdashboard();
creermeteo();
filtrerecherchetri();
creerfooter();
async function afficherplante() {
    const plants = await chargerdata();

    pagination(plants);
    calculerKPIs(plants);
}
afficherplante();
creerform();