(function () {
const books = [
  {
    id: 1,
    title: "The Lighthouse Keeper",
    author: "Mara Elison",
    price: 18.0,
    originalPrice: 24.0, // Để làm gạch ngang giá cũ
    rating: 4.6,
    tag: "BESTSELLER", // Dùng để hiển thị nhãn màu vàng/xanh
    coverColor: "#2E5A44", // Màu nền của bìa sách
    genre: "Sci-Fi",
  },
  {
    id: 2,
    title: "Ashes in the Archive",
    author: "J. P. Crowe",
    price: 15.5,
    originalPrice: null,
    rating: 4.4,
    tag: null,
    coverColor: "#3F537D",
    genre: "Mystery",
  },
  {
    id: 3,
    title: "Orbital Drifwood",
    author: "Nadia Vance",
    price: 21.0,
    originalPrice: null, // Để làm gạch ngang giá cũ
    rating: 4.7,
    tag: "BESTSELLER", // Dùng để hiển thị nhãn màu vàng/xanh
    coverColor: "#407079", // Màu nền của bìa sách
    genre: "Biography",
  },
  {
    id: 4,
    title: "Th Quiet Economy",
    author: "Daniel Roth",
    price: 19.99,
    originalPrice: null,
    rating: 4.2,
    tag: null,
    coverColor: "#6F4A37",
    genre: "Fiction",
  },
  {
    id: 5,
    title: "Salt & Other Small Gods",
    author: "Imani Okafor",
    price: 13.0,
    originalPrice: null,
    rating: 4.8,
    tag: "NEW",
    coverColor: "#7E3C59",
    genre: "Poetry",
  },
  {
    id: 6,
    title: "Pip and the Paper Moon",
    author: "Lena Hart",
    price: 11.5,
    originalPrice: null,
    rating: 4.9,
    tag: "BESTSELLER",
    coverColor: "#A47A32",
    genre: "Children",
  },
  {
    id: 7,
    title: "A House of Borrowed Light",
    author: "Sofia Marchetti",
    price: 21.0,
    originalPrice: 22.0,
    rating: 4.5,
    tag: null,
    coverColor: "#5F4F74",
    genre: "Non-fiction",
  },
  {
    id: 8,
    title: "Hands in the Soil",
    author: "Greta Lindqvist",
    price: 23.0,
    originalPrice: null,
    rating: 4.3,
    tag: null,
    coverColor: "#2E5A44",
    genre: "Sci-Fi",
  },
  {
    id: 9,
    title: "The Saltmarsh Murder",
    author: "Edmund Pryce",
    price: 16.0,
    originalPrice: null,
    rating: 4.1,
    tag: null,
    coverColor: "#6F4A37",
    genre: "Fiction",
  },
  {
    id: 10,
    title: "Threads of the Void",
    author: "Kai Tanaka",
    price: 20.5,
    originalPrice: null,
    rating: 4.6,
    tag: "NEW",
    coverColor: "#3F537D",
    genre: "Mystery",
  },
  {
    id: 11,
    title: "Orbital Drifwood",
    author: "Nadia Vance",
    price: 21.0,
    originalPrice: null,
    rating: 4.7,
    tag: "BESTSELLER",
    coverColor: "#407079",
    genre: "Biography",
  },
  {
    id: 12,
    title: "Th Quiet Economy",
    author: "Daniel Roth",
    price: 19.99,
    originalPrice: null,
    rating: 4.2,
    tag: "NEW",
    coverColor: "#A47A32",
    genre: "Children",
  },
  {
    id: 13,
    title: "Salt & Other Small Gods",
    author: "Imani Okafor",
    price: 13.0,
    originalPrice: null,
    rating: 4.8,
    tag: "BESTSELLER",
    coverColor: "#6F4A37",
    genre: "Fiction",
  },
  {
    id: 14,
    title: "Pip and the Paper Moon",
    author: "Lena Hart",
    price: 11.5,
    originalPrice: null,
    rating: 4.9,
    tag: null,
    coverColor: "#5F4F74",
    genre: "Non-fiction",
  },
];

const renderBooks = (container, bookList) => {
  container.innerHTML = bookList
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
};

const featuredGrid = document.getElementById("featuredGrid");
const bestsellerGrid = document.getElementById("bestsellerGrid");
const bestsellerBooks = books.filter((book) => book.tag === "BESTSELLER");

if (featuredGrid) {
  renderBooks(featuredGrid, books.slice(0, 4));
}

if (bestsellerGrid) {
  renderBooks(bestsellerGrid, bestsellerBooks);
}
})();
