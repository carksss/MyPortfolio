function openImage(img) {
    const popup = document.getElementById("imagePopup");
    const popupImg = document.getElementById("popupImg");

    popupImg.src = img.src;
    popup.style.display = "flex";
}

function closePopup() {
    const popup = document.getElementById("imagePopup");
    popup.style.display = "none";
}
// Select all animatable elements
const animateElements = document.querySelectorAll(
    '.fade-in, .cover-photo img, .gallery img'
);

// Add stagger delay to gallery images
document.querySelectorAll('.gallery img').forEach((img, i) => {
});

// Intersection Observer settings
const observerOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements
animateElements.forEach(el => observer.observe(el));

/* ---------------- POPUP VIEWER ---------------- */
const popup = document.querySelector('.popup');
const popupImg = document.querySelector('.popup img');
const galleryImages = document.querySelectorAll('.gallery img');

galleryImages.forEach(img => {
    img.addEventListener('click', () => {
        popup.style.display = 'flex';
        popupImg.src = img.src;
    });
});

popup.addEventListener('click', () => {
    popup.style.display = 'none';
});