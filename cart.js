// ==========================================
// GET THE SAVED SHOPPING CART
// ==========================================

// Retrieve cart data from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Get the HTML element where items will appear
let cartItems = document.getElementById("cartItems");


// ==========================================
// DISPLAY SHOPPING CART
// ==========================================

function displayCart() {

    // Clear previous cart content
    cartItems.innerHTML = "";

    // Check if the cart is empty
    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your shopping cart is empty.</p>";
        return;
    }

    // Go through every item in the cart
    cart.forEach(function(item) {

        // Create a div for each food item
        let foodDiv = document.createElement("div");

        foodDiv.className = "cart-item";

        // Correct the image path
        let imagePath = "../food-details/" + item.image;

        // Get selected customization names
        let extras = item.extras.map(function(extra) {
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

                <h4>$${item.total.toFixed(2)}</h4>

                <button type="button" class="remove-btn">
                    Remove Item
                </button>

            </div>
        `;

        // Add the food item to the page
        cartItems.appendChild(foodDiv);


        // ==================================
        // INCREASE QUANTITY
        // ==================================

        foodDiv.querySelector(".increase-btn").addEventListener("click", function() {

            item.quantity++;

            item.total = item.unitPrice * item.quantity;

            saveCart();
        });


        // ==================================
        // DECREASE QUANTITY
        // ==================================

        foodDiv.querySelector(".decrease-btn").addEventListener("click", function() {

            if (item.quantity > 1) {

                item.quantity--;

                item.total = item.unitPrice * item.quantity;

                saveCart();
            }

        });


        // ==================================
        // REMOVE ITEM
        // ==================================

        foodDiv.querySelector(".remove-btn").addEventListener("click", function() {

            cart = cart.filter(function(cartItem) {
                return cartItem !== item;
            });

            saveCart();
        });

    });

}

<<<<<<< HEAD:cart.js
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
    window.location.href = "tracking.html";
});
=======

// ==========================================
// CALCULATE CART TOTAL
// ==========================================

function updateCartTotal() {

    let subtotal = 0;

    // Add all item totals
    cart.forEach(function(item) {
        subtotal += item.unitPrice * item.quantity;
    });

    // Update subtotal
    document.getElementById("subtotal").textContent =
        "$" + subtotal.toFixed(2);

    // Update grand total
    document.getElementById("grandTotal").textContent =
        "$" + subtotal.toFixed(2);
}


// ==========================================
// SAVE SHOPPING CART
// ==========================================

function saveCart() {

    // Save updated cart
    localStorage.setItem("cart", JSON.stringify(cart));

    // Refresh cart items
    displayCart();

    // Recalculate total
    updateCartTotal();
}


// ==========================================
// CONFIRM ORDER
// ==========================================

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
        orderTotal += item.unitPrice * item.quantity;
    });

    // Generate order number
    let orderNumber = "SD-" + Date.now();

    // Create confirmed order object
    let order = {
        orderNumber: orderNumber,
        tableNumber: Number(tableNumber),
        items: cart,
        total: Number(orderTotal.toFixed(2)),
        status: "Received",
        orderDate: new Date().toISOString()
    };

    // Save current order
    localStorage.setItem("currentOrder", JSON.stringify(order));

    // Retrieve previous orders
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    // Add the new order
    orders.push(order);

    // Save order history
    localStorage.setItem("orders", JSON.stringify(orders));

    // Clear shopping cart
    cart = [];

    localStorage.removeItem("cart");

    // Update cart display
    displayCart();

    updateCartTotal();

    // Confirmation message
    alert("Order confirmed successfully! Your order number is " + orderNumber);

    // Redirect to Page 6 when available
    // window.location.href = "../order-summary/index.html";

});


// ==========================================
// DISPLAY CART WHEN PAGE LOADS
// ==========================================

displayCart();

updateCartTotal();
>>>>>>> origin/hala-food-cart:cart/script.js
