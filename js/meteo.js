export async function meteo() {

    const url = "https://api.open-meteo.com/v1/forecast?latitude=34.0132,32.2463,35.1681,32.2994,33.5883,30.4202,31.6342,33.8935&longitude=-6.8326,-8.5294,-2.9335,-9.2372,-7.6114,-9.5982,-7.9999,-5.5473&current=temperature_2m,wind_speed_10m,rain,precipitation";

    const response = await fetch(url);
    const data = await response.json();

    const filterCity = document.getElementById("ville");
    const currentCity = document.getElementById("currentCity");
    const temp = document.getElementById("temp");
    const vent = document.getElementById("vent");
    const precipitation = document.getElementById("precipitations");

    filterCity.addEventListener("change", () => {

        const select = filterCity.selectedIndex;

        if (select === 0) {
            currentCity.textContent = "";
            temp.textContent = "";
            vent.textContent = "";
            precipitation.textContent = "";
            return;
        }

        const ville = data[select - 1];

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
    });
}