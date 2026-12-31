const cartItemsElement = document.querySelector("#cart-items");
const cartEmptyElement = document.querySelector("#cart-empty");
const orderSummaryElement = document.querySelector(".order-summary");

const formatMoney = (cents) => `$${(cents / 100).toFixed(2)}`;

const renderCart = () => {
  if (!cartItemsElement || !window.KaafiStore) return;
  const cart = window.KaafiStore.getCart();
  cartItemsElement.replaceChildren();
  const isEmpty = cart.length === 0;
  if (cartEmptyElement) cartEmptyElement.hidden = !isEmpty;
  if (orderSummaryElement) orderSummaryElement.hidden = isEmpty;

  let subtotal = 0;
  cart.forEach((item) => {
    const quantity = Math.max(1, Number(item.qty) || 1);
    const price = Math.max(0, Number(item.price) || 0);
    subtotal += price * quantity;

    const row = document.createElement("article");
    row.className = "cart-item";
    row.dataset.id = item.id;

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.name;

    const info = document.createElement("div");
    info.className = "cart-item__info";
    const title = document.createElement("h2");
    title.textContent = item.name;
    const unitPrice = document.createElement("p");
    unitPrice.textContent = `${formatMoney(price)} each`;
    const linePrice = document.createElement("strong");
    linePrice.textContent = formatMoney(price * quantity);
    info.append(title, unitPrice, linePrice);

    const label = document.createElement("label");
    label.textContent = "Quantity";
    const input = document.createElement("input");
    input.type = "number";
    input.min = "1";
    input.max = "20";
    input.value = String(quantity);
    input.setAttribute("aria-label", `Quantity for ${item.name}`);
    input.dataset-cart-quantity = item.id;
    label.append(input);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "text-button";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", `Remove ${item.name} from cart`);
    remove.dataset-cart-remove = item.id;

    row.append(image, info, label, remove);
    cartItemsElement.append(row);
  });

  const amount = formatMoney(subtotal);
  document.querySelectorAll("#cart-subtotal, #cart-total").forEach((element) => {
    element.textContent = amount;
  });
};

cartItemsElement?.addEventListener("change", (event) => {
  const input = event.target.closest("[data-cart-quantity]");
  if (!input) return;
  const cart = window.KaafiStore.getCart();
  const item = cart.find((entry) => entry.id === input.dataset.cartQuantity);
  if (!item) return;
  item.qty = Math.min(20, Math.max(1, Number(input.value) || 1));
  window.KaafiStore.saveCart(cart);
  renderCart();
});

cartItemsElement?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-cart-remove]");
  if (!button) return;
  window.KaafiStore.saveCart(window.KaafiStore.getCart().filter((item) => item.id !== button.dataset.cartRemove));
  renderCart();
});

renderCart();
