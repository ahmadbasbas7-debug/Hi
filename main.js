const day = document.querySelector(".day")
const moon = document.getElementById("moon")
const boat = document.getElementById("boat")
const landscape = document.querySelector(".landscape")
const title = document.querySelector(".title")

function update() {
    const maXscroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maXscroll > 0 ? Math.min(window.scrollY / maXscroll, 1) : 0;


    day.style.opacity = progress;

    moon.style.transform = `translateY(${progress * 45}vh)`;

    const boatTravel = window.innerWidth - boat.offsetWidth;
    boat.style.transform = `translateX(${progress * boatTravel}px)`;

    landscape.style.filter = `brightness(${1 + progress * 1.5})`;

    const p = Math.min(progress * 2.5, 1);
    title.style.opacity = p;
    title.style.transform = `translate(calc(-50% + ${(1 - p) * 10}vw), calc(-50% - ${(1 - p) * 20}vh))scale(${p})`;
        
}

window.addEventListener("scroll", update, { passive: true});
window.addEventListener("resize", update);
update();

