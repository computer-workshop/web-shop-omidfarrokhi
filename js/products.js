const addButtons = document.querySelectorAll("[data-add-to-cart]");

const parsePriceInCents = (text) => {
  const match = text.match(/\$\s*(\d+)(?:\.(\d{1,2}))?/);
  if (!match) return 0;
  return Number(match[1]) * 100 + Number((match[2] || "").padEnd(2, "0"));
};

const announceCartUpdate = (message) => {
  let status = document.querySelector("#cart-announcement");
  if (!status) {
    status = document.createElement("p");
    status.id = "cart-announcement";
    status.className = "cart-toast";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    document.body.append(status);
  }
  status.textContent = message;
  status.classList.add("is-visible");
  window.clearTimeout(status.hideTimer);
  status.hideTimer = window.setTimeout(() => status.classList.remove("is-visible"), 2400);
};

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");
    const productId = button.dataset.addToCart;
    const title = card?.querySelector("h2, h3")?.textContent.trim();
    const price = parsePriceInCents(card?.querySelector(".product-card__price strong")?.textContent || "");
    const image = card?.querySelector("img")?.getAttribute("src");
    if (!productId || !title || !price || !image) return;

    const cart = window.KaafiStore.getCart();
    const existing = cart.find((item) => item.id === productId);
    if (existing) existing.qty += 1;
    else cart.push({ id: productId, name: title, price, image, qty: 1 });

    if (window.KaafiStore.saveCart(cart)) announceCartUpdate(`${title} added to your cart.`);
    else announceCartUpdate("Could not save your cart. Please try again.");
  });
});
