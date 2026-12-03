import { pagination } from "./paginationn.js";

export function filtrage(plants) {

    const search = document.getElementById("search");
    const category = document.getElementById("category-filter");
    const sort = document.getElementById("sort");

    const categories = [...new Set(plants.map(p => p.category))];

    category.innerHTML = '<option value="">Toutes les catégories</option>';

    categories.forEach(cat => {
        category.add(new Option(cat, cat));
    });

    function afficher() {

        let result = [...plants];
        const texte = search.value.toLowerCase().trim();

        // Recherche
        result = result.filter(p =>
            p.name.toLowerCase().startsWith(texte) ||
            (p.scientificName || "").toLowerCase().startsWith(texte)
        );

        // Filtre
        if (category.value !== "") {
            result = result.filter(p =>
                p.category === category.value
            );
        }

        // Tri
        switch (sort.value) {

            case "az":
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;

            case "za":
                result.sort((a, b) => b.name.localeCompare(a.name));
                break;

            case "prix-asc":
                result.sort((a, b) => a.price - b.price);
                break;

            case "prix-desc":
                result.sort((a, b) => b.price - a.price);
                break;

            case "stock-asc":
                result.sort((a, b) => a.quantity - b.quantity);
                break;

            case "stock-desc":
                result.sort((a, b) => b.quantity - a.quantity);
                break;
        }

        pagination(result, true);
    }

    search.addEventListener("input", afficher);
    category.addEventListener("change", afficher);
    sort.addEventListener("change", afficher);
}