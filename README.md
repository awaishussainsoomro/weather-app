# Weather App

A browser-based weather app that fetches real-time weather data for any city using the OpenWeatherMap API. Search for any city to see live temperature, humidity, wind speed, visibility, and more.

## Features

- Real-time weather data for any city worldwide
- Displays temperature, min/max temp, feels like, humidity, visibility, and wind speed
- Remembers your last searched city via localStorage
- Search by pressing Enter or clicking the Search button
- Last update time shown for each result
- Clean card-based UI with a responsive layout

## Tech Stack

- HTML5
- CSS3
- JavaScript (Vanilla)
- [OpenWeatherMap API](https://openweathermap.org/api) | free tier, no credit card required

## Demo

🔗 [Live Demo](https://awaishussainsoomro.github.io/weatherApp/)

> ⚠️ The live demo requires you to add your own API key (see Setup below).

## Screenshot

> Add a screenshot here:
> `![Weather App Screenshot](./screenshot.png)`

## Getting Started

### 1. Get a free API key
- Sign up at [openweathermap.org](https://openweathermap.org)
- Go to **API Keys** in your account dashboard
- Copy your default API key (it activates within a few minutes)

### 2. Clone the repository
```bash
git clone https://github.com/awaishussainsoomro/weatherApp.git
cd weatherApp
```

### 3. Add your API key
Open `script.js` and replace the placeholder on line 3:
```js
const apiKey = "YOUR_API_KEY_HERE"
```

### 4. Open in browser
- Double-click `index.html`, or
- Use the **Live Server** extension in VS Code

## How It Works

1. Type any city name into the search box
2. Press **Enter** or click **Search**
3. Live weather data loads instantly from OpenWeatherMap
4. Your last searched city is saved — it reloads automatically next visit

## Project Structure

```
weatherApp/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Future Improvements

- [ ] Add weather icons based on conditions (sunny, cloudy, rainy)
- [ ] Add a 5-day forecast section
- [ ] Add toggle between Celsius and Fahrenheit
- [ ] Add loading spinner while fetching data
- [ ] Improve error handling UI (replace alerts with inline messages)

## License

This project is open source and available under the [MIT License](LICENSE).
