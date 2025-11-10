$(document).ready(function() {
    const apiKey = "a804b11916934e27ace6b4cefb80c9c8"; // Replace with your News API key
    const apiUrl = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`;

       $.getJSON(apiUrl, function(data) {
        const articles = data.articles;
        if (articles.length === 0) return;

        // Generate carousel slides
        articles.forEach((article, index) => {
            if(article.urlToImage){
                const slide = $(`
                    <div class="carousel-slide ${index === 0 ? 'active' : ''}" style="background-image: url('${article.urlToImage}');">
                        <div class="carousel-caption">${article.title}</div>
                    </div>
                `);
                $('.carousel-wrapper').append(slide);
            }
        });

        let currentIndex = 0;
        const slides = $('.carousel-slide');
        const totalSlides = slides.length;

        // Function to show a slide by index
        function showSlide(index) {
            slides.removeClass('active');
            slides.eq(index).addClass('active');
            currentIndex = index;
        }

        // Auto slide every 5 seconds
        let autoSlide = setInterval(() => {
            showSlide((currentIndex + 1) % totalSlides);
        }, 5000);

        // Next button click
        $('.next').click(function() {
            showSlide((currentIndex + 1) % totalSlides);
            clearInterval(autoSlide); // reset auto slide timer
            autoSlide = setInterval(() => {
                showSlide((currentIndex + 1) % totalSlides);
            }, 5000);
        });

        // Previous button click
        $('.prev').click(function() {
            showSlide((currentIndex - 1 + totalSlides) % totalSlides);
            clearInterval(autoSlide);
            autoSlide = setInterval(() => {
                showSlide((currentIndex + 1) % totalSlides);
            }, 5000);
        });

    }).fail(function() {
        $('.carousel-wrapper').html('<p style="color:white;text-align:center;padding:20px;">Failed to load news.</p>');
    });
});