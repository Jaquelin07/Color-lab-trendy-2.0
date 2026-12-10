const buttonEnglish = document.getElementById("lang-en");
const buttonSpanish = document.getElementById("lang-es");

const translations = {
    en: {
        home: "Home",
        about: "About us",
        mainTitle: "Discover the Trendiest Color Palettes in Just One Click",
        subtitle: "Vibrant colors and amazing combinations for your next creative project.",
        paletteTitle: "Choose Your Palette Size",
        format: "Color Format:",
        generate: "Generate Palette",
        save: "Save Palette",
        saved: "My Saved Palettes",
        aboutTitle: "About Color Lab",
        aboutText: "We bring a solution for developers, marketers, and designers through a dynamic space where they can explore fresh colors, find inspiration, and save time without sacrificing style!",
        delete: "Delete",
        copied: "Color copied!",
        copyError: "Could not copy color.",
        footerRights: "© 2026 Color Lab. All rights reserved.",
        footerCredit: "Integrated Project M1 · Created by Jaque | Full Stack Development Student at Henry."
    },

    es: {
        home: "Inicio",
        about: "Sobre nosotros",
        mainTitle: "Descubre las paletas de colores más modernas en un solo clic",
        subtitle: "Colores vibrantes y combinaciones increíbles para tu próximo proyecto creativo.",
        paletteTitle: "Elige el tamaño de tu paleta",
        format: "Formato de color:",
        generate: "Generar paleta",
        save: "Guardar paleta",
        saved: "Mis paletas guardadas",
        aboutTitle: "Sobre Color Lab",
        aboutText: "Ofrecemos un espacio dinámico para desarrolladores, profesionales del marketing y diseñadores, donde pueden explorar nuevos colores, encontrar inspiración y ahorrar tiempo sin sacrificar el estilo.",
        delete: "Eliminar",
        copied: "¡Color copiado!",
        copyError: "No se pudo copiar el color.",
        footerRights: "© 2026 Color Lab. Todos los derechos reservados.",
        footerCredit: "Proyecto Integrador M1 · Creado por Jaque | Estudiante de Desarrollo Full Stack en Henry."
    },

};
let currentLanguage = "en";

const navLinks = document.querySelectorAll("nav a");
const mainTitle = document.getElementById("main-title");
const mainSubtitle = document.querySelector("#Start p");
const paletteTitle = document.querySelector("#Colors h2");
const formatLabel = document.querySelector('label[for="color-format"]');
const saveButton = document.getElementById("save-palette");
const savedTitle = document.querySelector("#saved-palettes h2");
const aboutTitle = document.querySelector("#Us h2");
const aboutText = document.querySelector("#Us p");
const footerRights = document.getElementById("footer-rights");
const footerCredit = document.getElementById("footer-credit");

function changeLanguage(language) {
    const text = translations[language];
    
    currentLanguage = language;
 
    paletteSize.options[0].textContent = language === "es" ? "6 colores" : "6 Colors";
    paletteSize.options[1].textContent = language === "es" ? "8 colores" : "8 Colors";
    paletteSize.options[2].textContent = language === "es" ? "9 colores" : "9 Colors";

    navLinks[0].textContent = text.home;
    navLinks[1].textContent = text.about;

    mainTitle.textContent = text.mainTitle;
    mainSubtitle.textContent = text.subtitle;
    paletteTitle.textContent = text.paletteTitle;
    formatLabel.textContent = text.format;

    generateButton.textContent = text.generate;
    saveButton.textContent = text.save;

    savedTitle.textContent = text.saved;
    aboutTitle.textContent = text.aboutTitle;
    aboutText.textContent = text.aboutText;
    footerRights.textContent = text.footerRights;
    footerCredit.textContent = text.footerCredit;
    displaySavedPalettes();
}

buttonEnglish.addEventListener("click", () => {
    changeLanguage("en");
});

buttonSpanish.addEventListener("click", () => {
    changeLanguage("es");
});


