export async function chargerdata() {
    try {
        const response = await fetch("./data/plants.json");
        const data = await response.json();
        return data.plants;
    } catch (err) {
        console.log("erreur de chargement de data", err);
        return [];
    }
}
export function creercarte(plants) {
    const liste = document.getElementById("list");
    liste.className = "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4";
    liste.innerHTML = "";
    plants.forEach(plant => {
        const article = document.createElement("article");
        article.className = "bg-white rounded-lg border p-4";
        article.innerHTML = `
            <img src="${plant.image}"
                 class="w-full h-48 object-cover rounded-lg">
            <h2 class="text-xl font-bold text-rose-900 mt-3">
                ${plant.name}
            </h2>
            <p class="italic text-gray-500">${plant.scientificName}</p>
            <p>${plant.category}</p>
            <p>Exposition : ${plant.exposition}</p>
            <p>Arrosage : ${plant.watering}</p>
            <p class="font-bold text-rose-700 mt-2">
                ${plant.price} DH
            </p>
            <p>Stock : ${plant.quantity}</p>
            <div class="flex gap-2 mt-4">
                <button class="bg-rose-900 p-2 text-white rounded">
                    Modifier
                </button>
                <button class="bg-red-200 p-2 rounded">
                    Supprimer
                </button>
            </div>
        `;
        liste.appendChild(article);
    });
}

