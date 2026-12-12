// Original price of the burger
let basePrice = 12.99;

// Starting quantity
let quantity = 1;

// Get the HTML elements
let quantityDisplay = document.getElementById("quantity");
let totalPriceDisplay = document.getElementById("totalPrice");

let increaseButton = document.getElementById("increase");
let decreaseButton = document.getElementById("decrease");

// Get all customization checkboxes
let customizationOptions = document.querySelectorAll(
    '.customization input[type="checkbox"]'
);
// ==========================================
// GET THE SELECTED DISH FROM THE MENU
// ==========================================

// Retrieve the dish selected on the Menu page
let selectedDish = JSON.parse(localStorage.getItem("selectedDish"));

// If a dish was selected, display its information
if (selectedDish) {

    // Update the food name
    document.getElementById("foodName").textContent = selectedDish.name;
    // Update the description using the selected dish information
    document.getElementById("foodDescription").textContent =
    selectedDish.ingredients;

    // Convert the price from text to a number
    basePrice = Number(selectedDish.price.replace("$", ""));

    // Update the displayed price
    document.getElementById("foodPrice").textContent =
        "$" + basePrice.toFixed(2);

    // Update the ingredients
    document.getElementById("foodIngredients").textContent =
        selectedDish.ingredients;

    // Update the food picture
    document.getElementById("foodImage").src =
        "../" + selectedDish.image;

    // Hide burger-specific allergens
    document.getElementById("allergenSection").style.display = "none";

    // Hide burger-specific customization options
    document.getElementById("customizationSection").style.display = "none";
}
// Function to calculate the total price
function calculateTotal() {

    let extrasPrice = 0;

    customizationOptions.forEach(function(option) {

        if (option.checked) {
            extrasPrice += Number(option.dataset.price);
        }

    });

    let total = (basePrice + extrasPrice) * quantity;

    totalPriceDisplay.textContent = "$" + total.toFixed(2);
}

// Increase quantity
increaseButton.addEventListener("click", function() {

    quantity++;

    quantityDisplay.textContent = quantity;

    calculateTotal();
});

// Decrease quantity
decreaseButton.addEventListener("click", function() {

    if (quantity > 1) {
        quantity--;

        quantityDisplay.textContent = quantity;

        calculateTotal();
    }
});

// Update price when customization changes
customizationOptions.forEach(function(option) {

    option.addEventListener("change", function() {
        calculateTotal();
    });

});

// Calculate starting total
calculateTotal();
// Get the Add to Cart button
let addToCartButton = document.getElementById("addToCart");

// Add food to cart when button is clicked
addToCartButton.addEventListener("click", function() {

    // Get food information from HTML
    let foodName = document.getElementById("foodName").textContent.trim();

    let foodImage = document.getElementById("foodImage").getAttribute("src");

    // Create an empty array for selected extras
    let selectedExtras = [];

    let extrasPrice = 0;

    // Check which extras the customer selected
    customizationOptions.forEach(function(option) {

        if (option.checked) {

            selectedExtras.push({
                name: option.value,
                price: Number(option.dataset.price)
            });

            extrasPrice += Number(option.dataset.price);
        }

    });

    // Calculate prices
    let unitPrice = basePrice + extrasPrice;

    let total = unitPrice * quantity;

    // Create a food object
    let cartItem = {
        name: foodName,
        image: foodImage,
        basePrice: basePrice,
        extras: selectedExtras,
        quantity: quantity,
        unitPrice: unitPrice,
        total: total
    };

    // Retrieve the existing cart
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Add the selected food
    cart.push(cartItem);

    // Save the updated cart
    localStorage.setItem("cart", JSON.stringify(cart));

    // Confirmation message
    alert("Your food has been added to the cart!");

});
