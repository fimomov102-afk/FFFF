
const audio = document.getElementById("bgMusic");

const musicBtn = document.getElementById("musicBtn");
const langBtn = document.getElementById("langBtn");

const surpriseBtn = document.getElementById("surpriseBtn");
const hiddenMessage = document.getElementById("hiddenMessage");

let language = "en";
let playing = false;


// TILNI ALMASHTIRISH

function updateLanguage() {

    document.documentElement.lang = language;

    document.querySelectorAll("[data-uz][data-en]").forEach(element => {

        element.textContent = element.dataset[language];

    });

    langBtn.textContent = language === "uz" ? "EN" : "UZ";

    updateMusicText();
}

langBtn.addEventListener("click", () => {

    language = language === "uz" ? "en" : "uz";

    updateLanguage();

});


// MUSIQA

function updateMusicText() {

    if (playing) {
        musicBtn.textContent =
            language === "uz"
            ? "♫ Musiqani to‘xtatish"
            : "♫ Pause music";
    } else {
        musicBtn.textContent =
            language === "uz"
            ? "♫ Musiqani yoqish"
            : "♫ Play music";
    }

}

musicBtn.addEventListener("click", async () => {

    if (!playing) {

        try {

            await audio.play();

            playing = true;

        } catch (error) {

            alert("Musiqa faylini tekshiring!");

        }

    } else {

        audio.pause();

        playing = false;

    }

    updateMusicText();

});


// SYURPRIZ

surpriseBtn.addEventListener("click", () => {

    hiddenMessage.classList.add("show");

    surpriseBtn.textContent =
        language === "uz"
        ? "Yana bir bor ❤️"
        : "One more time ❤️";

    launchConfetti();

});


// KONFETTI ANIMATSIYASI

function launchConfetti() {

    const symbols = ["🎉", "💖", "✨", "🎊", "🌸"];

    for (let i = 0; i < 32; i++) {

        const piece = document.createElement("span");

        piece.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        piece.style.position = "fixed";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.top = "-35px";
        piece.style.fontSize = "24px";
        piece.style.zIndex = "20";
        piece.style.pointerEvents = "none";

        piece.style.transition =
            `transform ${2 + Math.random() * 2}s ease-in, opacity 3s`;

        document.body.appendChild(piece);

        requestAnimationFrame(() => {

            piece.style.transform =
                `translate(${(Math.random() - 0.5) * 180}px, ${window.innerHeight + 80}px) rotate(${Math.random() * 720}deg)`;

            piece.style.opacity = "0";

        });

        setTimeout(() => {

            piece.remove();

        }, 4200);

    }

}


// Sayt ochilganda ingliz tilini tanlash
updateLanguage();


// Birinchi teginishda musiqani yoqish
let firstInteraction = false;

async function startMusicOnFirstTouch() {

    if (firstInteraction) return;

    firstInteraction = true;

    try {
        await audio.play();
        playing = true;
        updateMusicText();
    } catch (error) {
        firstInteraction = false;
        console.log("Musiqani yoqib bo‘lmadi");
    }
}

// Telefon va kompyuter uchun
document.addEventListener("pointerdown", startMusicOnFirstTouch, {
    once: true
});
