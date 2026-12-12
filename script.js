// JavaScript of Smart Menu Filters

const vegetarianId = document.getElementById("vegetarianId");
const veganId = document.getElementById("veganId");
const glutenFreeId = document.getElementById("glutenFreeId");
const nutFreeId = document.getElementById("nutFreeId");
const mildId = document.getElementById("mildId");
const mediumId = document.getElementById("mediumId");
const hotId = document.getElementById("hotId");
const calorieRange = document.getElementById("calorieRange");
const applyFiltersBtn = document.getElementById("applyFiltersBtn");
const cheesyId = document.getElementById("cheesyId");
const spicyId = document.getElementById("spicyId");
const healthySaladId = document.getElementById("healthySaladId");
const fillingId = document.getElementById("fillingId");
const findMealBtn = document.getElementById("findMealBtn");
const suggestedDishId = document.getElementById("suggestedDishId");
// Get the image inside the element with the class suggested-meal
const suggestedImage = document.querySelector(".suggested-meal img");
// Get the paragraph inside the element with the class suggestion-content
const suggestedText = document.querySelector(".suggestion-content p");
// Get all HTML elements that have the class recommendation-card
const cards = document.querySelectorAll(".recommendation-card ");


// Create an object containing the information about each dish
const dishes = {

    // First dish: Baked Salmon with Garlic Butter
    "Baked Salmon with Garlic Butter": {

        // This dish is not vegan
        vegan: false,

        // This dish is not vegetarian
        vegetarian: false,

        // This dish is gluten-free
        glutenFree: true,

        // This dish is nut-free
        nutFree: true,

        // This dish has mild spice level
        spicy: "mild",

        // This dish contains 700 calories
        calories: 700
    },

    // Second dish: Grilled Lemon Herb Chicken
    "Grilled Lemon Herb Chicken": {

        // This dish is not vegan
        vegan: false,

        // This dish is not vegetarian
        vegetarian: false,

        // This dish is gluten-free
        glutenFree: true,

        // This dish is nut-free
        nutFree: true,

        // This dish has mild spice level
        spicy: "mild",

        // This dish contains 500 calories
        calories: 500
    },

    // Third dish: Vegetable Stir-Fry with Rice
    "Vegetable Stir-Fry with Rice": {

        // This dish is vegan
        vegan: true,

        // This dish is vegetarian
        vegetarian: true,

        // This dish is not gluten-free
        glutenFree: false,

        // This dish is nut-free
        nutFree: true,

        // This dish has medium spice level
        spicy: "medium",

        // This dish contains 200 calories
        calories: 200
    }
}


// Create an object containing the different food moods
const moods = {

    // Information for the cheesy mood
    cheesy: {

        // Name of the mood suggestion
        name: "something cheesy",

        // Image path for the cheesy suggestion
        img: "image.jpg/cheese.jpg",

        // Description of the cheesy suggestion
        description: "A delicious cheese food "
    },

    // Information for the spicy mood
    spicy: {

        // Name of the mood suggestion
        name: "something spicy",

        // Image path for the spicy suggestion
        img: "image.jpg/spicy.jpg",

        // Description of the spicy suggestion
        description: "A delicious spicy food "
    },

    // Information for the healthy mood
    healthy: {

        // Name of the mood suggestion
        name: "something healthy",

        // Image path for the healthy suggestion
        img: "image.jpg/salad.jpg",

        // Description of the healthy suggestion
        description: "A delicious healthy food "
    },

    // Information for the filling mood
    filling: {

        // Name of the mood suggestion
        name: "something filling",

        // Image path for the filling suggestion
        img: "image.jpg/burger.jpg",

        // Description of the filling suggestion
        description: "A delicious filling food "
    }
}


// Function responsible for applying the filters
function applyFiltersFn() {

    // Get the selected calorie range value from the HTML
    const calorie = calorieRange.value;

    // Loop through all recommendation cards one by one
    for (let i = 0; i < cards.length; i++) {

        // Get the current card
        const card = cards[i];

        // Get the dish name from the h3 element inside the current card
        const name = card.querySelector("h3").textContent;

        // Find the dish information inside the dishes object using its name
        const dish = dishes[name];

        // Initially, assume that the dish should be displayed
        let show = true;

        // If the vegan checkbox is selected and the dish is not vegan, hide it
        if (veganId.checked && !dish.vegan) show = false;

        // If the vegetarian checkbox is selected and the dish is not vegetarian, hide it
        if (vegetarianId.checked && !dish.vegetarian) show = false;

        // If the gluten-free checkbox is selected and the dish is not gluten-free, hide it
        if (glutenFreeId.checked && !dish.glutenFree) show = false;

        // If the nut-free checkbox is selected and the dish is not nut-free, hide it
        if (nutFreeId.checked && !dish.nutFree) show = false;

        // If the mild checkbox is selected and the dish is not mild, hide it
        if (mildId.checked && !dish.spicy) show = false;

        // If the medium checkbox is selected and the dish is not medium, hide it
        if (mediumId.checked && !dish.spicy) show = false;

        // If the hot checkbox is selected and the dish is not hot, hide it
        if (hotId.checked && !dish.spicy) show = false;

        // If low calories are selected and the dish has 300 or more calories, hide it
        if (calorie === "low" && dish.calories >= 300) show = false;

        // If medium calories are selected and calories are below 300 or above 600, hide it
        if (calorie === "medium" && (dish.calories < 300 || dish.calories > 600)) show = false;

        // If the dish has fewer than 600 calories and the condition is met, hide it
        if (calorie === "high" && dish.calories <= 600) show = false;

        // Check if the dish passed all the selected filters
        if (show) {

            // Display the card
            card.style.display = "";
        }

        // Otherwise, the dish did not pass the filters
        else {

            // Hide the card
            card.style.display = "none";
        }

    }
}


// Function responsible for finding a meal based on the selected mood
function findMealFn() {

    // Create an empty variable to store the selected mood
    let mood = "";

    // If the cheesy checkbox is selected, assign cheesy to mood
    if (cheesyId.checked) mood = "cheesy";

    // If the spicy checkbox is selected, assign spicy to mood
    if (spicyId.checked) mood = "spicy";

    // If the filling checkbox is selected, assign filling to mood
    if (fillingId.checked) mood = "filling";

    // If the healthy salad checkbox is selected, assign healthy to mood
    if (healthySaladId.checked) mood = "healthy";

    // Check if the user did not select any mood
    if (mood === "") {

        // Display an alert asking the user to choose a mood
        alert("choose a mood");

        // Stop executing the function
        return;
    }

    // Get the information of the selected mood from the moods object
    const meal = moods[mood];

    // Display the selected meal name inside the suggested dish HTML element
    suggestedDishId.textContent = meal.name;

    // Display the meal description inside the paragraph
    suggestedText.textContent = meal.description;

    // Change the image source to the selected meal image
    suggestedImage.src = meal.img;

    // Set the alternative text of the image to the meal name
    suggestedText.alt = meal.name;
}


// When the Apply Filters button is clicked, execute applyFiltersFn
applyFiltersBtn.addEventListener("click", applyFiltersFn);

// When the Find Meal button is clicked, execute findMealFn
findMealBtn.addEventListener("click", findMealFn);