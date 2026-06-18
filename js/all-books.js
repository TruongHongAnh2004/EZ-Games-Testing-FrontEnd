// All books
const booksGrid = document.getElementById("booksGrid");

booksGrid.innerHTML = books
  .map(
    (book) => `
      <article class="book-card">

        <div
          class="book-cover"
          style="background:${book.coverColor}"
        >

          ${
            book.tag
              ? `<span class="book-tag ${
                  book.tag === "NEW" ? "new" : ""
                }">${book.tag}</span>`
              : ""
          }

          <div>
            <h3>${book.title}</h3>
            <p>${book.author}</p>
          </div>

        </div>

        <div class="book-info">

          <h4 class="book-title">${book.title}</h4>

          <div class="book-author">
            ${book.author}
          </div>

          <div class="book-footer">

            <div>
              <span class="price">
                $${book.price.toFixed(2)}
              </span>

              ${
                book.originalPrice
                  ? `<span class="original-price">
                      $${book.originalPrice.toFixed(2)}
                    </span>`
                  : ""
              }
            </div>

            <div class="rating">
              ★ ${book.rating}
            </div>

          </div>

        </div>

      </article>
    `,
  )
  .join("");
