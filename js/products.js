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

const catalog = document.querySelector("#product-list");
if (catalog) {
  const cards = [...catalog.querySelectorAll(".product-card")];
  const searchInput = document.querySelector("#product-search");
  const filterButtons = [...document.querySelectorAll(".filter-button[data-category]")];
  const sortSelect = document.querySelector("#product-sort");
  const emptyMessage = document.querySelector("#product-empty");
  cards.forEach((card, index) => { card.dataset.originalOrder = String(index); });
  let selectedCategory = "all";

  const applyCatalogControls = () => {
    const query = (searchInput?.value || "").trim().toLocaleLowerCase();
    let visibleCount = 0;
    cards.forEach((card) => {
      const searchableText = `${card.querySelector("h2, h3")?.textContent || ""} ${card.querySelector("p")?.textContent || ""}`.toLocaleLowerCase();
      const matchesText = searchableText.includes(query);
      const matchesCategory = selectedCategory === "all" || card.dataset.category === selectedCategory;
      card.hidden = !(matchesText && matchesCategory);
      if (!card.hidden) visibleCount += 1;
    });
    if (emptyMessage) emptyMessage.hidden = visibleCount > 0;

    const sortMode = sortSelect?.value || "featured";
    const sortedCards = [...cards].sort((a, b) => {
      if (sortMode === "price-low" || sortMode === "price-high") {
        const delta = Number(a.dataset.price) - Number(b.dataset.price);
        return sortMode === "price-low" ? delta : -delta;
      }
      if (sortMode === "name") {
        return a.querySelector("h2, h3").textContent.localeCompare(b.querySelector("h2, h3").textContent);
      }
      return Number(a.dataset.originalOrder) - Number(b.dataset.originalOrder);
    });
    sortedCards.forEach((card) => catalog.append(card));
  };

  searchInput?.addEventListener("input", applyCatalogControls);
  document.querySelector(".catalog-search")?.addEventListener("submit", (event) => event.preventDefault());
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectedCategory = button.dataset.category;
      filterButtons.forEach((filter) => {
        const isSelected = filter === button;
        filter.classList.toggle("is-active", isSelected);
        filter.setAttribute("aria-pressed", String(isSelected));
      });
      applyCatalogControls();
    });
  });
  sortSelect?.addEventListener("change", applyCatalogControls);
  applyCatalogControls();
}
