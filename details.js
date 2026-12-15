let basePrice = 12.99;
let quantity = 1;
let quantityDisplay = document.getElementById("quantity");
let totalPriceDisplay = document.getElementById("totalPrice");
let increaseButton = document.getElementById("increase");
let decreaseButton = document.getElementById("decrease");
let customizationSection = document.getElementById("customizationSection");

// Get the selected dish from the menu
let selectedDish = JSON.parse(localStorage.getItem("selectedDish"));

// ==========================================
// CUSTOMIZATION OPTIONS FOR EACH DISH
// ==========================================

const customizationOptions = {

    "Chicken Burger with Fries": [
        { name: "Extra Cheese", price: 1.50 },
        { name: "Extra Chicken Patty", price: 3.00 },
        { name: "Extra Sauce", price: 0.75 },
        { name: "No Onions", price: 0 }
    ],

    "Margarita Pizza": [
        { name: "Extra Cheese", price: 1.50 },
        { name: "Extra Olives", price: 0.75 },
        { name: "Extra Mushrooms", price: 1.00 }
    ],

    "Chicken Alfredo Pasta": [
        { name: "Extra Chicken", price: 2.50 },
        { name: "Extra Parmesan", price: 1.00 },
        { name: "Extra Sauce", price: 0.75 }
    ],

    "Beef Lasagna": [
        { name: "Extra Cheese", price: 1.50 },
        { name: "Extra Beef", price: 2.50 },
        { name: "Extra Sauce", price: 0.75 }
    ],

    "Creamy Garlic Parmesan Pasta": [
        { name: "Extra Parmesan", price: 1.00 },
        { name: "Extra Sauce", price: 0.75 },
        { name: "Add Chicken", price: 2.50 }
    ],

    "Baked Salmon with Garlic Butter": [
        { name: "Extra Garlic Butter", price: 0.75 },
        { name: "Extra Vegetables", price: 1.00 },
        { name: "Extra Lemon", price: 0 }
    ],

    "Grilled Lemon Herb Chicken": [
        { name: "Extra Chicken", price: 3.00 },
        { name: "Extra Vegetables", price: 1.00 },
        { name: "Extra Lemon", price: 0 }
    ],

    "Chicken Shawarma Plate": [
        { name: "Extra Garlic Sauce", price: 0.75 },
        { name: "Extra Fries", price: 1.50 },
        { name: "Extra Pickles", price: 0 }
    ],

    "Vegetable Stir-Fry with Rice": [
        { name: "Extra Rice", price: 1.50 },
        { name: "Extra Vegetables", price: 1.00 },
        { name: "Extra Sauce", price: 0.75 }
    ],

    "Chicken Caesar Salad": [
        { name: "Extra Chicken", price: 2.50 },
        { name: "Extra Parmesan", price: 1.00 },
        { name: "Extra Dressing", price: 0.50 },
        { name: "No Croutons", price: 0 }
    ],

    "Classic Greek Salad": [
        { name: "Extra Feta", price: 1.00 },
        { name: "Extra Olives", price: 0.75 },
        { name: "Extra Dressing", price: 0.50 },
        { name: "No Onions", price: 0 }
    ],

    "Traditional Fattoush": [
        { name: "Extra Pita Chips", price: 0.50 },
        { name: "Extra Dressing", price: 0.50 },
        { name: "No Onions", price: 0 }
    ],

    "Cheesy Garlic Bread": [
        { name: "Extra Cheese", price: 1.00 },
        { name: "Extra Garlic Butter", price: 0.75 }
    ],

    "Crispy Mozzarella Sticks": [
        { name: "Extra Marinara Sauce", price: 0.50 },
        { name: "Extra Cheese Dip", price: 0.75 }
    ],

    "Loaded Cheese Fries": [
        { name: "Extra Cheese", price: 1.00 },
        { name: "Extra Jalapenos", price: 0.50 },
        { name: "Extra Ranch", price: 0.50 }
    ],

    "Classic Tiramisu": [
        { name: "Extra Cocoa", price: 0 },
        { name: "Extra Mascarpone Cream", price: 1.00 }
    ],

    "Molten Chocolate Lava Cake": [
        { name: "Extra Ice Cream", price: 1.50 },
        { name: "Extra Chocolate Sauce", price: 0.75 }
    ],

    "Fresh Lemon Mint Lemonade": [
        { name: "Less Ice", price: 0 },
        { name: "No Sugar", price: 0 },
        { name: "Extra Mint", price: 0.50 }
    ],

    "Strawberry Mojito Mocktail": [
        { name: "Less Ice", price: 0 },
        { name: "Extra Strawberries", price: 1.00 },
        { name: "Extra Mint", price: 0.50 }
    ],

    "Iced Caramel Latte": [
        { name: "Less Ice", price: 0 },
        { name: "Extra Caramel", price: 0.50 },
        { name: "Extra Espresso Shot", price: 1.00 }
    ],

    "Classic Mango Smoothie": [
        { name: "Extra Mango", price: 1.00 },
        { name: "No Added Sugar", price: 0 },
        { name: "Extra Milk", price: 0.50 }
    ]
};

