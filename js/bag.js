(function () {
  const bagRoot = document.getElementById("bagPage");
  const books = window.booksData || [];

  if (!bagRoot || books.length === 0) return;

  const bookId = Number(localStorage.getItem("bagBookId")) || 1;
  const quantity = Number(localStorage.getItem("bagQuantity")) || 2;
  const book = books.find((item) => item.id === bookId) || books[0];
  const subtotal = book.price * quantity;

  bagRoot.innerHTML = `
    <div class="breadcrumb">
      <a href="index.html">Home</a>
      <span>/</span>
      <strong>Bag</strong>
    </div>

    <h1 class="page-title">Your bag</h1>

    <section class="bag-layout">
      <article class="bag-item">
        <div class="bag-cover" style="background:${book.coverColor}"></div>
        <div class="bag-info">
          <h2>${book.title}</h2>
          <p>${book.author}</p>
          <button type="button">Remove</button>
        </div>
        <div class="quantity-control">
          <button type="button">-</button>
          <strong>${quantity}</strong>
          <button type="button">+</button>
        </div>
        <strong class="bag-line-price">$${subtotal.toFixed(2)}</strong>
      </article>

      <aside class="order-summary">
        <h2>Order summary</h2>
        <div><span>Subtotal (${quantity} items)</span><strong>$${subtotal.toFixed(2)}</strong></div>
        <div><span>Shipping</span><strong>Free</strong></div>
        <div class="summary-total"><span>Total</span><strong>$${subtotal.toFixed(2)}</strong></div>
        <button type="button">Checkout</button>
        <p>You’ll be asked to sign in to complete your order.</p>
      </aside>
    </section>
  `;
})();
