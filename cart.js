// Retrieve cart data from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];
// Get the HTML element where items will appear
let cartItems = document.getElementById("cartItems");
// DISPLAY SHOPPING CART
function displayCart() {

    // Clear previous cart content
    cartItems.innerHTML = "";
    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your shopping cart is empty.</p>";
        return;
    }
    // Go through every item in the cart
    cart.forEach(function(item) {

        // Create a div for each food item
        let foodDiv = document.createElement("div");

        foodDiv.className = "cart-item";
    let imagePath = item.image || "";

if (imagePath.startsWith("../")) {
    imagePath = imagePath.substring(3);
} else if (imagePath.startsWith("images/")) {
    imagePath = "food-details/" + imagePath;
}
    // Get selected customization names
    let extras = (item.extras || []).map(function(extra) {
       return extra.name;
      }).join(", ");

        // Display food information
        foodDiv.innerHTML = `
            <img src="${imagePath}"
                 alt="${item.name}"
                 class="cart-food-image">

            <div class="cart-food-info">

                <h4>${item.name}</h4>

                <p>Extras: ${extras || "None"}</p>

                <div class="cart-quantity">
                    <button type="button" class="decrease-btn">−</button>

                    <span>${item.quantity}</span>

                    <button type="button" class="increase-btn">+</button>
                </div>

                <h4>$${(Number(item.unitPrice ?? item.price ?? item.basePrice ?? 0) * item.quantity).toFixed(2)}</h4>

                <button type="button" class="remove-btn">
                    Remove Item
                </button>

            </div>
        `;

        // Add the food item to the page
        cartItems.appendChild(foodDiv);

        // INCREASE QUANTITY

        foodDiv.querySelector(".increase-btn").addEventListener("click", function() {

            item.quantity++;

           item.unitPrice = Number(item.unitPrice ?? item.price ?? item.basePrice ?? 0);
           item.total = item.unitPrice * item.quantity;

            saveCart();
        });
        
        // DECREASE QUANTITY

        foodDiv.querySelector(".decrease-btn").addEventListener("click", function() {

            if (item.quantity > 1) {

                item.quantity--;

                item.total = item.unitPrice * item.quantity;

                saveCart();
            }

        });
        // REMOVE ITEM

        foodDiv.querySelector(".remove-btn").addEventListener("click", function() {

            cart = cart.filter(function(cartItem) {
                return cartItem !== item;
            });

            saveCart();
        });

    });

}
// CALCULATE CART TOTAL

function updateCartTotal() {

    let subtotal = 0;

    // Add all item totals
    cart.forEach(function(item) {
        subtotal += Number(item.unitPrice ?? item.price ?? item.basePrice ?? 0) * item.quantity;
    });

    // Update subtotal
    document.getElementById("subtotal").textContent =
        "$" + subtotal.toFixed(2);

    // Update grand total
    document.getElementById("grandTotal").textContent =
        "$" + subtotal.toFixed(2);
}
// SAVE SHOPPING CART

function saveCart() {

    // Save updated cart
    localStorage.setItem("cart", JSON.stringify(cart));

    // Refresh cart items
    displayCart();

    // Recalculate total
    updateCartTotal();
    updateCartCount();
}
// Get Confirm Order button
let confirmOrderButton = document.getElementById("confirmOrder");

// When the customer clicks Confirm Order
confirmOrderButton.addEventListener("click", function() {

    // Get table number
    let tableNumber = document.getElementById("tableNumber").value;

    // Check if cart is empty
    if (cart.length === 0) {

        alert("Your cart is empty! Please add food before ordering.");

        return;
    }

    // Validate table number
    if (tableNumber.trim() === "" ||
        !Number.isInteger(Number(tableNumber)) ||
        Number(tableNumber) < 1) {

        alert("Please enter a valid table number.");

        return;
    }

    // Calculate final order total
    let orderTotal = 0;

    cart.forEach(function(item) {

      let price = Number(
        item.unitPrice ?? item.price ?? item.basePrice ?? 0
    );

    orderTotal += price * item.quantity;

});

// Get previous orders
let orders = JSON.parse(localStorage.getItem("orders")) || [];

// Generate a numeric order ID
let orderId = 1001;

orders.forEach(function(oldOrder) {
    if (Number(oldOrder.id) >= orderId) {
        orderId = Number(oldOrder.id) + 1;
    }
});

// Create the confirmed order
let order = {
    id: orderId,
    table: Number(tableNumber),
    items: cart,
    total: Number(orderTotal.toFixed(2)),
    status: "Received"
};

// Save the order
orders.push(order);

localStorage.setItem("orders", JSON.stringify(orders));
localStorage.setItem("currentOrder", JSON.stringify(order));
localStorage.setItem("currentOrderId", String(orderId));

// Prepare items for the Order Summary URL
let itemsText = cart.map(function(item) {

    let price = Number(item.unitPrice ?? item.price ?? item.basePrice ?? 0);
    let itemTotal = price * item.quantity;

    let extras = (item.extras || []).map(function(extra) {
        return extra.name;
    }).join(",");

    // Convert the image path so it works from the root Order Summary page
   let imagePath = item.image || "";

if (imagePath.startsWith("../")) {
    imagePath = imagePath.substring(3);
} else if (imagePath.startsWith("images/")) {
    imagePath = "food-details/" + imagePath;
}

    return [
        item.name,
        item.quantity,
        itemTotal.toFixed(2),
        imagePath,
        extras
    ].join(";");

}).join("|");

// Build the Order Summary URL
let params = new URLSearchParams();

params.set("order", orderId);
params.set("table", tableNumber);
params.set("total", orderTotal.toFixed(2));
params.set("items", itemsText);

// Empty the cart
cart = [];
localStorage.removeItem("cart");
updateCartCount();

// Update the display
displayCart();
updateCartTotal();

// Open Order Summary
window.location.href = "Order-summary.html?" + params.toString();

});
// Display the cart when the page loads
displayCart();
updateCartTotal();