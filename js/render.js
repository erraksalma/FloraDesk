
// Sidebar
export function renderSidebar() {
    const sidebar = document.getElementById("sidebar");
    sidebar.className = "bg-pink-100  text-rose-900 p-5 lg:fixed lg:w-64 lg:h-screen";
    sidebar.innerHTML = `
        <h2 class="text-2xl font-bold mb-8">Flora🌺Desk</h2>
        <nav class="flex flex-col gap-4">
            <a href="#dashboard">Tableau de bord</a>
            <a href="#weather">Météo agricole</a>
            <a href="#inventory">Inventaire</a>
            <a href="#plant-form">Ajouter une plante</a>
        </nav>
    `;
}
// Header
export function renderHeader() {
    document.getElementById("header").innerHTML = `
        <h1 class="text-3xl font-bold text-rose-900 mb-6">
            Tableau de bord
        </h1>
    `;
}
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
        </div>
    `;
}

export function renderFooter() {
    document.getElementById("footer").innerHTML = `
        <p class="text-center text-rose-800 text-sm py-6">
            Flora🌺Desk © 2026
        </p>
    `;
}
