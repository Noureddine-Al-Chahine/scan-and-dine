// Get the saved cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Get the HTML element where items will appear
let cartItems = document.getElementById("cartItems");

// Function to display the shopping cart
function displayCart() {

    // Clear the previous content
    cartItems.innerHTML = "";

    // Go through every item in the cart
    cart.forEach(function(item) {

        // Create a div for each food item
        let foodDiv = document.createElement("div");

        foodDiv.className = "cart-item";

        // Correct the image path for the cart folder
       
        let imagePath = item.image;

        // Get the selected customization names
        let extras = (item.extras || []).map(function(extra) {
            return extra.name;
        }).join(", ");

        // Display the food information
        foodDiv.innerHTML = `
            <img src="${imagePath}" alt="${item.name}" class="cart-food-image">

            <div class="cart-food-info">
                <h4>${item.name}</h4>

                <p>Extras: ${extras || "None"}</p>

                <p>Quantity: ${item.quantity}</p>

                <h4>$${item.total.toFixed(2)}</h4>
            </div>
        `;

        // Add the food item to the page
        cartItems.appendChild(foodDiv);

    });

}

// Display the cart when the page loads
displayCart();
document.getElementById("confirmOrder").addEventListener("click", function () {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const table = document.getElementById("tableNumber").value;
    if (cart.length === 0 || table === "") {
        alert("Add items and enter your table number.");
        return;
    }
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const id = 1001 + orders.length;
    const total = cart.reduce((sum, item) => sum + item.total, 0);
    orders.push({ id: id, table: Number(table), items: cart, total: total, status: "Received" });
    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.setItem("currentOrderId", id);
    localStorage.removeItem("cart");
    const items = cart.map(function (i) {
    return [i.name, i.quantity, i.total.toFixed(2), i.image,
            (i.extras || []).map(function (e) { return e.name; }).join(",")].join(";");
}).join("|");

window.location.href = "order-summary.html?order=" + id +
    "&table=" + table +
    "&total=" + total.toFixed(2) +
    "&items=" + encodeURIComponent(items);
});
