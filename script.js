const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const response = document.getElementById("response");
const effectsContainer = document.querySelector(".effects");
const bubuContainer = document.querySelector(".bubu-container");
const music = document.getElementById("music");

/* YES clicked */
yesBtn.addEventListener("click", () => {
    response.innerText = "YAY!!! Tomkui 💖 Zostałeś moją Walentynką 🥰✨";
    music.play();
    createEffects("💖");
    createEffects("✨");
    createBubus();
});

/* NO runs away */
noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * 350 - 175;
    const y = Math.random() * 250 - 125;
    const r = Math.random() * 20 - 10;
    noBtn.style.transform = `translate(${x}px, ${y}px) rotate(${r}deg)`;
});

/* Hearts & sparkles */
function createEffects(symbol) {
    for (let i = 0; i < 20; i++) {
        const el = document.createElement("div");
        el.classList.add("effect");
        el.innerText = symbol;
        el.style.left = Math.random() * 100 + "vw";
        el.style.animationDuration = (Math.random() * 3 + 3) + "s";
        effectsContainer.appendChild(el);

        setTimeout(() => {
            el.remove();
        }, 6000);
    }
}

/* Bubududu bears */
function createBubus() {
    const bubuGifs = [
        "https://media.tenor.com/2roX3uxz_68AAAAC/bubududu-bubu.gif",
        "https://media.tenor.com/J5H3ZlYf1nYAAAAC/bubududu-love.gif",
        "https://media.tenor.com/VZkzZ8nfdE4AAAAC/bubududu-kiss.gif",
        "https://media.tenor.com/wYc0pH8XW8cAAAAC/bubududu-hug.gif"
    ];

    for (let i = 0; i < 6; i++) {
        const img = document.createElement("img");
        img.classList.add("bubu");
        img.src = bubuGifs[Math.floor(Math.random() * bubuGifs.length)];
        img.style.left = Math.random() * 90 + "vw";
        img.style.animationDuration = (Math.random() * 3 + 4) + "s";

        bubuContainer.appendChild(img);

        setTimeout(() => {
            img.remove();
        }, 7000);
    }
}