// ==========================================
// DISPLAY THE SELECTED DISH
// ==========================================

if (selectedDish) {

    document.getElementById("foodName").textContent = selectedDish.name;

    basePrice = parseFloat(selectedDish.price);

    document.getElementById("foodPrice").textContent =
        "$" + basePrice.toFixed(2);

    document.getElementById("foodDescription").textContent =
        selectedDish.ingredients;

    document.getElementById("foodIngredients").textContent =
        selectedDish.ingredients;

    document.getElementById("foodImage").src = selectedDish.image;

    // Display allergens
    let allergens = selectedDish.allergens;

    if (Array.isArray(allergens)) {
        document.getElementById("foodAllergens").textContent =
            allergens.length > 0
                ? "Contains: " + allergens.join(", ")
                : "No major allergens listed.";
    } else {
        document.getElementById("foodAllergens").textContent =
            "Allergen information is not available.";
    }
}

// DISPLAY CUSTOMIZATIONS


let dishName = selectedDish
    ? selectedDish.name
    : "The Ultimate Cheesy Smash Burger";

let options = customizationOptions[dishName] || [];

// Default burger options
if (!selectedDish) {
    options = [
        { name: "Extra Cheese", price: 1.50 },
        { name: "Extra Patty", price: 3.00 },
        { name: "Extra Sauce", price: 0.75 },
        { name: "No Onions", price: 0 }
    ];
}

// Create customization checkboxes
customizationSection.innerHTML = "<h3>Customize Your Meal</h3>";

options.forEach(function(option) {

    customizationSection.innerHTML += `
        <label>
            <input type="checkbox"
                   value="${option.name}"
                   data-price="${option.price}">

            ${option.name}

            <span class="extra-price">
                ${option.price > 0 ? "+$" + option.price.toFixed(2) : ""}
            </span>
        </label>
    `;
});

// Hide section if there are no options
if (options.length === 0) {
    customizationSection.style.display = "none";
} else {
    customizationSection.style.display = "";
}

// GET SELECTED EXTRAS

function getSelectedExtras() {

    let extras = [];

    let checkboxes = document.querySelectorAll(
        '#customizationSection input[type="checkbox"]:checked'
    );

    checkboxes.forEach(function(checkbox) {

        extras.push({
            name: checkbox.value,
            price: Number(checkbox.dataset.price)
        });

    });

    return extras;
}


// CALCULATE THE PRICE OF SELECTED EXTRAS

function getExtrasPrice() {

    let total = 0;

    getSelectedExtras().forEach(function(extra) {
        total += extra.price;
    });

    return total;
}
// CALCULATE TOTAL

function calculateTotal() {
    let total = (basePrice + getExtrasPrice()) * quantity;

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
// Update total when extras change
customizationSection.addEventListener("change", calculateTotal);

// ADD TO CART

document.getElementById("addToCart").addEventListener("click", function() {

    // Get selected extras
    let extras = getSelectedExtras();

    // Calculate price of one item
    let unitPrice = basePrice + getExtrasPrice();

    // Create cart item
    let cartItem = {
        name: document.getElementById("foodName").textContent.trim(),
        image: document.getElementById("foodImage").getAttribute("src"),
        basePrice: basePrice,
        unitPrice: unitPrice,
        quantity: quantity,
        extras: extras,
        total: unitPrice * quantity
    };

    // Get existing cart
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Add item to cart
    cart.push(cartItem);

    // Save cart
    localStorage.setItem("cart", JSON.stringify(cart));

    // Show confirmation
    alert("Your food has been added to the cart!");
});

// Calculate starting price
calculateTotal();