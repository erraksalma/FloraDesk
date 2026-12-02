async function Meteodata(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();
        return data;
    } catch (err) {
        console.log("erreur de chargement de data", err);
        return [];
    }
}
const data = await Meteodata('https://api.open-meteo.com/v1/forecast?latitude=34.0132,32.2463,35.1681,32.2994,33.5883,30.4202,31.6342,33.8935&longitude=-6.8326,-8.5294,-2.9335,-9.2372,-7.6114,-9.5982,-7.9999,-5.5473&current=temperature_2m,wind_speed_10m,rain,precipitation')


console.log(data)