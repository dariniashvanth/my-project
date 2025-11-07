// Insert your own API keys below 👇
const WEATHER_API_KEY = "http://api.openweathermap.org/data/2.5/forecast?id=524901&appid={API key}";
const NEWS_API_KEY = "https://newsapi.org/register";
const SPOONACULAR_API_KEY = "https://spoonacular.com/food-api?utm_source";
const OMDB_API_KEY = "https://www.omdbapi.com/apikey.aspx?utm_source";

document.addEventListener("DOMContentLoaded", () => {
  // ===== 1. WEATHER =====
  function fetchWeather() {
    const weatherDiv = document.querySelector("#weather .content");
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=London&appid=${WEATHER_API_KEY}&units=metric`)
      .then(res => res.json())
      .then(data => {
        weatherDiv.innerHTML = `
          <strong>${data.name}</strong><br>
          🌡️ ${data.main.temp}°C <br>
          ☁️ ${data.weather[0].description}
        `;
      })
      .catch(() => (weatherDiv.textContent = "Error fetching weather"));
  }
  fetchWeather();

  // ===== 2. CURRENCY =====
  const fromCurrency = document.getElementById("fromCurrency");
  const toCurrency = document.getElementById("toCurrency");
  const convertBtn = document.getElementById("convertBtn");
  const conversionResult = document.getElementById("conversionResult");

  function fetchCurrencies() {
    fetch("https://api.exchangerate.host/latest")
      .then(res => res.json())
      .then(data => {
        const currencies = Object.keys(data.rates);
        currencies.forEach(cur => {
          fromCurrency.innerHTML += `<option value="${cur}">${cur}</option>`;
          toCurrency.innerHTML += `<option value="${cur}">${cur}</option>`;
        });
      });
  }
  fetchCurrencies();

  convertBtn.addEventListener("click", () => {
    const amount = document.getElementById("amount").value;
    const from = fromCurrency.value;
    const to = toCurrency.value;
    fetch(`https://api.exchangerate.host/convert?from=${from}&to=${to}&amount=${amount}`)
      .then(res => res.json())
      .then(data => {
        conversionResult.textContent = `${amount} ${from} = ${data.result.toFixed(2)} ${to}`;
      });
  });

  // ===== 3. NEWS =====
  function fetchNews(query = "") {
    const newsList = document.getElementById("newsList");
    let url = query
      ? `https://newsapi.org/v2/everything?q=${query}&language=en&apiKey=${NEWS_API_KEY}`
      : `https://newsapi.org/v2/top-headlines?country=us&apiKey=${NEWS_API_KEY}`;
    fetch(url)
      .then(res => res.json())
      .then(data => {
        newsList.innerHTML = "";
        data.articles.slice(0, 5).forEach(article => {
          const li = document.createElement("li");
          li.innerHTML = `<a href="${article.url}" target="_blank">${article.title}</a>`;
          newsList.appendChild(li);
        });
      })
      .catch(() => (newsList.textContent = "Error fetching news"));
  }
  fetchNews();

  // ===== 4. QUOTE =====
  function fetchQuote() {
    const quoteText = document.getElementById("quoteText");
    fetch("https://api.quotable.io/random")
      .then(res => res.json())
      .then(data => {
        quoteText.textContent = `"${data.content}" — ${data.author}`;
      })
      .catch(() => (quoteText.textContent = "Error fetching quote"));
  }
  fetchQuote();

  // ===== 5. RECIPES =====
  const recipeBtn = document.getElementById("recipeBtn");
  recipeBtn.addEventListener("click", () => {
    const query = document.getElementById("recipeSearch").value;
    const recipeList = document.getElementById("recipeList");
    fetch(`https://api.spoonacular.com/recipes/complexSearch?query=${query}&number=5&apiKey=${SPOONACULAR_API_KEY}`)
      .then(res => res.json())
      .then(data => {
        recipeList.innerHTML = "";
        data.results.forEach(recipe => {
          const li = document.createElement("li");
          li.textContent = recipe.title;
          recipeList.appendChild(li);
        });
      })
      .catch(() => (recipeList.textContent = "Error fetching recipes"));
  });

  // ===== 6. SPORTS ===== (example placeholder)
  function fetchSports() {
    const sportsList = document.getElementById("sportsList");
    const dummyScores = [
      "Team A 2 - 1 Team B",
      "Team C 0 - 0 Team D",
      "Team E 3 - 2 Team F",
    ];
    sportsList.innerHTML = "";
    dummyScores.forEach(score => {
      const li = document.createElement("li");
      li.textContent = score;
      sportsList.appendChild(li);
    });
  }
  fetchSports();

  // ===== 7. MOVIES =====
  const movieBtn = document.getElementById("movieBtn");
  movieBtn.addEventListener("click", () => {
    const query = document.getElementById("movieSearch").value;
    fetchMovies(query);
  });

  function fetchMovies(query = "popular") {
    const movieList = document.getElementById("movieList");
    fetch(`https://www.omdbapi.com/?s=${query}&apikey=${OMDB_API_KEY}`)
      .then(res => res.json())
      .then(data => {
        movieList.innerHTML = "";
        if (data.Search) {
          data.Search.slice(0, 5).forEach(movie => {
            const li = document.createElement("li");
            li.textContent = `${movie.Title} (${movie.Year})`;
            movieList.appendChild(li);
          });
        } else {
          movieList.textContent = "No movies found.";
        }
      })
      .catch(() => (movieList.textContent = "Error fetching movies"));
  }
  fetchMovies();

  // ===== 8. GLOBAL SEARCH =====
  const globalSearch = document.getElementById("globalSearch");
  globalSearch.addEventListener("keypress", e => {
    if (e.key === "Enter") {
      const q = e.target.value.trim();
      if (!q) return;
      fetchNews(q);
      fetchMovies(q);
      const recipeSearchInput = document.getElementById("recipeSearch");
      recipeSearchInput.value = q;
      recipeBtn.click();
    }
  });
});
