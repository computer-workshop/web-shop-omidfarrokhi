(() => {
  const CART_KEY = "kaafi-cart";
  const ORDERS_KEY = "kaafi-orders";

  const readList = (key) => {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const writeList = (key, value) => {
    if (!Array.isArray(value)) return false;
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  };

  const getCart = () => readList(CART_KEY);
  const saveCart = (cart) => {
    const saved = writeList(CART_KEY, cart);
    if (saved) updateCartCount();
    return saved;
  };
  const getOrders = () => readList(ORDERS_KEY);
  const saveOrders = (orders) => writeList(ORDERS_KEY, orders);

  const updateCartCount = () => {
    const count = getCart().reduce((total, item) => total + Math.max(0, Number(item.qty) || 0), 0);
    document.querySelectorAll("#cart-count").forEach((badge) => {
      badge.textContent = String(count);
    });
  };

  window.KaafiStore = { getCart, saveCart, getOrders, saveOrders, updateCartCount };
  updateCartCount();
})();
