(function () {
  const signInButtons = document.querySelectorAll(".btn-sign");

  if (signInButtons.length === 0) return;

  const modal = document.createElement("div");
  modal.className = "signin-modal";
  modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `
    <div class="signin-modal__overlay" data-close-signin></div>
    <section class="signin-modal__card" role="dialog" aria-modal="true" aria-labelledby="signinTitle">
      <div class="signin-modal__top">
        <div class="signin-modal__logo">P</div>
        <button class="signin-modal__close" type="button" aria-label="Close sign in" data-close-signin>×</button>
      </div>

      <h2 id="signinTitle">Welcome back</h2>
      <p>Sign in to access your bag, orders and wishlist.</p>

      <form class="signin-form">
        <label>
          <span>Email</span>
          <input type="email" placeholder="you@example.com" autocomplete="email" />
        </label>

        <label>
          <span>Password</span>
          <input type="password" placeholder="••••••••" autocomplete="current-password" />
        </label>

        <button type="submit">Sign in</button>
      </form>

      <p class="signin-modal__signup">New here? <a href="#">Create an account</a></p>
    </section>
  `;

  document.body.appendChild(modal);

  const firstInput = modal.querySelector("input");

  const openModal = () => {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    setTimeout(() => firstInput.focus(), 50);
  };

  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  };

  signInButtons.forEach((button) => {
    button.addEventListener("click", openModal);
  });

  modal.querySelectorAll("[data-close-signin]").forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  modal.querySelector(".signin-form").addEventListener("submit", (event) => {
    event.preventDefault();
    closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
})();
