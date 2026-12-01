
/* =========================================
   AGPC ANNOUNCEMENTS CAROUSEL

   This script:
   1. Loads announcement images.
   2. Displays one image at a time.
   3. Enables automatic sliding.
   4. Adds previous/next buttons.
   5. Adds pagination indicators.
========================================= */


/* =========================================
   AGPC ANNOUNCEMENTS CAROUSEL
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const announcementContainer =
        document.getElementById("announcements-list");

    const announcementSection =
        document.querySelector(".announcements-section");

    const swiperElement =
        document.querySelector(".announcements-swiper");

    // Check that the section exists
    if (!announcementContainer || !announcementSection || !swiperElement) {
        return;
    }

    // Check that announcement data exists
    if (typeof ANNOUNCEMENTS === "undefined" ||
        !Array.isArray(ANNOUNCEMENTS) ||
        ANNOUNCEMENTS.length === 0) {

        announcementSection.style.display = "none";
        return;
    }

    /* =====================================
       1. CREATE POSTER SLIDES
    ===================================== */

    announcementContainer.innerHTML = ANNOUNCEMENTS.map(function (item) {

        return `
            <div class="swiper-slide">
                <img
                    src="${item.image}"
                    alt="${item.alt || 'Church announcement'}"
                    draggable="false"
                >
            </div>
        `;

    }).join("");


    /* =====================================
       2. CHECK NUMBER OF POSTERS
    ===================================== */

    const hasMultipleAnnouncements =
        ANNOUNCEMENTS.length > 1;

    const controls =
        document.querySelector(".announcements-controls");

    if (!hasMultipleAnnouncements && controls) {
        controls.style.display = "none";
    }


    /* =====================================
       3. INITIALISE SWIPER
    ===================================== */

    const shouldReduceMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    new Swiper(swiperElement, {

        slidesPerView: 1,
        spaceBetween: 20,

        loop: hasMultipleAnnouncements,

        autoplay: hasMultipleAnnouncements && !shouldReduceMotion
            ? {
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
            }
            : false,

        pagination: {
            el: ".announcements-pagination",
            clickable: true
        },

        navigation: {
            nextEl: ".announcements-next",
            prevEl: ".announcements-prev"
        },

        speed: 700,

        allowTouchMove: hasMultipleAnnouncements,

        keyboard: {
            enabled: true
        }

    });

});
