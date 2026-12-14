console.log("JS jalan");
const bg1 = document.querySelector(".bg1");
const bg2 = document.querySelector(".bg2");

if (bg1 && bg2) {
    const images = ["Background1.jpg", "Background2.jpg"].map((image) =>
        new URL(`../images/${image}`, document.currentScript.src).href
    );

    images.forEach((source) => {
        const image = new Image();
        image.src = source;
    });

    let index = 0;
    bg1.style.backgroundImage = `url('${images[0]}')`;

    setInterval(() => {
        index = (index + 1) % images.length;

        bg2.style.backgroundImage = `url('${images[index]}')`;
        bg2.style.opacity = 1;

        setTimeout(() => {
            bg1.style.backgroundImage = bg2.style.backgroundImage;
            bg2.style.opacity = 0;
        }, 3000);
    }, 8000);
}

const snowCanvas = document.querySelector(".snowfall");
if (snowCanvas) {
    const snowContext = snowCanvas.getContext("2d");

    if (!snowContext) {
        console.error("Canvas 2D context is unavailable; snowfall cannot be rendered.");
    } else {
        const snowBanner = snowCanvas.closest(".banner");
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let snowWidth = 0;
        let snowHeight = 0;
        let snowScale = 1;
        let snowflakes = [];
        let snowIsVisible = true;
        let snowAnimationFrame = null;

        function resizeSnowfall() {
            const bounds = snowBanner
                ? snowBanner.getBoundingClientRect()
                : { width: window.innerWidth, height: window.innerHeight };
            snowWidth = bounds.width;
            snowHeight = bounds.height;
            snowScale = Math.min(window.devicePixelRatio || 1, 2);

            snowCanvas.width = Math.round(snowWidth * snowScale);
            snowCanvas.height = Math.round(snowHeight * snowScale);
            snowContext.setTransform(snowScale, 0, 0, snowScale, 0, 0);

            const flakeCount = prefersReducedMotion
                ? Math.min(70, Math.max(25, Math.round(snowWidth / 18)))
                : Math.min(160, Math.max(60, Math.round(snowWidth / 8)));
            snowflakes = Array.from({ length: flakeCount }, () => ({
                x: Math.random() * snowWidth,
                y: Math.random() * snowHeight,
                radius: Math.random() * 1.6 + 1,
                speed: prefersReducedMotion
                    ? Math.random() * 0.35 + 0.15
                    : Math.random() * 0.8 + 0.4,
                drift: Math.random() * 0.6 - 0.3,
                opacity: Math.random() * 0.55 + 0.25,
                phase: Math.random() * Math.PI * 2
            }));
        }

        function renderSnowfall() {
            snowAnimationFrame = null;
            if (document.hidden || !snowIsVisible) return;

            snowContext.clearRect(0, 0, snowWidth, snowHeight);

            snowflakes.forEach((flake) => {
                flake.x += flake.drift + Math.sin(flake.y * 0.01 + flake.phase) * 0.15;
                flake.y += flake.speed;

                if (flake.y > snowHeight + flake.radius) {
                    flake.y = -flake.radius;
                    flake.x = Math.random() * snowWidth;
                }
                if (flake.x < -flake.radius) flake.x = snowWidth + flake.radius;
                if (flake.x > snowWidth + flake.radius) flake.x = -flake.radius;

                snowContext.beginPath();
                snowContext.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
                snowContext.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
                snowContext.fill();
            });

            if (!prefersReducedMotion) {
                snowAnimationFrame = requestAnimationFrame(renderSnowfall);
            }
        }

        function updateSnowfallAnimation() {
            const shouldRender = snowIsVisible && !document.hidden;

            if (shouldRender && snowAnimationFrame === null) {
                snowAnimationFrame = requestAnimationFrame(renderSnowfall);
            } else if (!shouldRender && snowAnimationFrame !== null) {
                cancelAnimationFrame(snowAnimationFrame);
                snowAnimationFrame = null;
            }
        }

        if ("IntersectionObserver" in window && snowBanner) {
            snowIsVisible = false;
            const snowVisibilityObserver = new window.IntersectionObserver((entries) => {
                snowIsVisible = entries.some((entry) => entry.isIntersecting);
                updateSnowfallAnimation();
            });
            snowVisibilityObserver.observe(snowBanner);
        }

        resizeSnowfall();
        window.addEventListener("resize", resizeSnowfall, { passive: true });
        document.addEventListener("visibilitychange", updateSnowfallAnimation);
        updateSnowfallAnimation();
    }
}

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const socialLinks = document.querySelector(".social-links");

if (menuBtn && navLinks) {
    const preventMenuScroll = (event) => event.preventDefault();

    const setMobileScrollLock = (isOpen) => {
        const shouldLock = isOpen && window.matchMedia("(max-width: 1024px)").matches;
        document.body.classList.toggle("jk-mobile-menu-open", shouldLock);

        if (shouldLock) {
            document.addEventListener("touchmove", preventMenuScroll, { passive: false });
        } else {
            document.removeEventListener("touchmove", preventMenuScroll);
        }
    };

    const closeMenu = () => {
        menuBtn.classList.remove("active");
        navLinks.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
        setMobileScrollLock(false);
        if (socialLinks) {
            socialLinks.classList.remove("is-visible");
        }
    };

    menuBtn.addEventListener("click", () => {
        if (menuBtn.classList.contains("active")) {
            closeMenu();
            return;
        }

        menuBtn.classList.add("active");
        navLinks.classList.add("active");
        menuBtn.setAttribute("aria-expanded", "true");
        setMobileScrollLock(true);
        if (socialLinks) {
            socialLinks.classList.add("is-visible");
        }
    });
}

if (window.AOS) {
    AOS.init({
        duration: 750,
        easing: "ease-out-cubic",
        once: true,
        offset: 70
    });
}