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

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        menuBtn.classList.toggle("active");
        navLinks.classList.toggle("active");
        menuBtn.setAttribute("aria-expanded", menuBtn.classList.contains("active"));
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