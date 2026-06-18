//Genre books
const genres = books.reduce((acc, book) => {
  const existing = acc.find((item) => item.genre === book.genre);

  if (existing) {
    existing.count++;
  } else {
    acc.push({
      genre: book.genre,
      count: 1,
      coverColor: book.coverColor,
    });
  }

  return acc;
}, []);

const genreContainer = document.querySelector(".genre-grid");

genreContainer.innerHTML = genres
  .map(
    ({ genre, count, coverColor }) => `
      <button 
        class="genre-card"
        style="background-color: ${coverColor};"
      >
        <h3 class="genre-card__name">${genre}</h3>
        <p class="genre-card__count">${count} titles</p>
      </button>
    `,
  )
  .join("");