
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

    const controls =
        document.querySelector(".announcements-controls");

    const swiperElement =
        document.querySelector(".announcements-swiper");

    if (!announcementContainer ||
        !announcementSection ||
        !swiperElement) {
        return;
    }

    let swiperInstance = null;

    /* =====================================
       LANGUAGE DETECTION
    ===================================== */

    function getCurrentLanguage() {

        const toggle =
            document.getElementById("languageToggle");

        if (toggle) {
            return toggle.getAttribute("aria-pressed") === "true"
                ? "zh"
                : "en";
        }

        return document.documentElement.lang === "zh"
            ? "zh"
            : "en";
    }


    /* =====================================
       EMPTY ANNOUNCEMENT STATE
    ===================================== */

    function showEmptyAnnouncements() {

        if (swiperInstance) {
            swiperInstance.destroy(true, true);
            swiperInstance = null;
        }

        const language = getCurrentLanguage();

        const isChinese = language === "zh";

        announcementContainer.innerHTML = `
            <div class="announcement-empty">

                <div class="announcement-empty-icon">
                    <i class="bi bi-megaphone"></i>
                </div>

                <span class="announcement-empty-eyebrow">
                    ${isChinese ? "最新消息" : "STAY UPDATED"}
                </span>

                <h3>
                    ${isChinese
                        ? "目前没有公告"
                        : "No Announcements Currently"}
                </h3>

                <p>
                    ${isChinese
                        ? "目前没有新的公告，欢迎稍后再回来查看。"
                        : "There are no new announcements at the moment. Please check back again soon."}
                </p>

                <div class="announcement-empty-decoration">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

            </div>
        `;

        if (controls) {
            controls.style.display = "none";
        }

        announcementContainer.classList.add("no-announcements");
    }


    /* =====================================
       LOAD ANNOUNCEMENTS
    ===================================== */

    function renderAnnouncements() {

        const hasAnnouncements =
            typeof ANNOUNCEMENTS !== "undefined" &&
            Array.isArray(ANNOUNCEMENTS) &&
            ANNOUNCEMENTS.length > 0;

        if (!hasAnnouncements) {
            showEmptyAnnouncements();
            return;
        }

        announcementContainer.classList.remove(
            "no-announcements"
        );

        if (controls) {
            controls.style.display = "";
        }

        announcementContainer.innerHTML =
            ANNOUNCEMENTS.map(function (item) {

                return `
                    <div class="swiper-slide">
                        <img
                            src="${item.image}"
                            alt="${item.alt || "Church announcement"}"
                            draggable="false"
                        >
                    </div>
                `;

            }).join("");


        /* =================================
           INITIALISE SWIPER
        ================================= */

        const hasMultipleAnnouncements =
            ANNOUNCEMENTS.length > 1;

        if (!hasMultipleAnnouncements && controls) {
            controls.style.display = "none";
        }

        const shouldReduceMotion =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

        swiperInstance = new Swiper(swiperElement, {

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

    }


    /* =====================================
       LANGUAGE TOGGLE LISTENER
    ===================================== */

    const languageToggle =
        document.getElementById("languageToggle");

    if (languageToggle) {

        languageToggle.addEventListener(
            "click",
            function () {

                // Wait for the language toggle to update.
                requestAnimationFrame(function () {

                    const noAnnouncements =
                        typeof ANNOUNCEMENTS === "undefined" ||
                        !Array.isArray(ANNOUNCEMENTS) ||
                        ANNOUNCEMENTS.length === 0;

                    if (noAnnouncements) {
                        showEmptyAnnouncements();
                    }

                });

            }
        );

    }


    /* =====================================
       INITIAL RENDER
    ===================================== */

    renderAnnouncements();

});