const paletteSize = document.getElementById("palette-size");
const generateButton = document.getElementById("generate-button");
const colorFormat = document.getElementById("color-format");
const paletteContainer = document.getElementById("palette-container");
const copyFeedback = document.getElementById("copy-feedback");

function generateRandomColor() {
    const hue = Math.floor(Math.random() * 360);
    return `hsl(${hue}, 70%, 60%)`;
}

function toHex(number) {
    return number.toString(16).padStart(2, "0").toUpperCase();
}

function rgbToHex(r, g, b) {
    return "#" + toHex(r) + toHex(g) + toHex(b);
}

function copyColor(hexColor) {
    navigator.clipboard.writeText(hexColor)
        .then(() => {
            copyFeedback.textContent = translations[currentLanguage].copied;

            setTimeout(() => {
                copyFeedback.textContent = "";
            }, 2000);
        })
        .catch(() => {
            copyFeedback.textContent = translations[currentLanguage].copyError;
        });

}

function savePalette() {
    if (currentPalette.length === 0) {
        return;
    }

    const savedPalettes = JSON.parse(localStorage.getItem("savedPalettes")) || [];

    savedPalettes.push([...currentPalette]);

    localStorage.setItem("savedPalettes", JSON.stringify(savedPalettes));
        displaySavedPalettes();

}

function displaySavedPalettes() {
    const savedPalettes = JSON.parse(localStorage.getItem("savedPalettes")) || [];

    savedPalettesContainer.innerHTML = "";

    savedPalettes.forEach((palette) => {
        const paletteItem = document.createElement("div");
        paletteItem.classList.add("saved-palette");

        palette.forEach((hexColor) => {
            const colorCircle = document.createElement("div");
            colorCircle.classList.add("color-circle");
            colorCircle.style.backgroundColor = hexColor;

            paletteItem.appendChild(colorCircle);
        });
        const deleteButton = document.createElement("button");
deleteButton.textContent = translations[currentLanguage].delete;


deleteButton.addEventListener("click", () => {
    deletePalette(savedPalettes.indexOf(palette));
});

paletteItem.appendChild(deleteButton);

        savedPalettesContainer.appendChild(paletteItem);
    });
}
function deletePalette(index) {
    const savedPalettes = JSON.parse(localStorage.getItem("savedPalettes")) || [];

    savedPalettes.splice(index, 1);

    localStorage.setItem("savedPalettes", JSON.stringify(savedPalettes));

    displaySavedPalettes();
}
const savePaletteButton = document.getElementById("save-palette");
const savedPalettesContainer = document.getElementById("saved-palettes-container");
let currentPalette = [];
savePaletteButton.addEventListener("click", savePalette);

generateButton.addEventListener("click", () => {
    const size = Number(paletteSize.value);
    currentPalette = [];
    paletteContainer.className = "palette-grid";

if (size === 6) {
    paletteContainer.classList.add("grid-six");
} else if (size === 8) {
    paletteContainer.classList.add("grid-eight");
} else {
    paletteContainer.classList.add("grid-nine");
}
    paletteContainer.innerHTML = "";

    for (let i = 0; i < size; i++) {
        const colorItem = document.createElement("div");
        const colorCircle = document.createElement("div");

        colorItem.classList.add("color-item");
        colorCircle.classList.add("color-circle");

        const hslColor = generateRandomColor();
        colorCircle.style.backgroundColor = hslColor;

        const rgb = colorCircle.style.backgroundColor;
        const values = rgb.match(/\d+/g).map(Number);
        const hexColor = rgbToHex(values[0], values[1], values[2]);
        currentPalette.push(hexColor);

        const colorCode = document.createElement("p");
        colorCode.classList.add("hex-code");
        const selectedFormat = colorFormat.value;
        colorCode.textContent = selectedFormat === "hsl" ? hslColor : hexColor;

colorCode.addEventListener("click", () => {
    copyColor(colorCode.textContent);
});


        colorItem.appendChild(colorCircle);
        colorItem.appendChild(colorCode);

        paletteContainer.appendChild(colorItem);
    }
});

displaySavedPalettes();
changeLanguage("en");