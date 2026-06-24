
const galeriGrid = document.querySelector('.galeri-grid');
const slides = document.querySelectorAll('.galeri-item');
const btnKiri = document.querySelector('.btn-kiri');
const btnKanan = document.querySelector('.btn-kanan');
const paginationContainer = document.getElementById('sliderPagination');

let indeksSekarang = 0;
const totalSlides = slides.length;


function buatPagination() {
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('aktif');
        
        dot.addEventListener('click', () => {
            indeksSekarang = i;
            updateSlider();
        });
        paginationContainer.appendChild(dot);
    }
}

function updateSlider() {
    galeriGrid.style.transform = `translateX(-${indeksSekarang * 100}%)`;
    
    const seluruhDot = document.querySelectorAll('.dot');
    seluruhDot.forEach((dot, indeks) => {
        if (indeks === indeksSekarang) {
            dot.classList.add('aktif');
        } else {
            dot.classList.remove('aktif');
        }
    });
}

btnKanan.addEventListener('click', () => {
    if (indeksSekarang < totalSlides - 1) {
        indeksSekarang++;
    } else {
        indeksSekarang = 0; 
    }
    updateSlider();
});

btnKiri.addEventListener('click', () => {
    if (indeksSekarang > 0) {
        indeksSekarang--;
    } else {
        indeksSekarang = totalSlides - 1; 
    }
    updateSlider();
});

buatPagination();