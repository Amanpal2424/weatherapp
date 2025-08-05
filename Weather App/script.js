const apiKey = "6f954221f8564daba9042004253006";
const apiUrl = "http://api.weatherapi.com/v1/current.json?key=" + apiKey + "&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");

const weatherIcon = document.querySelector(".weather-icon");
const temp = document.querySelector(".temp");
const city = document.querySelector(".city");
const humidity = document.querySelector(".humudity");
const wind = document.querySelector(".wind");

searchBtn.addEventListener("click", () => {
    const cityName = searchBox.value.trim();
    if (cityName !== "") {
        getWeather(cityName);
    }
});

async function getWeather(cityName) {
    try {
        const response = await fetch(apiUrl + cityName);
        const data = await response.json();

        city.innerHTML = data.location.name;
        temp.innerHTML = `${data.current.temp_c}°C`;
        humidity.innerHTML = `${data.current.humidity}%`;
        wind.innerHTML = `${data.current.wind_kph} km/h`;

        // Update weather icon based on condition
        const condition = data.current.condition.text.toLowerCase();
        if (condition.includes("rain")) {
            weatherIcon.src = "images/rain.png";
        } else if (condition.includes("cloud")) {
            weatherIcon.src = "images/cloud.png";
        } else if (condition.includes("sunny")) {
            weatherIcon.src = "images/sun.png";
        } else if (condition.includes("snow")) {
            weatherIcon.src = "images/snow.png";
        } else {
            weatherIcon.src = "images/weather.png"; // fallback icon
        }

    } catch (error) {
        alert("City not found or error fetching weather.");
        console.error(error);
    }
    
}
