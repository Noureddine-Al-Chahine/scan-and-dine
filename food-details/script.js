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