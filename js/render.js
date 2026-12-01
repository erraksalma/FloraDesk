// Sidebar
export function renderSidebar() {
    const sidebar = document.getElementById("sidebar");
    sidebar.className = "bg-pink-100 text-rose-900 p-5 lg:fixed lg:w-64 lg:h-screen";
    sidebar.innerHTML = `
        <h2 class="text-2xl font-bold mb-8">Flora🌺Desk</h2>
        <nav class="flex flex-col gap-4">
            <a href="#dashboard">Tableau de bord</a>
            <a href="#weather">Météo agricole</a>
            <a href="#inventory">Inventaire</a>
            <a href="#plant-form">Ajouter une plante</a>
        </nav>`;}
// Header
export function renderHeader() {
    document.getElementById("header").innerHTML = `
        <h1 class="text-3xl font-bold text-rose-900 mb-6">
            Tableau de bord
        </h1>`;}
// dashboard
export function renderDashboard() {
    document.getElementById("dashboard").innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <article class="bg-white p-5 rounded-lg border ">
                <h2>Total références</h2>
                <p id="total-references" class="text-3xl font-bold text-rose-700">
                    0
                </p>
            </article>
            <article class="bg-white p-5 rounded-lg border ">
                <h2>Quantité en stock</h2>
                <p id="total-stock" class="text-3xl font-bold text-rose-700">
                    0
                </p>
            </article>
            <article class="bg-white p-5 rounded-lg border ">
                <h2>Valeur du stock</h2>
                <p id="total-value" class="text-3xl font-bold text-rose-700">
                    0 DH
                </p>
            </article>
        </div>`;}
// recherche filtre  tri
export function renderFilterBar() {
    document.getElementById("filter-bar").innerHTML = `
        <h2 class="text-2xl font-bold text-rose-900 mb-4">
            Inventaire des plantes
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
            <label for="search" class="sr-only">Rechercher</label>
            <input id="search" type="search"
                   class="bg-white border  rounded p-3">
            <label for="category-filter" class="sr-only">Catégorie</label>
            <select id="category-filter"
                    class="bg-white border  rounded p-3">
                <option value="">Toutes les catégories</option>
                <option>Aromatique</option>
                <option>Plante ornementale</option>
                <option>Arbre fruitier</option>
                <option>Succulente</option>
                <option>Plante d'intérieur</option>
            </select>
            <label for="sort" class="sr-only">Trier</label>
            <select id="sort"
                    class="bg-white border  rounded p-3">
                <option value="name-asc">Nom A-Z</option>
                <option value="name-desc">Nom Z-A</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
                <option value="quantity-asc">Stock croissant</option>
                <option value="quantity-desc">Stock décroissant</option>
            </select>
        </div>`;}
export function renderFooter() {
    document.getElementById("footer").innerHTML = `
        <p class="text-center text-rose-800 text-sm py-6">
            Flora🌺Desk © 2026
        </p>
    `;
}
