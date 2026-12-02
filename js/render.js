export function creersidebar() {
    document.getElementById("sidebar").innerHTML = `
        <div class="bg-pink-100 text-rose-900 p-5 lg:fixed lg:w-64 lg:h-screen">
            <h2 class="text-2xl font-bold mb-8">Flora🌺Desk</h2>
            <nav class="flex flex-col gap-4">
                <a href="#dashboard">🌺 Tableau de bord</a>
                <a href="#weather">🌺 Meteo agricole</a>
                <a href="#inventory">🌺 Inventaire</a>
                <a href="#plant-form">🌺 Ajouter une plante</a>
            </nav>
        </div>`;}
export function creeheader() {
    document.getElementById("header").innerHTML = `
        <h1 class="text-3xl font-bold text-rose-900 text-center mb-6">
           🌺 Tableau de bord
        </h1>`;}
export function creerdashboard() {
    document.getElementById("dashboard").innerHTML = `
        <div class="grid sm:grid-cols-3 gap-4 mb-6">
            <article class="bg-white p-5 rounded-lg border ">
                <h2>Total références</h2>
                <p id="total-references" class="text-2xl font-bold text-rose-700">0</p>
            </article>
            <article class="bg-white p-5 rounded-lg border ">
                <h2>Quantité en stock</h2>
                <p id="total-stock" class="text-2xl font-bold text-rose-700">0</p>
            </article>
            <article class="bg-white p-5 rounded-lg border ">
                <h2>Valeur du stock</h2>
                <p id="total-value" class="text-2xl font-bold text-rose-700">0 DH</p>
            </article>
        </div>`;}
export function filtrerecherchetri() {
    document.getElementById("filter-bar").innerHTML = `
        <h2 class="text-2xl font-bold text-rose-900 text-center mb-4">
           🌺 Inventaire des plantes
        </h2>
        <div class="grid md:grid-cols-3 gap-3 mb-5">
            <input id="search" type="search"
                   class="bg-white border rounded p-3">
            <select id="category-filter"
                    class="bg-white border rounded p-3">
                <option value="">Toutes les catégories</option>
                <option>Aromatique</option>
                <option>Plante ornementale</option>
                <option>Arbre fruitier</option>
                <option>Succulente</option>
                <option>Plante d'interieur</option>
            </select>
            <select id="sort"
                    class="bg-white border rounded p-3">
                <option >Nom A-Z</option>
                <option >Nom Z-A</option>
                <option >Prix croissant</option>
                <option >Prix decroissant</option>
                <option>Stock croissant</option>
                <option>Stock decroissant</option>

            </select>

        </div>
    `;
}

export function creermeteo() {
    document.getElementById("weather").innerHTML = `
        <div class="bg-white p-5 rounded-lg mb-6 border">

            <h2 class="text-xl font-bold text-rose-900 mb-4">
                Meteo
            </h2>

            <form id="weather-form" class="flex flex-wrap gap-2 mb-4">

                <input id="city" type="text"
                       class="bg-white border rounded p-2" required>

                <button
                        class="bg-rose-700 text-white rounded px-4 py-2">
                    Rechercher
                </button>

            </form>
            <p id="weather-status"></p>

            <div class="grid sm:grid-cols-3 gap-3">
                <p>Temperature : <span id="temperature"></span></p>
                <p>Vent : <span id="Vent"></span></p>
                <p>Pluie : <span id="Pluie"></span></p>
            </div>
            <p id="weather-advice" class="mt-4"></p>

        </div>
    `;
}

export function calculerKPIs(plants) {
    const quantite = plants.reduce((t, plant) => t + plant.quantity, 0);

    const valeur = plants.reduce((t, plant) => t + plant.quantity * plant.price, 0);

    document.getElementById("total-references").textContent = plants.length;
    document.getElementById("total-stock").textContent = quantite;
    document.getElementById("total-value").textContent = valeur + " DH";
}

export function creerfooter() {
    document.getElementById("footer").innerHTML = `
        <p class="text-center text-rose-900 py-6">
            Flora🌺Desk © 2026
        </p>
    `;
}
