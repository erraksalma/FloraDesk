import { creercarte } from "./plants.js";

let page = 1;
export function pagination(plants, r = false) {

    if (r) {
        page = 1;
    }

    const debut = (page - 1) * 6;
    const fin = debut + 6;
    creercarte(plants.slice(debut, fin));
    const tpages = Math.ceil(plants.length / 6);
    document.getElementById("pagination").innerHTML = `
        <div class="flex justify-center gap-4 mt-6">
            <button id="prec" class="bg-pink-200 p-2 rounded">
                Prec
            </button>
            <span>Page ${tpages === 0 ? 0 : page} / ${tpages}</span>
            <button id="suiv" class="bg-pink-200 p-2 rounded">
                suiv
            </button>
        </div>
    `;

    document.getElementById("prec").onclick = () => {
        if (page > 1) {
            page--;
            pagination(plants);
        }
    };

    document.getElementById("suiv").onclick = () => {
        if (page < tpages) {
            page++;
            pagination(plants);
        }
    };
}