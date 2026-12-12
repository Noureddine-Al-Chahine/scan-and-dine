
// ==========================================
// FOOD DETAILS - SCAN & DINE
// ==========================================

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
// DISPLAY SELECTED DISH
// ==========================================

if (selectedDish) {

    document.getElementById("foodName").textContent =
        selectedDish.name;

    basePrice = parseFloat(selectedDish.price);

    document.getElementById("foodPrice").textContent =
        "$" + basePrice.toFixed(2);

    document.getElementById("foodDescription").textContent =
        selectedDish.ingredients;

    document.getElementById("foodIngredients").textContent =
        selectedDish.ingredients;

    document.getElementById("foodImage").src =
        selectedDish.image;

    // Display available allergen information
    let allergensDisplay = document.getElementById("foodAllergens");

    if (Array.isArray(selectedDish.allergens)) {
        allergensDisplay.textContent =
            selectedDish.allergens.length
                ? "Contains: " + selectedDish.allergens.join(", ")
                : "No major allergens listed.";
    } else {
        allergensDisplay.textContent =
            "Allergen information is not available.";
    }
}

// ==========================================
// DISPLAY CUSTOMIZATION CHECKBOXES
// ==========================================

let dishName = selectedDish
    ? selectedDish.name
    : "The Ultimate Cheesy Smash Burger";

let options = customizationOptions[dishName] || [];

// Keep burger options for the original standalone burger
if (!selectedDish) {
    options = [
        { name: "Extra Cheese", price: 1.50 },
        { name: "Extra Patty", price: 3.00 },
        { name: "Extra Sauce", price: 0.75 },
        { name: "No Onions", price: 0 }
    ];
}

customizationSection.innerHTML = "<h3>Customize Your Meal</h3>";

options.forEach(function(option) {

    let label = document.createElement("label");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = option.name;
    checkbox.dataset.price = option.price;

    label.appendChild(checkbox);

    label.appendChild(
        document.createTextNode(" " + option.name + " ")
    );

    if (option.price > 0) {
        let priceSpan = document.createElement("span");
        priceSpan.className = "extra-price";
        priceSpan.textContent = "+$" + option.price.toFixed(2);
        label.appendChild(priceSpan);
    }

    customizationSection.appendChild(label);
});

if (options.length === 0) {
    customizationSection.style.display = "none";
} else {
    customizationSection.style.display = "";
}

// Get newly generated checkboxes
let checkboxes = customizationSection.querySelectorAll(
    'input[type="checkbox"]'
);

// ==========================================
// CALCULATE TOTAL PRICE
// ==========================================

function calculateTotal() {

    let extrasPrice = 0;

    checkboxes.forEach(function(option) {
        if (option.checked) {
            extrasPrice += Number(option.dataset.price);
        }
    });

    let total = (basePrice + extrasPrice) * quantity;

    totalPriceDisplay.textContent = "$" + total.toFixed(2);
}

// ==========================================
// QUANTITY BUTTONS
// ==========================================

increaseButton.addEventListener("click", function() {
    quantity++;
    quantityDisplay.textContent = quantity;
    calculateTotal();
});

decreaseButton.addEventListener("click", function() {
    if (quantity > 1) {
        quantity--;
        quantityDisplay.textContent = quantity;
        calculateTotal();
    }
});

checkboxes.forEach(function(option) {
    option.addEventListener("change", calculateTotal);
});

// ==========================================
// ADD TO CART
// ==========================================

document.getElementById("addToCart").addEventListener("click", function() {

    let selectedExtras = [];
    let extrasPrice = 0;

    checkboxes.forEach(function(option) {
        if (option.checked) {
            selectedExtras.push({
                name: option.value,
                price: Number(option.dataset.price)
            });

            extrasPrice += Number(option.dataset.price);
        }
    });

    let unitPrice = basePrice + extrasPrice;

    let cartItem = {
        name: document.getElementById("foodName").textContent.trim(),
        image: document.getElementById("foodImage").getAttribute("src"),
        basePrice: basePrice,
        unitPrice: unitPrice,
        quantity: quantity,
        extras: selectedExtras,
        total: unitPrice * quantity
    };

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(cartItem);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Your food has been added to the cart!");
});

calculateTotal();