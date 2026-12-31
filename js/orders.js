const orderTableBody = document.querySelector(".orders-table tbody");
const orderTableWrap = document.querySelector(".orders-table-wrap");
const emptyOrders = document.querySelector("#orders-empty");

if (orderTableBody && window.KaafiStore) {
  const orders = window.KaafiStore.getOrders().slice().reverse();
  orderTableBody.replaceChildren();
  if (orderTableWrap) orderTableWrap.hidden = orders.length === 0;
  if (emptyOrders) emptyOrders.hidden = orders.length !== 0;

  orders.forEach((order) => {
    const row = document.createElement("tr");
    const values = [
      { label: "Order", value: `#${order.id}`, heading: true },
      { label: "Date", value: new Date(order.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) },
      { label: "Items", value: order.items.map((item) => `${item.name} × ${item.qty}`).join(", ") },
      { label: "Total", value: `$${(order.total / 100).toFixed(2)}` },
      { label: "Status", value: order.status || "Processing" }
    ];
    values.forEach(({ label, value, heading }) => {
      const cell = document.createElement(heading ? "th" : "td");
      if (heading) cell.scope = "row";
      cell.dataset.label = label;
      cell.textContent = value;
      row.append(cell);
    });
    orderTableBody.append(row);
  });
}
