
window.onload = function () {
    const cards = document.querySelectorAll('.about-card');
    cards.forEach((card, index) => {
        card.style.opacity = "0";
        setTimeout(() => {
            card.style.transition = "0.8s";
            card.style.opacity = "1";
        }, 300 * index);
    });
};

