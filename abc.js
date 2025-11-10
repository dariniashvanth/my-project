$(document).ready(function() {
    const apiKey = "a804b11916934e27ace6b4cefb80c9c8"; 
    const apiUrl = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`;

    // === News Carousel ===
    $.getJSON(apiUrl, function(data) {
        const articles = data.articles;
        if (articles.length === 0) return;

        articles.forEach((article, index) => {
            if(article.urlToImage){
                const slide = $(`
                    <div class="carousel-slide ${index===0?'active':''}" style="background-image:url('${article.urlToImage}')">
                        <div class="carousel-caption">${article.title}</div>
                    </div>
                `);
                $('.carousel-wrapper').append(slide);
            }
        });

        let currentIndex = 0;
        const slides = $('.carousel-slide');
        const totalSlides = slides.length;

        function showSlide(index){
            slides.removeClass('active');
            slides.eq(index).addClass('active');
            currentIndex = index;
        }

        let autoSlide = setInterval(()=>showSlide((currentIndex+1)%totalSlides),5000);

        $('.next').click(function(){
            showSlide((currentIndex+1)%totalSlides);
            clearInterval(autoSlide);
            autoSlide = setInterval(()=>showSlide((currentIndex+1)%totalSlides),5000);
        });

        $('.prev').click(function(){
            showSlide((currentIndex-1+totalSlides)%totalSlides);
            clearInterval(autoSlide);
            autoSlide = setInterval(()=>showSlide((currentIndex+1)%totalSlides),5000);
        });

    }).fail(function(){
        $('.carousel-wrapper').html('<p style="color:white;text-align:center;padding:20px;">Failed to load news.</p>');
    });

    // === Weather App ===
    const cityInput = document.getElementById("cityInput");
    const currentTemp = document.getElementById("currentTemp");
    const currentIcon = document.getElementById("currentIcon");
    const weatherTip = document.getElementById("weatherTip");
    const locationName = document.getElementById("locationName");
    const forecastCards = document.getElementById("forecastCards");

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

    async function getCoordinates(city){
        const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
        const data = await res.json();
        if(data.results && data.results.length>0){
            const {latitude, longitude, name, country} = data.results[0];
            return {latitude, longitude, name, country};
        }
        throw new Error("City not found");
    }

    async function fetchWeather(lat, lon, city){
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,weathercode&current_weather=true&timezone=auto`;
        const res = await fetch(url);
        const data = await res.json();

        const current = data.current_weather;
        currentTemp.textContent = `${current.temperature}°C`;
        currentIcon.textContent = getWeatherIcon(current.weathercode);
        weatherTip.textContent = "Check daily forecast below!";
        locationName.textContent = city;

        // === Show only one temperature (max) per day ===
        forecastCards.innerHTML = "";
        for (let i = 0; i < data.daily.time.length; i++) {
            const date = new Date(data.daily.time[i]);
            const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
            const icon = getWeatherIcon(data.daily.weathercode[i]);
            const temp = data.daily.temperature_2m_max[i]; // using only max temp

            const card = document.createElement("div");
            card.className = "forecast-card";
            card.innerHTML = `
                <div class="day">${dayName}</div>
                <div class="icon">${icon}</div>
                <div class="temp-range">${temp}°C</div>
            `;
            forecastCards.appendChild(card);
        }
    }

    cityInput.addEventListener("keypress",async (e)=>{
        if(e.key==="Enter" && cityInput.value.trim()!==""){
            try{
                const city = cityInput.value.trim();
                const {latitude, longitude, name, country} = await getCoordinates(city);
                fetchWeather(latitude, longitude, `${name}, ${country}`);
            }catch{
                alert("City not found!");
            }
        }
    });

    if(navigator.geolocation){
        navigator.geolocation.getCurrentPosition(
            pos=>fetchWeather(pos.coords.latitude,pos.coords.longitude,"Your Location"),
            ()=>fetchWeather(51.51,-0.13,"London, UK")
        );
    }else{
        fetchWeather(51.51,-0.13,"London, UK");
    }
});
