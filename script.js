const searchInput = document.getElementById("searchInput");
const studentCards = [...document.querySelectorAll(".student-card")];
const emptyState = document.getElementById("emptyState");

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.trim().toLocaleLowerCase("id");
  let visibleCount = 0;

  studentCards.forEach((card) => {
    const name = card.querySelector("h3").textContent.toLocaleLowerCase("id");
    const nim = card.querySelector(".student-info p").textContent.toLocaleLowerCase("id");
    const match = name.includes(keyword) || nim.includes(keyword);

    card.hidden = !match;
    if (match) visibleCount++;
  });

  emptyState.hidden = visibleCount !== 0;
});
