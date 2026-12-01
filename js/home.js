const cup = document.querySelector('#cup-button');
const popup = document.querySelector('#myPopup');

function showPopup() {
    popup.classList.toggle('show');
    cup.classList.toggle('active');
    cup.setAttribute('aria-pressed', popup.classList.contains('show'));
}

cup.addEventListener('click', showPopup);

document.addEventListener('keydown', function(e) {
    switch (e.key) {
        case 'Enter':
            if (e.target.tagName !== 'A') {
                e.preventDefault();
                if (!popup.classList.contains('show')) {
                    showPopup();
                }
            }
            break;
        case 'Escape':
            if (popup.classList.contains('show')) {
                showPopup();
            }
            break;
    }
});
