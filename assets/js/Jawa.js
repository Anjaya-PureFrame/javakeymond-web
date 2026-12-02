console.log("JS jalan");
const images = ["mainpage1.jpg", "mainpage2.jpg", "mainpage3.jpg"].map((image) =>
    new URL(`../images/${image}`, document.currentScript.src).href
);
const preloadedImages = images.map((source) =>
{
    const image = new Image();
    image.src = source;
    return image;
});

let index = 0;

const bg1 = document.querySelector(".bg1");
const bg2 = document.querySelector(".bg2");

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

/*============== MENU BURGER UI HP ===============*/
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () =>
{
    menuBtn.classList.toggle("active");
    navLinks.classList.toggle("active");
    menuBtn.setAttribute("aria-expanded", menuBtn.classList.contains("active"));
});