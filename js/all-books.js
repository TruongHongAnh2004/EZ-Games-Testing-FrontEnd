const booksGrid = document.getElementById("booksGrid");
const genreButtons = document.querySelectorAll("[data-genre]");
const sortSelect = document.getElementById("sortBooks");
const books = window.booksData || [];

const renderBookCard = (book) => `
  <a class="book-card book-card-link" href="book-detail.html?id=${book.id}">
    <div class="book-cover" style="background:${book.coverColor}">
      ${
        book.tag
          ? `<span class="book-tag ${book.tag === "NEW" ? "new" : ""}">${book.tag}</span>`
          : ""
      }
      <div>
        <h3>${book.title}</h3>
        <p>${book.author}</p>
      </div>
    </div>

    <div class="book-info">
      <h4 class="book-title">${book.title}</h4>
      <div class="book-author">${book.author}</div>
      <div class="book-footer">
        <div>
          <span class="price">$${book.price.toFixed(2)}</span>
          ${
            book.originalPrice
              ? `<span class="original-price">$${book.originalPrice.toFixed(2)}</span>`
              : ""
          }
        </div>
        <div class="rating">★ ${book.rating}</div>
      </div>
    </div>
  </a>
`;

window.renderBookCard = renderBookCard;

const renderBooks = () => {
  const activeGenre = document.querySelector("[data-genre].active")?.dataset.genre || "All";
  const sortValue = sortSelect?.value || "featured";
  let visibleBooks =
    activeGenre === "All"
      ? [...books]
      : books.filter((book) => book.genre === activeGenre);

  if (sortValue === "price-low") {
    visibleBooks.sort((a, b) => a.price - b.price);
  }

  if (sortValue === "price-high") {
    visibleBooks.sort((a, b) => b.price - a.price);
  }

  if (sortValue === "rating") {
    visibleBooks.sort((a, b) => b.rating - a.rating);
  }

  booksGrid.innerHTML = visibleBooks.map(renderBookCard).join("");
};

if (booksGrid) {
  genreButtons.forEach((button) => {
    button.addEventListener("click", () => {
      genreButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderBooks();
    });
  });

  sortSelect?.addEventListener("change", renderBooks);
  renderBooks();
}
