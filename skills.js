document.addEventListener("DOMContentLoaded", () => {

    const fadeItems = document.querySelectorAll(".fade-in");
    const toolCards = document.querySelectorAll(".tool-card");
    const projectCards = document.querySelectorAll(".project-card");

    const reveal = () => {
        const trigger = window.innerHeight * 0.85;

        fadeItems.forEach(el => {
            if (el.getBoundingClientRect().top < trigger) {
                el.classList.add("show");
            }
        });

        toolCards.forEach((card, i) => {
            if (card.getBoundingClientRect().top < trigger) {
                setTimeout(() => card.classList.add("show"), i * 120);
            }
        });

        projectCards.forEach((card, i) => {
            if (card.getBoundingClientRect().top < trigger) {
                setTimeout(() => card.classList.add("show"), i * 150);
            }
        });
    };

    window.addEventListener("scroll", reveal);
    reveal();

    /* Modal */
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const closeBtn = document.querySelector(".close");

    document.querySelectorAll(".clickable-img").forEach(img => {
        img.addEventListener("click", () => {
            modal.style.display = "block";
            modalImg.src = img.src;
        });
    });

    closeBtn.onclick = () => modal.style.display = "none";
    modal.onclick = e => { if (e.target === modal) modal.style.display = "none"; };

});