console.log("Script nya aman!");

// Pilih elemen input
const inputJenisTeh = document.querySelector('#jenis-teh');
const inputLevelGula = document.querySelector('#level-gula');
const inputSizeCup = document.querySelector('#size-cup');
const inputLevelEs = document.querySelector('#level-es');

// Pilih elemen preview
const previewJenis = document.querySelector('#preview-jenis');
const previewGula = document.querySelector('#preview-gula');
const previewSize = document.querySelector('#preview-size');
const previewEs = document.querySelector('#preview-es');

const teaLiquid = document.querySelector('#tea-liquid');
const sugarLevel = document.querySelector('#sugar-level');
const iceLevel = document.querySelector('#ice-level');
const cup = document.querySelector('#cup');

// jenis teh
inputJenisTeh.addEventListener('input', function() {
    const nilai = inputJenisTeh.value;
    const text = inputJenisTeh.options[inputJenisTeh.selectedIndex].text;
    previewJenis.textContent = text;

    teaLiquid.className = 'tea-liquid ' + nilai;
});

// level gula
inputLevelGula.addEventListener('input', function() {
    const nilai = inputLevelGula.value;
    const text = inputLevelGula.options[inputLevelGula.selectedIndex].text;
    previewGula.textContent = `Level Gula: ${text}`;

    sugarLevel.className = 'sugar-level ' + nilai;
});

// ukuran cup
inputSizeCup.addEventListener('input', function() {
    const nilai = inputSizeCup.value;
    const text = inputSizeCup.options[inputSizeCup.selectedIndex].text;
    previewSize.textContent = `Ukuran: ${text}`;

    cup.className = 'cup ' + nilai;
});

// level es
inputLevelEs.addEventListener('input', function() {
    const nilai = inputLevelEs.value;
    const text = inputLevelEs.options[inputLevelEs.selectedIndex].text;
    previewEs.textContent = `Level Es: ${text}`;

    iceLevel.className = 'ice-level ' + nilai;
});

document.addEventListener('DOMContentLoaded', () => {
    inputJenisTeh.dispatchEvent(new Event("input"));
    inputLevelGula.dispatchEvent(new Event("input"));
    inputSizeCup.dispatchEvent(new Event("input"));
    inputLevelEs.dispatchEvent(new Event("input"));
});
