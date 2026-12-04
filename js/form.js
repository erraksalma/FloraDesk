import { save } from "./localstorage.js";
import { calculerKPIs } from "./render.js";

export function creerform() {
    document.getElementById("plant-form").innerHTML = `

        <button id="ouvrir-modal" type="button"
            class="bg-rose-900 text-white p-2 rounded">
             Ajouter une plante
        </button>

        <div id="modal" class="hidden fixed inset-0 z-50 bg-black/50 items-center justify-center p-4">
            <div role="dialog" aria-modal="true" aria-labelledby="titre-modal"
                class="bg-white p-4 rounded w-full max-w-2xl max-h-[90vh] overflow-y-auto overscroll-contain">

            <div class="flex justify-between items-center mb-4">

                <h2 id="titre-modal"
                    class="text-xl font-bold text-rose-900">
                    Ajouter une plante
                </h2>

                <button id="fermer" type="button" aria-label="Fermer la modale"
                    class="text-2xl">
                    X
                </button>

            </div>

            <form id="form-ajout" novalidate
                class="grid grid-cols-1 md:grid-cols-2 gap-3">

                <div>
                    <label for="name">Nom de  plante</label>
                    <input id="name" type="text" required
                        placeholder="Nom de la plante"
                        aria-describedby="error-name"
                        class="w-full border rounded p-2">
                    <p id="error-name" aria-live="polite"
                        class="text-red-600 text-sm"></p>
                </div>

                <div>
                    <label for="scientificname">Nom scientifiqe</label>
                    <input id="scientificname" type="text"
                        placeholder="Nom scientifique"
                        aria-describedby="error-scientificname"
                        class="w-full border rounded p-2">
                    <p id="error-scientificname" aria-live="polite"
                        class="text-red-600 text-sm"></p>
                </div>

                <div>
                    <label for="category">Categorie</label>
                    <select id="category" required
                        aria-describedby="error-category"
                        class="w-full border rounded p-2">

                        <option value="">Categorie</option>
                        <option>Aromatique</option>
                        <option>Plante ornementale</option>
                        <option>Arbre fruitier</option>
                        <option>Succulente</option>
                        <option>Plante d'intérieur</option>

                    </select>

                    <p id="error-category" aria-live="polite"
                        class="text-red-600 text-sm"></p>
                </div>

                <div>
                    <label for="exposition">Exposition</label>
                    <select id="exposition" required
                        aria-describedby="error-exposition"
                        class="w-full border rounded p-2">

                        <option value="">Exposition</option>
                        <option>Plein soleil</option>
                        <option>Mi-ombre</option>
                        <option>Ombre</option>
                        <option>Lumière indirecte</option>

                    </select>

                    <p id="error-exposition" aria-live="polite"
                        class="text-red-600 text-sm"></p>
                </div>

                <div>
                    <label for="watering">Arrosage</label>
                    <select id="watering" required
                        aria-describedby="error-watering"
                        class="w-full border rounded p-2">

                        <option value="">Arrosage</option>
                        <option>Faible</option>
                        <option>Modéré</option>
                        <option>Fréquent</option>

                    </select>

                    <p id="error-watering" aria-live="polite"
                        class="text-red-600 text-sm"></p>
                </div>

                <div>
                    <label for="quantity">Quantite</label>
                    <input id="quantity" type="text"
                        inputmode="numeric" required
                        placeholder="Quantite"
                        aria-describedby="error-quantity"
                        class="w-full border rounded p-2">

                    <p id="error-quantity" aria-live="polite"
                        class="text-red-600 text-sm"></p>
                </div>

                <div>
                    <label for="price">Prix DH</label>
                    <input id="price" type="text"
                        inputmode="decimal" required
                        placeholder="Prix  DH"
                        aria-describedby="error-price"
                        class="w-full border rounded p-2">

                    <p id="error-price" aria-live="polite"
                        class="text-red-600 text-sm"></p>
                </div>

                <div>
                    <label for="image">URL de image</label>
                    <input id="image" type="url"
                        placeholder="URL de image"
                        aria-describedby="error-image"
                        class="w-full border rounded p-2">

                    <p id="error-image" aria-live="polite"
                        class="text-red-600 text-sm"></p>
                </div>

                <button id="btn-submit" type="submit"
                    class="bg-red-500 text-white p-2 rounded md:col-span-2">
                    Ajouter la plante
                </button>

                <button id="annuler" type="button"
                    class="bg-green-500 p-2 rounded md:col-span-2">
                    Annuler
                </button>

            </form>

            </div>
        </div>
    `;
}
// regex
function valider(champ) {
    const valeur = champ.value.trim();
    let erreur = "";
    const regnom = /^[\p{L}\p{M}][\p{L}\p{M} .’'-]*$/u;
    const regprice = /^\d+([.,]\d{1,2})?$/;
    const regquatiti = /^\d+$/;
    const regimg = /^https?:\/\/[^\s"'<>]+$/i;
    switch (champ.id) {
        case "name":
            if (!regnom.test(valeur)) {
                erreur = "Le nom doit contenir des lettres";
            }
            break;
        case "scientificname":
            if (valeur !== "" && !regnom.test(valeur)) {
                erreur = "Nom scientifique invalide";
            }
            break;
        case "price":
            if (!regprice.test(valeur) ||
                Number(valeur.replace(",", ".")) <= 0 ||
                !Number.isFinite(Number(valeur.replace(",", ".")))) {

                erreur = "Le prix doit être positif";
            }
            break;
        case "quantity":
            if (!regquatiti.test(valeur) ||
                !Number.isSafeInteger(Number(valeur))) {
                erreur = "La quantité doit être un entier positif ou nul";
            }
            break;
        case "category":
        case "exposition":
        case "watering":
            if (valeur === "") {
                erreur = "Veuillez sélectionner une option";
            }
            break;
        case "image":
            if (valeur !== "" &&
                (!regimg.test(valeur) || champ.validity.typeMismatch)) {

                erreur = "URL invalide";
            }
            break;
    }
    document.getElementById("error-" + champ.id).textContent = erreur;
    champ.classList.toggle("border-red-500", erreur !== "");
    champ.setAttribute("aria-invalid", erreur !== "");
    return erreur === "";
}
// add mod  sup
export function ajouterplante(plants, afficher) {
    const form = document.getElementById("form-ajout");
    const modal = document.getElementById("modal");
    const titre = document.getElementById("titre-modal");
    const btn = document.getElementById("btn-submit");
    const champs = form.querySelectorAll("input, select");
    let idmod = null;
    let elements = [];
    let focusav;
    let scrolav;
    let sckrolhtml;
    document.body.appendChild(modal);
    function ouvrir() {
        focusav = document.activeElement;
        scrolav = document.body.style.overflow;
        sckrolhtml = document.documentElement.style.overflow;
        modal.classList.remove("hidden");
        modal.classList.add("flex");
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";
        elements = Array.from(document.body.children).filter(e =>
            e !== modal && !e.inert
        );
        elements.forEach(e => e.inert = true);
        document.getElementById("name").focus();
    }
    function fermer() {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
        document.body.style.overflow = scrolav;
        document.documentElement.style.overflow = sckrolhtml;
        elements.forEach(e => e.inert = false);
        elements = [];
        if (focusav && focusav.isConnected) {
            focusav.focus();
        } else {
            document.getElementById("ouvrir-modal").focus();
        }
    }
    modal.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            vider();
            idmod = null;
            fermer();
        }
        if (e.key === "Tab") {
            const boutons = modal.querySelectorAll("button, input, select");
            const premier = boutons[0];
            const dernier = boutons[boutons.length - 1];

            if (e.shiftKey && document.activeElement === premier) {
                e.preventDefault();
                dernier.focus();
            } else if (!e.shiftKey && document.activeElement === dernier) {
                e.preventDefault();
                premier.focus();
            }
        }
    });
    // Vider le formulaire
    function vider() {
        form.reset();
        champs.forEach(champ => {
            document.getElementById("error-" + champ.id).textContent = "";
            champ.classList.remove("border-red-500");
            champ.removeAttribute("aria-invalid");
        });
    }
    // Ouvrir la modale pour ajouter
    document.getElementById("ouvrir-modal").onclick = () => {
        vider();
        idmod = null;
        titre.textContent = "Ajouter une plante";
        btn.textContent = "Ajouter la plante";
        ouvrir();
    };
    // close modale  X
    document.getElementById("fermer").onclick = () => {
        vider();
        idmod = null;
        fermer();
    };
    // annuler
    document.getElementById("annuler").onclick = () => {
        vider();
    };
    // validation 
    champs.forEach(champ => {
        const event = champ.tagName === "SELECT" ? "change" : "input";
        champ.addEventListener(event, () => {
            valider(champ);
        });
    });
    // Modif et supp
    document.getElementById("list").addEventListener("click", (e) => {
        const supprimer = e.target.closest(".supprimer");
        // Suppr
        if (supprimer) {
            const index = plants.findIndex(p =>
                String(p.id) === supprimer.dataset.id
            );
            if (index === -1) return;
            const choix = confirm(
                "Voulez-vous supprimer " + plants[index].name + " ?"
            );
            if (choix) {
                plants.splice(index, 1);
                save(plants);
                afficher();
                calculerKPIs(plants);
                alert("plante supprime avec suces");
            }
            return;
        }
        // Modif
        const modifier = e.target.closest(".modifier");
        if (!modifier) return;
        const plante = plants.find(p =>
            String(p.id) === modifier.dataset.id
        );
        if (!plante) return;
        vider();
        idmod = plante.id;
        document.getElementById("name").value = plante.name;
        document.getElementById("scientificname").value =
            plante.scientificName || "";
        document.getElementById("category").value = plante.category;
        document.getElementById("exposition").value = plante.exposition;
        document.getElementById("watering").value = plante.watering;
        document.getElementById("quantity").value = plante.quantity;
        document.getElementById("price").value = plante.price;
        document.getElementById("image").value = plante.image || "";
        titre.textContent = "Modifier une plante";
        btn.textContent = "Enregistrer la modification";
        ouvrir();
    });
    // save
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let valide = true;
        champs.forEach(champ => {
            if (!valider(champ)) {
                valide = false;
            }
        });
        if (!valide) return;
        const plante = {
            id: "plt-" + Date.now(),
            name: document.getElementById("name").value.trim(),
            scientificName: document.getElementById("scientificname").value.trim(),
            category: document.getElementById("category").value,
            exposition: document.getElementById("exposition").value,
            watering: document.getElementById("watering").value,
            quantity: Number(document.getElementById("quantity").value),
            price: Number(document.getElementById("price").value.replace(",", ".")),
            image: document.getElementById("image").value.trim()
        };
        let message = "";
        // add plante
        if (idmod === null) {
            plants.push(plante);
            message = "plante ajoute avec suces";
        } else {
            // update plante
            const index = plants.findIndex(p => p.id === idmod);
            if (index === -1) return;
            plante.id = idmod;
            plants[index] = { ...plants[index], ...plante };
            message = "plante modifie avec suces !";
        }
        save(plants);
        vider();
        idmod = null;
        fermer();
        afficher();
        calculerKPIs(plants);
        alert(message);});}