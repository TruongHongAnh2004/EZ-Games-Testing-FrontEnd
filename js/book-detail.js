(function () {
  const detailRoot = document.getElementById("bookDetail");
  const relatedGrid = document.getElementById("relatedBooksGrid");
  const books = window.booksData || [];

  if (!detailRoot || books.length === 0) return;

  const params = new URLSearchParams(window.location.search);
  const bookId = Number(params.get("id")) || 1;
  const book = books.find((item) => item.id === bookId) || books[0];
  const renderBookCard = (item) => `
    <a class="book-card book-card-link" href="book-detail.html?id=${item.id}">
      <div class="book-cover" style="background:${item.coverColor}">
        ${
          item.tag
            ? `<span class="book-tag ${item.tag === "NEW" ? "new" : ""}">${item.tag}</span>`
            : ""
        }
        <div>
          <h3>${item.title}</h3>
          <p>${item.author}</p>
        </div>
      </div>
      <div class="book-info">
        <h4 class="book-title">${item.title}</h4>
        <div class="book-author">${item.author}</div>
        <div class="book-footer">
          <div>
            <span class="price">$${item.price.toFixed(2)}</span>
            ${
              item.originalPrice
                ? `<span class="original-price">$${item.originalPrice.toFixed(2)}</span>`
                : ""
            }
          </div>
          <div class="rating">★ ${item.rating}</div>
        </div>
      </div>
    </a>
  `;

  document.title = `${book.title} | Pages & Co.`;

  detailRoot.innerHTML = `
    <div class="breadcrumb">
      <a href="index.html">Home</a>
      <span>/</span>
      <a href="books.html">Books</a>
      <span>/</span>
      <strong>${book.title}</strong>
    </div>

    <section class="detail-layout">
      <div class="detail-cover book-cover" style="background:${book.coverColor}">
        <div>
          <h3>${book.title}</h3>
          <p>${book.author}</p>
        </div>
      </div>

      <div class="detail-info">
        <span class="genre-pill">${book.genre}</span>
        <h1>${book.title}</h1>
        <p class="detail-author">by ${book.author}</p>
        <div class="detail-meta">★ ${book.rating} <span></span> ${book.pages} pages <span></span> ${book.year}</div>
        <div class="detail-price">
          $${book.price.toFixed(2)}
          ${
            book.originalPrice
              ? `<span>$${book.originalPrice.toFixed(2)}</span>`
              : ""
          }
        </div>
        <p class="detail-description">${book.description}</p>

        <div class="detail-actions">
          <button class="btn btn-add-bag" id="addToBag">Add to bag - $${book.price.toFixed(2)}</button>
          <button class="btn btn-wishlist">♡ Wishlist</button>
        </div>

        <dl class="book-specs">
          <div><dt>Format</dt><dd>${book.format}</dd></div>
          <div><dt>Pages</dt><dd>${book.pages}</dd></div>
          <div><dt>Published</dt><dd>${book.year}</dd></div>
          <div><dt>Publisher</dt><dd>${book.publisher}</dd></div>
          <div><dt>Language</dt><dd>${book.language}</dd></div>
          <div><dt>ISBN</dt><dd>${book.isbn}</dd></div>
        </dl>
      </div>
    </section>
  `;

  document.getElementById("addToBag").addEventListener("click", () => {
    localStorage.setItem("bagBookId", String(book.id));
    localStorage.setItem("bagQuantity", "2");
    window.location.href = "bag.html";
  });

  if (relatedGrid) {
    relatedGrid.innerHTML = books
      .filter((item) => item.id !== book.id)
      .slice(6, 8)
      .map(renderBookCard)
      .join("");
  }
})();
