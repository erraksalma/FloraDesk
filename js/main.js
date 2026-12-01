import {
    creersidebar,
    creeheader,
    creerdashboard,
    filtrerecherchetri,
    creermeteo,
    creerfooter
} from "./render.js";
import { chargerdata, creercarte  } from "./plants.js";
creersidebar();
creeheader();
creerdashboard();
creermeteo();
filtrerecherchetri();
creerfooter();
async function afficherplante() {
    const plants = await chargerdata();

    creercarte(plants);
}

afficherplante();