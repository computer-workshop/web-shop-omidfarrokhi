const paymentForm = document.querySelector("#payment-form");

const moneyText = (cents) => `$${(cents / 100).toFixed(2)}`;

if (paymentForm) {
  paymentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!paymentForm.reportValidity()) return;

    const cart = window.KaafiStore.getCart();
    if (!cart.length) {
      window.alert("Your cart is empty. Add a product before checkout.");
      window.location.href = "products.html";
      return;
    }

    const order = {
      id: `KAFI-${Date.now()}`,
      date: new Date().toISOString(),
      customer: paymentForm.elements.name.value.trim(),
      email: paymentForm.elements.email.value.trim(),
      address: paymentForm.elements.address.value.trim(),
      items: cart.map(({ id, name, price, qty }) => ({ id, name, price, qty })),
      total: cart.reduce((sum, item) => sum + Number(item.price) * Number(item.qty), 0),
      status: "Processing"
    };

    if (!window.KaafiStore.saveOrders([...window.KaafiStore.getOrders(), order])) {
      window.alert("We could not save your order in this browser. Please try again.");
      return;
    }
    window.KaafiStore.saveCart([]);
    window.location.href = `success.html?id=${encodeURIComponent(order.id)}`;
  });
}

const confirmationReference = document.querySelector("#confirmation-reference");
if (confirmationReference && window.KaafiStore) {
  const orderId = new URLSearchParams(window.location.search).get("id");
  const order = window.KaafiStore.getOrders().find((item) => item.id === orderId);
  if (order) confirmationReference.textContent = `#${order.id}`;
}
