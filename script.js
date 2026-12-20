
console.log("SkyCast JavaScript is connected!");
const API_KEY = "5b0f8757b50d24dc7628331038012bc6";

async function getWeather() {

    const cityInput = document.getElementById("cityInput");
    const city = cityInput.value.trim();
    const error = document.getElementById("error");

    if (!city) {
        error.innerText = "Please enter a city name!";
        return;
    }

    error.innerText = "Loading weather...";

    try {

        // Step 1: Get city coordinates
        const geoURL =
            `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`;

        const geoResponse = await fetch(geoURL);
        const geoData = await geoResponse.json();

        if (!geoResponse.ok) {
            throw new Error(geoData.message || "Location error");
        }

        if (geoData.length === 0) {
            throw new Error("City not found!");
        }

        const { lat, lon, name, country } = geoData[0];

        // Step 2: Get current weather
        const weatherURL =
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

        const response = await fetch(weatherURL);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Weather unavailable");
        }

        // Step 3: Display weather
        document.getElementById("city").innerText =
            `${name}, ${country}`;

        document.getElementById("temp").innerText =
            Math.round(data.main.temp) + "°C";

        document.getElementById("description").innerText =
            data.weather[0].description;

        document.getElementById("humidity").innerText =
            data.main.humidity + "%";

        document.getElementById("wind").innerText =
            (data.wind.speed * 3.6).toFixed(1) + " km/h";

        document.getElementById("pressure").innerText =
            data.main.pressure + " hPa";

        document.getElementById("feels").innerText =
            Math.round(data.main.feels_like) + "°C";

        document.getElementById("icon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        error.innerText = "";

    } catch (err) {

        error.innerText = err.message;

    }
}

// Load Delhi weather and activate Enter key
window.addEventListener("DOMContentLoaded", () => {

    document.getElementById("cityInput").value = "Delhi";

    document.getElementById("cityInput")
        .addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                getWeather();
            }
        });

    getWeather();

});
