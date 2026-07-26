const slider = document.querySelector(".slider");
const slides = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
const dotsContainer = document.querySelector(".dots");
let currentIndex = 0;
const totalSlides = slides.length;
// Create dots
slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.classList.add("dot");
    if (index === 0) {
        dot.classList.add("active");
    }
    dot.addEventListener("click", () => {
        currentIndex = index;
        updateSlider();
    });
    dotsContainer.appendChild(dot);
});
const dots = document.querySelectorAll(".dot");
function updateSlider() {
    slider.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach(dot => dot.classList.remove("active"));
    dots[currentIndex].classList.add("active"); }
nextBtn.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex >= totalSlides) {
        currentIndex = 0; }
    updateSlider(); });
prevBtn.addEventListener("click", () => {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = totalSlides - 1;  }
    updateSlider();
});
// Keyboard navigation
document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
        nextBtn.click();   }
    if (event.key === "ArrowLeft") {
        prevBtn.click(); }
});