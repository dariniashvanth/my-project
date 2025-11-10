document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.getElementById("cityInput");
  const currentTemp = document.getElementById("currentTemp");
  const currentIcon = document.getElementById("currentIcon");
  const weatherTip = document.getElementById("weatherTip");
  const locationName = document.getElementById("locationName");
  const forecastCards = document.getElementById("forecastCards");

  // Weather icon mapping
  function getWeatherIcon(code) {
    if ([0].includes(code)) return "☀️";
    if ([1,2].includes(code)) return "🌤️";
    if ([3].includes(code)) return "☁️";
    if ([45,48].includes(code)) return "🌫️";
    if ([51,53,55,56,57].includes(code)) return "🌦️";
    if ([61,63,65,66,67].includes(code)) return "🌧️";
    if ([71,73,75,77,85,86].includes(code)) return "❄️";
    if ([80,81,82].includes(code)) return "🌧️";
    if ([95,96,99].includes(code)) return "⛈️";
    return "🌍";
  }

  // Get coordinates from city name
  async function getCoordinates(city) {
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
    const data = await res.json();
    if (data.results && data.results.length > 0) {
      const { latitude, longitude, name, country } = data.results[0];
      return { latitude, longitude, name, country };
    }
    throw new Error("City not found");
  }

  // Fetch weather
  async function fetchWeather(lat, lon, city) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,weathercode&current_weather=true&timezone=auto`;
    const res = await fetch(url);
    const data = await res.json();

    // Current weather
    const current = data.current_weather;
    currentTemp.textContent = `${current.temperature}°C`;
    currentIcon.textContent = getWeatherIcon(current.weathercode);
    weatherTip.textContent = "Check daily forecast below!";
    locationName.textContent = city;

    // 7-day forecast
    forecastCards.innerHTML = "";
    for (let i = 0; i < data.daily.time.length; i++) {
      const date = new Date(data.daily.time[i]);
      const dayName = date.toLocaleDateString("en-US",{weekday:"short"});
      const icon = getWeatherIcon(data.daily.weathercode[i]);
      const min = data.daily.temperature_2m_min[i];
      const max = data.daily.temperature_2m_max[i];

      const card = document.createElement("div");
      card.className = "forecast-card";
      card.innerHTML = `
        <div class="day">${dayName}</div>
        <div class="icon">${icon}</div>
        <div class="temp-range">${min}° / ${max}°</div>
      `;
      forecastCards.appendChild(card);
    }
  }

  // Handle city input
  cityInput.addEventListener("keypress", async (e) => {
    if (e.key === "Enter" && cityInput.value.trim() !== "") {
      try {
        const city = cityInput.value.trim();
        const { latitude, longitude, name, country } = await getCoordinates(city);
        fetchWeather(latitude, longitude, `${name}, ${country}`);
      } catch {
        alert("City not found!");
      }
    }
  });

  // Load default location (geolocation or fallback)
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      pos => fetchWeather(pos.coords.latitude, pos.coords.longitude, "Your Location"),
      () => fetchWeather(51.51, -0.13, "London, UK")
    );
  } else {
    fetchWeather(51.51, -0.13, "London, UK");
  }
});
