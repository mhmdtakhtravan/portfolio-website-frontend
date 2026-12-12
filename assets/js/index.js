const skillsGrid = document.getElementById("skillsGrid");
const showMoreBtn = document.getElementById("showMoreBtn");

showMoreBtn.addEventListener("click", () => {
  const isExpanded = skillsGrid.classList.toggle("show-all");

  showMoreBtn.textContent = isExpanded ? "Show Less" : "Show More";

  showMoreBtn.setAttribute("aria-expanded", isExpanded);
});
