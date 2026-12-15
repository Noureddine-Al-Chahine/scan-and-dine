
// home.js 

// Start an immediately invoked function.
(function () {

    // Array containing the names of the spice levels.
    const spiceNames = ["Not spicy", "Mild", "Medium", "Hot"];


    /* ---------- 0. QR link: index.html?table=5 ---------- */

    // Get the table number from the URL.
    const tableParam = new URLSearchParams(window.location.search).get("table");

    // If a table number exists in the URL, save it in localStorage.
    if (tableParam) localStorage.setItem("tableNumber", tableParam);


    /* ---------- 1. Table number ---------- */

    // Get the HTML element that displays the table number.
    const tableText = document.getElementById("tableText");

    // Get the table form.
    const tableForm = document.getElementById("tableForm");

    // Get the input field where the customer enters the table number.
    const tableInput = document.getElementById("tableInput");

    // Get the button used to change the table number.
    const changeTable = document.getElementById("changeTable");


    // Function to display the correct table information.
    function renderTable() {

        // Get the saved table number from localStorage.
        const t = localStorage.getItem("tableNumber");

        // Check if a table number is saved.
        if (t) {

            // Display the current table number.
            tableText.textContent = "📍 You are seated at Table " + t;

            // Hide the table form.
            tableForm.style.display = "none";

            // Show the change table button.
            changeTable.style.display = "inline-block";

        } else {

            // Display a message asking the customer to scan the QR code or enter a table number.
            tableText.textContent = "Scan the QR code on your table, or enter your table number:";

            // Show the table form.
            tableForm.style.display = "flex";

            // Hide the change table button.
            changeTable.style.display = "none";
        }
    }


    // Add a submit event listener to the table form.
    tableForm.addEventListener("submit", function (event) {

        // Prevent the form from refreshing the page.
        event.preventDefault();

        // Get the entered table number and remove extra spaces.
        const value = tableInput.value.trim();

        // Check that the input is not empty and the number is greater than zero.
        if (value !== "" && Number(value) > 0) {

            // Save the entered table number in localStorage.
            localStorage.setItem("tableNumber", value);

            // Update the table information on the page.
            renderTable();
        }
    });


    // Add a click event listener to the change table button.
    changeTable.addEventListener("click", function () {

        // Remove the saved table number from localStorage.
        localStorage.removeItem("tableNumber");

        // Clear the table input field.
        tableInput.value = "";

        // Update the page to show the table form again.
        renderTable();
    });


    // Call the function to display the table information when the page loads.
    renderTable();


    /* ---------- 2. Last order (only the order number is stored as plain text) ---------- */

    // Get the last order ID saved in localStorage.
    const lastId = localStorage.getItem("currentOrderId");

    // Check if a previous order ID exists.
    if (lastId) {

        // Display the last order number and a link to track the order.
        document.getElementById("activeOrder").innerHTML = `<div class="ft-order">
            <p><strong>Your last order: #${lastId}</strong></p>
            <a class="ft-btn" href="tracking.html?order=${lastId}">Track order</a>
        </div>`;
    }


    /* ---------- 3. Chef's picks (written directly here) ---------- */

    // Array containing the chef's recommended food items.
    const picks = [

        // Food information: name, price, image, allergens, spice level, and calories.
        { name: "Baked Salmon with Garlic Butter", price: "19.00$", image: "menu-images/baked-salmon-with-garlic-butter.webp", allergens: ["fish", "dairy"], spice: 0, calories: 520 },

        // Food information for chicken shawarma plate.
        { name: "Chicken Shawarma Plate", price: "10.00$", image: "menu-images/chicken-shawarma-plate.webp", allergens: ["gluten"], spice: 2, calories: 720 },

        // Food information for grilled lemon herb chicken.
        { name: "Grilled Lemon Herb Chicken", price: "11.50$", image: "menu-images/grilled-lemon-herb-chicken.jpg", allergens: [], spice: 0, calories: 380 },

        // Food information for margarita pizza.
        { name: "Margarita Pizza", price: "9.50$", image: "menu-images/margarita-pizza.webp", allergens: ["gluten", "dairy"], spice: 0, calories: 720 },

        // Food information for classic tiramisu.
        { name: "Classic Tiramisu", price: "6.50$", image: "menu-images/classic-tiramisu.webp", allergens: ["gluten", "dairy", "eggs"], spice: 0, calories: 450 }
    ];


    // Create an empty string to store the generated HTML.
    let html = "";

    // Loop through every food item in the picks array.
    picks.forEach(function (d) {

        // Check if the current food item contains any allergens.
        const allergens = d.allergens.length

            // If allergens exist, create a badge for each allergen.
            ? d.allergens.map(function (a) { return `<span class="ft-badge ft-allergen">Contains ${a}</span>`; }).join("")

            // If there are no allergens, display a message.
            : `<span class="ft-badge">No major allergens</span>`;

        // Add the current food card to the HTML string.
        html += `<article class="ft-card">
            <img src="${d.image}" alt="${d.name}">
            <div class="ft-card-body">
                <h4>${d.name}</h4>
                <p class="ft-price">${d.price}</p>
                <div>${allergens}</div>
                <small>${spiceNames[d.spice]} | ${d.calories} kcal</small>
                <a class="ft-btn" href="details.html?name=${encodeURIComponent(d.name)}">View details</a>
            </div>
        </article>`;
    });


    // Get the homePicks element and display all the generated food cards.
    document.getElementById("homePicks").innerHTML = html;
    document.querySelectorAll("#homePicks .ft-btn").forEach(function(button) {

    button.addEventListener("click", function(event) {

        event.preventDefault();

        let dishName = new URL(button.href).searchParams.get("name");

        let dish = picks.find(function(item) {
            return item.name === dishName;
        });

        if (dish) {
            localStorage.setItem("selectedDish", JSON.stringify(dish));
            window.location.href = "details.html";
        }

    });

});


// End and execute the immediately invoked function.
})();
