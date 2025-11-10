// ===== WEATHER USING OPEN-METEO API (7-Day Forecast + Search) =====

document.addEventListener("DOMContentLoaded", () => {
  const weatherDiv = document.querySelector("#weather .content");

  // Fetch coordinates from city name (using Open-Meteo's Geocoding API)
  async function getCoordinates(city) {
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
    const data = await res.json();
    if (data.results && data.results.length > 0) {
      const { latitude, longitude, name, country } = data.results[0];
      return { latitude, longitude, name, country };
    } else {
      throw new Error("City not found");
    }
  }

  // Fetch weather for given coordinates
  async function fetchWeather(latitude = 52.52, longitude = 13.41, locationName = "Berlin") {
    weatherDiv.textContent = "Loading weather...";

    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
      `&daily=temperature_2m_max,temperature_2m_min,weathercode&current_weather=true&timezone=auto`;

    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Network response was not ok");
      const data = await res.json();

      const current = data.current_weather;
      const daily = data.daily;

      const icon = getWeatherIcon(current.weathercode);
      const localTime = new Date(current.time).toLocaleString();

      // Build 7-day forecast
      let forecastHTML = "<ul>";
      for (let i = 0; i < daily.time.length; i++) {
        const date = new Date(daily.time[i]);
        const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
        const min = daily.temperature_2m_min[i];
        const max = daily.temperature_2m_max[i];
        const code = daily.weathercode[i];
        const dayIcon = getWeatherIcon(code);
        forecastHTML += `<li>${dayName}: ${dayIcon} ${min}°C - ${max}°C</li>`;
      }
      forecastHTML += "</ul>";

      weatherDiv.innerHTML = `
        <strong>📍 ${locationName}</strong><br>
        ${icon} <strong>${current.temperature}°C</strong><br>
        💨 Wind: ${current.windspeed} km/h<br>
        ⏰ Time: ${localTime}<br><br>
        <h4>7-Day Forecast</h4>
        ${forecastHTML}
      `;
    } catch (error) {
      console.error("Error fetching weather:", error);
      weatherDiv.textContent = "Error fetching weather data.";
    }
  }

  // Simple weather icon mapping
  function getWeatherIcon(code) {
    if ([0].includes(code)) return "☀️ Clear";
    if ([1, 2].includes(code)) return "🌤️ Partly Cloudy";
    if ([3].includes(code)) return "☁️ Cloudy";
    if ([45, 48].includes(code)) return "🌫️ Fog";
    if ([51, 53, 55, 56, 57].includes(code)) return "🌦️ Drizzle";
    if ([61, 63, 65, 66, 67].includes(code)) return "🌧️ Rain";
    if ([71, 73, 75, 77, 85, 86].includes(code)) return "❄️ Snow";
    if ([80, 81, 82].includes(code)) return "🌧️ Showers";
    if ([95, 96, 99].includes(code)) return "⛈️ Thunderstorm";
    return "🌍";
  }

  // Handle search input
  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.placeholder = "Enter city name...";
  searchInput.style = "width: 90%; padding: 8px; margin-top: 10px;";
  weatherDiv.before(searchInput);

  searchInput.addEventListener("keypress", async (e) => {
    if (e.key === "Enter" && searchInput.value.trim() !== "") {
      try {
        const city = searchInput.value.trim();
        const { latitude, longitude, name, country } = await getCoordinates(city);
        fetchWeather(latitude, longitude, `${name}, ${country}`);
      } catch {
        weatherDiv.textContent = "City not found.";
      }
    }
  });

  // Default load: get user location, fallback to London
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      pos => fetchWeather(pos.coords.latitude, pos.coords.longitude, "Your Location"),
      () => fetchWeather(51.51, -0.13, "London, UK")
    );
  } else {
    fetchWeather(51.51, -0.13, "London, UK");
  }
});
