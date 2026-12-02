export function creerform() {
    document.getElementById("plant-form").innerHTML = `
     

            <h2 class="text-2xl font-bold text-rose-900 mb-6 mt-9 text-center">
                🌺 Ajouter une plante
            </h2>
   <div>
            <form id="form-ajout" class="grid grid-cols-1 md:grid-cols-2 gap-4">

                <input id="name" type="text"
                    placeholder="Nom de la plante"
                    class="bg-white border rounded p-3">

                <input id="scientificname" type="text"
                    placeholder="Nom scientifique"
                    class="bg-white border rounded p-3">

                <select id="category" class="bg-white border rounded p-3">
                    <option value="">Catégorie</option>
                    <option>Aromatique</option>
                    <option>Plante ornementale</option>
                    <option>Arbre fruitier</option>
                    <option>Succulente</option>
                    <option>Plante d'intérieur</option>
                </select>

                <select id="exposition" class="bg-white border rounded p-3">
                    <option value="">Exposition</option>
                    <option>Plein soleil</option>
                    <option>Mi-ombre</option>
                    <option>Ombre</option>
                    <option>Lumière indirecte</option>
                </select>

                <select id="watering" class="bg-white border rounded p-3">
                    <option value="">Arrosage</option>
                    <option>Faible</option>
                    <option>Modéré</option>
                    <option>Fréquent</option>
                </select>

                <input id="quantity" type="number"
                    placeholder="Quantité"
                    class="bg-white border rounded p-3">

                <input id="price" type="number" step="0.01"
                    placeholder="Prix enDH"
                    class="bg-white border rounded p-3">

                <input id="image" type="url"
                    placeholder="URL de l'image"
                    class="bg-white border rounded p-3">

                <button type="submit"
                    class="bg-rose-900  text-white p-3 rounded md:col-span-2">
                    Ajouter la plante
                </button>
                <button 
                    class="bg-red-200 text-black p-3 rounded md:col-span-2">
                    Annuler
                </button>

            </form>
        </div>
    `;
}