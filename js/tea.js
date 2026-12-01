const slides = document.querySelectorAll('.tea-slide');
const dots = document.querySelectorAll('.dot');
const wrapperOne = document.querySelector('.wrapper-1');
const counter = document.querySelector('#slide-counter');
let slideIndex = 1;

function showSlides(n) {
    if (n > slides.length) n = 1;
    if (n < 1) n = slides.length;
    slideIndex = n;

    wrapperOne.style.marginLeft = -(slideIndex - 1) * 100 + '%';
    counter.textContent = '0' + slideIndex + ' / 0' + slides.length;

    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove('active');
        dots[i].setAttribute('aria-pressed', 'false');
        slides[i].setAttribute('aria-hidden', 'true');
    }
    dots[slideIndex - 1].classList.add('active');
    dots[slideIndex - 1].setAttribute('aria-pressed', 'true');
    slides[slideIndex - 1].setAttribute('aria-hidden', 'false');
}

function plusSlides(n) {
    showSlides(slideIndex + n);
}

document.querySelector('#prev').addEventListener('click', function() {
    plusSlides(-1);
});
document.querySelector('#next').addEventListener('click', function() {
    plusSlides(1);
});
for (let i = 0; i < dots.length; i++) {
    dots[i].addEventListener('click', function() {
        showSlides(i + 1);
    });
}

document.addEventListener('keydown', function(e) {
    switch (e.key) {
        case 'ArrowLeft':
            e.preventDefault();
            plusSlides(-1);
            break;
        case 'ArrowRight':
            e.preventDefault();
            plusSlides(1);
            break;
        case 'Escape':
            showSlides(1);
            break;
    }
});
showSlides(1);
