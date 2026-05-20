// Массив изображений
const images = [
    "images/image1.jpg",
    "images/image2.jpg",
    "images/image3.jpg"
];

// Индекс текущего изображения
let currentIndex = 0;

// DOM-элементы
const sliderImage =
    document.getElementById("sliderImage");

const counter =
    document.getElementById("counter");

const prevBtn =
    document.getElementById("prevBtn");

const nextBtn =
    document.getElementById("nextBtn");

// Обновление изображения
function updateSlider() {
    sliderImage.src =
        images[currentIndex];

    counter.textContent =
        `Изображение ${currentIndex + 1} из ${images.length}`;
}

// Следующее изображение
function showNextImage() {
    currentIndex++;

    // Зацикливание
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    updateSlider();
}

// Предыдущее изображение
function showPrevImage() {
    currentIndex--;

    // Зацикливание
    if (currentIndex < 0) {
        currentIndex =
            images.length - 1;
    }

    updateSlider();
}

// Слушатели событий
nextBtn.addEventListener(
    "click",
    showNextImage
);

prevBtn.addEventListener(
    "click",
    showPrevImage
);

// Первичная инициализация
updateSlider();