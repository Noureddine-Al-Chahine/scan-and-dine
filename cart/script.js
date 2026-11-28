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
        let imagePath = "../food-details/" + item.image;

        // Get the selected customization names
        let extras = item.extras.map(function(extra) {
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