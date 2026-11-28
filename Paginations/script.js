const cardsPerPage = 4; // Number of cards to display per page.
const dataContainer = document.getElementById("data-container");
const pagination = document.getElementById("pagination");
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const pageNumbers = document.getElementById("page-numbers");
const pageLinks = document.querySelectorAll(".page-link");

const cards = Array.from(dataContainer.getElementsByClassName("card"));
// console.log(cards.length);

// Calculate the total number of cards.
const totalNumberOfPages = Math.ceil(cards.length / cardsPerPage); // Math.ceil() it rounds a number UP to the nearest whole number (integer).
let currentPage = 1;

// Function to display cards for a specific page.
function displayPage(page) {
  const startIndex = (page - 1) * currentPage;
  //   console.log(startIndex)
  const endIndex = startIndex + cardsPerPage;
  //   console.log(endIndex)
  cards.forEach((card, index) => {
    if (index >= startIndex && index < endIndex) card.style.display = "block";
    else card.style.display = "none";
  });
}

// Function to update pagination buttons and page numbers.
function updatePagination() {
  pageNumbers.textContent = `Page ${currentPage} of ${totalNumberOfPages}`;
  prevButton.disabled = currentPage === 1;
  nextButton.disabled = currentPage === totalNumberOfPages;
  pageLinks.forEach((link) => {
    const page = parseInt(link.getAttribute("data-page"));
    link.classList.toggle("active", page === currentPage);
  });
}

prevButton.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    displayPage(currentPage);
    updatePagination();
  }
});

nextButton.addEventListener("click", () => {
  if (currentPage < totalNumberOfPages) {
    currentPage++;
    displayPage(currentPage);
    updatePagination();
  }
});

pageLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const page = parseInt(link.getAttribute("data-page"));
    // console.log(page);
    if (page !== currentPage) {
      currentPage = page;
      displayPage(currentPage);
      updatePagination();
    }
  });
});

displayPage(currentPage);
updatePagination();
