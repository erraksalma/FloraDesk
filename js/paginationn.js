import { creercarte } from "./plants.js";

let page = 1;

export function pagination(plants, reset = false) {

    if (reset) {
        page = 1;
    }

    const debut = (page - 1) * 6;
    const fin = debut + 6;

    creercarte(plants.slice(debut, fin));

    const totalPages = Math.ceil(plants.length / 6);

    document.getElementById("pagination").innerHTML = `
        <div class="flex justify-center gap-4 mt-6">

            <button id="precedent" class="bg-pink-200 p-2 rounded">
                Précédent
            </button>

            <span>Page ${totalPages === 0 ? 0 : page} / ${totalPages}</span>

            <button id="suivant" class="bg-pink-200 p-2 rounded">
                Suivant
            </button>

        </div>
    `;

    document.getElementById("precedent").onclick = () => {
        if (page > 1) {
            page--;
            pagination(plants);
        }
    };

    document.getElementById("suivant").onclick = () => {
        if (page < totalPages) {
            page++;
            pagination(plants);
        }
    };
}