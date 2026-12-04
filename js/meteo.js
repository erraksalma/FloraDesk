export function meteo() {

    const latitudes = [
        34.0132, 32.2463, 35.1681, 32.2994,
        33.5883, 30.4202, 31.6342, 33.8935
    ];
    const longitudes = [
        -6.8326, -8.5294, -2.9335, -9.2372,
        -7.6114, -9.5982, -7.9999, -5.5473
    ];
    const filterCity = document.getElementById("ville");
    const currentCity = document.getElementById("currentCity");
    const temp = document.getElementById("temp");
    const vent = document.getElementById("vent");
    const precipitation = document.getElementById("precipitations");
    const conseil = document.getElementById("conseil");
    const loader = document.getElementById("loader");
    const erreur = document.getElementById("erreur-meteo");

    filterCity.addEventListener("change", async () => {

        const select = filterCity.selectedIndex;

        currentCity.textContent = "";
        temp.textContent = "";
        vent.textContent = "";
        precipitation.textContent = "";
        conseil.textContent = "";
        erreur.textContent = "";

        if (select === 0) return;

        const lat = latitudes[select - 1];
        const lon = longitudes[select - 1];

        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,rain,precipitation`;

        loader.classList.remove("hidden");
        filterCity.disabled = true;

        try {

            const response = await fetch(url, { cache: "no-store" });

            if (!response.ok) {
                throw new Error("Erreur API");
            }

            const ville = await response.json();

            currentCity.textContent = filterCity.value;

            temp.textContent =
                ville.current.temperature_2m +
                ville.current_units.temperature_2m;

            vent.textContent =
                ville.current.wind_speed_10m +
                ville.current_units.wind_speed_10m;

            precipitation.textContent =
                ville.current.precipitation +
                ville.current_units.precipitation;

            conseil.textContent = conseilMeteo(
                ville.current.temperature_2m,
                ville.current.rain,
                ville.current.wind_speed_10m
            );

        } catch (e) {

            erreur.textContent =
                "meteo indisponible";

        } finally {

            loader.classList.add("hidden");
            filterCity.disabled = false;
        }
    });
}

function conseilMeteo(temp, pluie, vent) {

    if (pluie > 0) {
        return "reduire l'arrosage extérieur";
    }
    else if (temp >= 30) {
        return "surveiller l'hydratation";
    }
    else if (vent >= 40) {
        return "protéger les plantes fragiles";
    }
    else if (temp <= 5) {
        return "protéger les plantes du froid";
    }
    else {
        return "Conditions favorables  vérifier l'humidite du sol avant l'arrosage";
    }
}