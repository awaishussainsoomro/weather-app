let cityInput = document.getElementById("cityInput");
let searchBtn = document.getElementById("searchBtn");

let city = document.querySelector(".city-name");
let temp = document.querySelector(".temp");
let descrip = document.querySelector(".descrip");
let min = document.querySelector(".min");
let max = document.querySelector(".max");
let humidityElement = document.querySelector(".humi");
let visib = document.querySelector(".visib");
let wind = document.querySelector(".wind");
let feelsLikeElement = document.querySelector(".fls-like");

const updateTime = document.querySelector(".update-time");



const savedCity = localStorage.getItem("cityName");

if (savedCity) {
    getWeather(savedCity);
}

async function getWeather(cityName) {
    try {
        const apiKey = "YOUR_API_KEY_HERE" // Replace with your free API key from https://openweathermap.org/api
        const url = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${cityName}&appid=${apiKey}`;

        const res = await fetch(url);
        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message);
        }

        const date = new Date(data.dt * 1000);
        updateTime.textContent = date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });

        displayWeather(data);
        localStorage.setItem("cityName", cityName);

    } catch (error) {
        alert(error.message);
    }
}

function displayWeather(data) {

    city.textContent = data.name
    temp.textContent = data.main.temp + "°C";
    descrip.textContent = data.weather[0].description
    min.textContent = data.main.temp_min + "°C";
    max.textContent = data.main.temp_max + "°C";
    humidityElement.textContent = data.main.humidity + "%";
    feelsLikeElement.textContent = data.main.feels_like + "°C";
    visib.textContent = `${data.visibility / 1000} km`;
    wind.textContent = `${(data.wind.speed * 3.6).toFixed(1)} km/h`;
}

cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        searchBtn.click();
    }
});

searchBtn.addEventListener("click", function () {
    let cityName = cityInput.value.trim();
    if (!cityName) {
        alert("Please enter a city name.");
        return;
    }

    getWeather(cityName);
});
