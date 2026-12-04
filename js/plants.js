export async function chargerdata() {

    const list = document.getElementById("list");

    list.textContent = "Chargement des plantes...";

    try {
        const response = await fetch("./data/plants.json");
        if (!response.ok) {
            throw new Error("Erreur JSON");
        }
        const data = await response.json();
        const plants = data.plants;
        if (!Array.isArray(plants)) {
            throw new Error("Données invalides");
        }
        list.textContent = "";

        return plants;

    } catch (e) {

        list.textContent = "Impossible de charger les plantes";

        console.error(e);

        return null;
    }
}
export function creercarte(plants) {
  const liste = document.getElementById("list");
  liste.className = "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4";
  liste.innerHTML = "";
  if (plants.length === 0) {
    liste.innerHTML = `
            <p class="col-span-full text-center text-gray-600 p-5">
                Aucune plante trouve
            </p>
        `;

    return;
  }
  plants.forEach((plant) => {
    const article = document.createElement("article");
    article.className = "bg-white rounded-lg border p-4";
    article.innerHTML = `
            <img src="${plant.image}"
                 class="w-full h-48 object-cover rounded-lg">
            <h2 class="text-xl font-bold text-rose-900 mt-3">
                ${plant.name}
            </h2>
            <p class=" text-black">${plant.scientificName}</p>
            <p>${plant.category}</p>
            <p>Exposition : ${plant.exposition}</p>
            <p>Arrosage : ${plant.watering}</p>
            <p class=" text-black mt-2">
                ${plant.price} DH
            </p>
            <p>Stock : ${plant.quantity}</p>
            ${
              plant.quantity <= 5
                ? `<span class="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-bold">
        Stock critique
       </span>`
                : ""
            } <div class="flex gap-2 mt-3">

    <button data-id="${plant.id}"
        class="modifier bg-green-500 px-3 py-2 rounded">
        Modifier
    </button>

    <button data-id="${plant.id}"
        class="supprimer bg-red-600 text-white px-3 py-2 rounded">
        Supprimer
    </button>

</div>

        `;
    liste.appendChild(article);
  });
}
