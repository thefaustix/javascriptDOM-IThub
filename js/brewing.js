const slides = document.querySelectorAll('.brew-slide');
const dots = document.querySelectorAll('.dot');
const wrapperOne = document.querySelector('.wrapper-1');
const counter = document.querySelector('#step-counter');
const progress = document.querySelectorAll('#progress span');
const liquid = document.querySelector('#liquid');
const leaves = document.querySelector('#leaves');
const steam = document.querySelector('#brew-steam');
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

    for (let i = 0; i < progress.length; i++) {
        progress[i].classList.remove('active');
        if (i < slideIndex) progress[i].classList.add('active');
    }
    if (slideIndex >= 3) {
        liquid.style.height = '83%';
        steam.classList.add('active');
        document.querySelector('#fill-caption').textContent = '83%';
    } else {
        liquid.style.height = '0';
        steam.classList.remove('active');
        document.querySelector('#fill-caption').textContent = '00%';
    }
    if (slideIndex === 2 || slideIndex === 3) {
        leaves.style.opacity = '1';
    } else {
        leaves.style.opacity = '0';
    }

    const captions = ['ПОДГОТОВКА', 'ЧАЙНЫЕ ЛИСТЬЯ', 'ГОРЯЧАЯ ВОДА', 'ЧАЙ ГОТОВ'];
    document.querySelector('#art-caption').textContent = captions[slideIndex - 1];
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
