document.addEventListener("DOMContentLoaded", () => {
    const elements = document.querySelectorAll(".fade");

    elements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add("show");
        }, index * 150);
    });

    // Click animation
    const cards = document.querySelectorAll(".social-card");
    cards.forEach(card => {
        card.addEventListener("click", () => {
            card.style.transform = "scale(0.95)";
            setTimeout(() => {
                card.style.transform = "";
            }, 150);
        });
    });
});