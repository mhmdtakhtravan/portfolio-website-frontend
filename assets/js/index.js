// skills part mobile
const skillsGrid = document.getElementById("skillsGrid");
const showMoreBtn = document.getElementById("showMoreBtn");

showMoreBtn.addEventListener("click", () => {
  const isExpanded = skillsGrid.classList.toggle("show-all");

  showMoreBtn.textContent = isExpanded ? "Show Less" : "Show More";

  showMoreBtn.setAttribute("aria-expanded", isExpanded);
});

// project cards part

const container = document.querySelector(".carousel-container");
const cards = [...document.querySelectorAll(".carousel-card")];

let activeIndex = 0;
const totalCards = cards.length;

// Update card positions
function updateCarousel() {
  cards.forEach((card, index) => {
    // Calculate relative position
    let offset = (index - activeIndex + totalCards) % totalCards;

    if (offset > Math.floor(totalCards / 2)) {
      offset -= totalCards;
    }

    const distance = Math.abs(offset);

    // Calculate visual properties
    const scale = Math.max(0.65, 1 - distance * 0.12);
    const opacity = distance > 2 ? 0 : 1;
    const zIndex = totalCards - distance;

    // Apply properties
    card.style.setProperty("--offset", offset);
    card.style.setProperty("--scale", scale);
    card.style.setProperty("--opacity", opacity);
    card.style.setProperty("--z-index", zIndex);

    card.classList.toggle("active", offset === 0);
  });
}

// Change active card
function changeSlide(direction) {
  activeIndex = (activeIndex + direction + totalCards) % totalCards;

  updateCarousel();
}

// Initial render
updateCarousel();

// Mouse wheel
let wheelLocked = false;

container.addEventListener(
  "wheel",
  (event) => {
    event.preventDefault();

    if (wheelLocked) return;

    wheelLocked = true;

    const direction = event.deltaY > 0 || event.deltaX > 0 ? 1 : -1;

    changeSlide(direction);

    setTimeout(() => {
      wheelLocked = false;
    }, 600);
  },
  { passive: false },
);

// Touch / Mouse drag
let startX = 0;
let isDragging = false;

container.addEventListener("pointerdown", (event) => {
  startX = event.clientX;
  isDragging = true;
});

container.addEventListener("pointerup", (event) => {
  if (!isDragging) return;

  const distance = event.clientX - startX;

  if (Math.abs(distance) > 40) {
    changeSlide(distance < 0 ? 1 : -1);
  }

  isDragging = false;
});

container.addEventListener("pointercancel", () => {
  isDragging = false;
});

cards.forEach((card, index) => {
  card.addEventListener("click", () => {
    activeIndex = index;
    updateCarousel();
  });
});
