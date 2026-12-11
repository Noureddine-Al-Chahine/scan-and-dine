// Orders are saved in localStorage as JSON under the key "orders":
// [ { "id": 1001, "table": 5, "items": [ {"name": "Pizza", "quantity": 2, "extras": []} ], "total": 25, "status": "Received" } ]
$(function () {
  const stages = ["Received", "Preparing", "Ready", "Served"];
  const waitMinutes = { Received: 15, Preparing: 10, Ready: 2, Served: 0 };

  // JSON.parse: saved text -> array
  function getOrders() {
    try { return JSON.parse(localStorage.getItem("orders")) || []; }
    catch (e) { return []; }
  }
  // JSON.stringify: array -> text for localStorage
  function saveOrders(orders) {
    localStorage.setItem("orders", JSON.stringify(orders));
  }

  function itemsText(order) {
    return order.items.map(function (i) {
      const extras = i.extras && i.extras.length ? " (" + i.extras.map(e => e.name || e).join(", ") + ")" : "";
      return (i.quantity || 1) + " x " + i.name + extras;
    }).join(", ");
  }

  // Customer view
  function showCustomer() {
    const id = $("#orderNum").val().trim();
    if (id === "") { $("#customer").html(""); return; }
    const order = getOrders().find(o => o.id == id);
    if (!order) {
      $("#customer").html(`<p class="ft-empty">Order ${id} was not found. Check the number on your Order Summary.</p>`);
      return;
    }
    const current = stages.indexOf(order.status);
    let steps = "";
    stages.forEach(function (s, i) {
      const cls = i < current ? "done" : (i === current ? "active" : "");
      steps += `<span class="ft-stage ${cls}">${s}</span>`;
    });
    const wait = order.status === "Served" ? "Enjoy your meal!" : "Estimated wait: about " + waitMinutes[order.status] + " min";
    $("#customer").html(`<div class="ft-order">
      <p><strong>Order #${order.id}</strong> | Table ${order.table}</p>
      <div>${steps}</div>
      <p>${wait}</p>
      <p>${itemsText(order)}</p>
    </div>`);
  }

  // Staff view
  function showStaff() {
    let html = "";
    getOrders().filter(o => o.status !== "Served").forEach(function (o) {
      const next = stages[stages.indexOf(o.status) + 1];
      html += `<div class="ft-order">
        <p><strong>Table ${o.table}</strong> | Order #${o.id} <span class="ft-pill">${o.status}</span></p>
        <p>${itemsText(o)}</p>
        <button class="ft-btn next" data-id="${o.id}">Mark as ${next}</button>
      </div>`;
    });
    $("#staff").html(html || `<p class="ft-empty">No active orders yet. New orders appear here automatically.</p>`);
  }

  // Staff clicks: move the order to the next stage
  $("#staff").on("click", ".next", function () {
    const orders = getOrders();
    const order = orders.find(o => o.id == $(this).data("id"));
    if (order && stages.indexOf(order.status) < stages.length - 1) {
      order.status = stages[stages.indexOf(order.status) + 1];
      saveOrders(orders);
    }
    refresh();
  });

  function refresh() { showCustomer(); showStaff(); }

  $("#trackBtn").click(showCustomer);
  $("#orderNum").on("keyup", showCustomer);
  setInterval(refresh, 2000);   // auto update every 2 seconds
  $("#orderNum").val(localStorage.getItem("currentOrderId") || "");
  refresh();
});