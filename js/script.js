const buttonEnglish = document.getElementById("lang-en");
const buttonSpanish = document.getElementById("lang-es");

console.log(buttonEnglish);
console.log(buttonSpanish);

const paletteButtons = document.querySelectorAll(".palette-button");
const paletteContainer = document.getElementById("palette-container");

console.log(paletteContainer);

function generateRandomColor() {
    const hue = Math.floor(Math.random() * 360);
    const saturation = 70;
    const lightness = 60;
    const color = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
    return color;
}

paletteButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const size = Number(button.dataset.size);
        paletteContainer.innerHTML = "";
        console.log(size);
        for (let i = 0; i < size; i++) {
            const color = generateRandomColor();
           const colorElement = document.createElement("div");
           colorElement.classList.add("color-circle");
           colorElement.style.backgroundColor = color;
           console.log(colorElement);
           paletteContainer.appendChild(colorElement);

}
    });
});
