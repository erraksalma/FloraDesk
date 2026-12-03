import { creercarte } from "./plants.js";
export function rechercher(plants){
  const search= document.getElementById("search");
  search.addEventListener("input",()=>{
    const texte= search.value.toLowerCase();
    const result = plants.filter(plant=>plant.name.toLowerCase().includes(texte));
    creercarte(result);
  });
}
export function filtrer(plants) {

    const category = document.getElementById("category-filter");

    category.addEventListener("change", () => {

        const valeur = category.value;

        if (valeur === "") {
            creercarte(plants);
        } else {
            const result = plants.filter(plant =>
                plant.category === valeur
            );

            creercarte(result);
        }
    });
}
export function trier(plants){
    const sort= document.getElementById("sort");
    sort.addEventListener("change",()=>{
        let result=[...plants];
        switch(sort.value){
            case "NOM A-Z": result.sort((a,b) => a.name.localeCompare(b.name));
            break;

            case "NOM Z-A": result.sort((a,b) => b.name.localeCompare(a.name));
            break;
             case "Prix croissant":
                result.sort((a, b) => a.price - b.price);
                break;

            case "Prix decroissant":
                result.sort((a, b) => b.price - a.price);
                break;

            case "Stock croissant":
                result.sort((a, b) => a.quantity - b.quantity);
                break;

            case "Stock decroissant":
                result.sort((a, b) => b.quantity - a.quantity);
                break;
        }creercarte(result);
    })
}