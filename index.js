document.addEventListener("DOMContentLoaded", () => {
    const fadeElements = document.querySelectorAll(".fade-in");
    const buttons = document.querySelectorAll(".buttons a");

    const showOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;

        fadeElements.forEach(el => {
            const boxTop = el.getBoundingClientRect().top;
            if (boxTop < triggerBottom) {
                el.classList.add("show");
            }
        });

        buttons.forEach((btn, index) => {
            setTimeout(() => {
                btn.classList.add("show");
            }, index * 150);
        });
    };

    window.addEventListener("scroll", showOnScroll);
    showOnScroll(); // run on load
});