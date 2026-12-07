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
                <h2>Total references</h2>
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

    <option value="">Toutes les categories</option>
    <option>Aromatique</option>
    <option>Plante ornementale</option>
    <option>Arbre fruitier</option>
    <option>Succulente</option>
    <option>Plante d'intérieur</option>

</select>
<select id="sort" class="bg-white border rounded p-3">
    <option value="">Trier par</option>

    <option value="az">Nom A-Z</option>
    <option value="za">Nom Z-A</option>

    <option value="prix-asc">Prix croissant</option>
    <option value="prix-desc">Prix décroissant</option>

    <option value="s+">Stock croissant</option>
    <option value="s-">Stock décroissant</option>

</select>

        </div>
    `;
}
export function creermeteo() {
    document.getElementById("weather").innerHTML = `
        <div class="bg-white p-5 rounded-lg mb-6 border">
            <h2 class="text-xl font-bold text-rose-900 text-center mb-4">
                Meteo agricole
            </h2>
            <label for="ville">Ville :</label>
            <select id="ville" class="border rounded p-2 mb-4">
                <option value="">Choisir une ville</option>
                <option>Rabat</option>
                <option>Youssoufia</option>
                <option>Nador</option>
                <option>Safi</option>
                <option>Casablanca</option>
                <option>Agadir</option>
                <option>Marrakech</option>
                <option>Meknès</option>
            </select>
            <div id="loader" class="hidden text-rose-900 mb-3"
                role="status">
                <span class="inline-block animate-spin">⟳</span>
                Chargement de meteo...
            </div>
            <p id="erreur-meteo" class="text-red-600 mb-3"
                role="alert"></p>
            <h3 id="currentCity" class="font-bold mb-4"></h3>
            <div class="grid sm:grid-cols-3 gap-3">
                <p>Temperature : <span id="temp"></span></p>
                <p>Vent : <span id="vent"></span></p>
                <p>Precipitation : <span id="precipitations"></span></p>

            </div>

            <p id="conseil" class="text-green-800 mt-4">
                Sélectionnez une ville pour obtenir un conseil.
            </p>

        </div>
    `;
}

export function calculerKPIs(plants) {
    let arr=plants.filter(e=>e.quantity > 0)
    console.log(arr)
    let quantite = arr.reduce((t, plant) => t + plant.quantity, 0);

    let valeur = arr.reduce((t, plant) => t +( plant.quantity * plant.price), 0);

    document.getElementById("total-references").textContent =arr.length;
    document.getElementById("total-stock").textContent = `${quantite}`
    document.getElementById("total-value").textContent = `${valeur} DH`
}

export function creerfooter() {
    document.getElementById("footer").innerHTML = `
        <p class="text-center text-rose-900 py-6">
            Flora🌺Desk © 2026
        </p>
    `;
}
