document.addEventListener("DOMContentLoaded", function () {
    var swiper = new Swiper(".mySwiper", {
        slidesPerView: 1,
        loop: true,
        autoplay: {
            delay: 3000, // Change slide every 3 seconds
            disableOnInteraction: false, // Continue autoplay even after interaction
        },
        effect: "fade", // Smooth fade effect
        speed: 800, // Transition speed
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
    });
});
document.addEventListener("DOMContentLoaded", function () {
    var swiper = new Swiper(".featureSwiper", {
        slidesPerView: 1, // Show one slide at a time
        loop: true,
        autoplay: {
            delay: 3000, // Slide changes every 3 seconds
            disableOnInteraction: false,
        },
        effect: "slide", // Smooth sliding
        speed: 800,
        navigation: {
            nextEl: ".feature-swiper-button-next",
            prevEl: ".feature-swiper-button-prev",
        },
        pagination: {
            el: ".feature-swiper-pagination",
            clickable: true,
        },
    });
});
