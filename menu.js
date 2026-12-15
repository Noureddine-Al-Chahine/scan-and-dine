let dishes = [];
let mainsContainer = document.getElementById("mainsContainer");
let sidesContainer = document.getElementById("sidesContainer");
let drinksContainer = document.getElementById("drinksContainer");
let statusMessage = document.getElementById("statusMessage");
let searchInput = document.getElementById("search-input");
let noResults = document.getElementById("noResults");
let selectedCategory = "all";

async function loadDishes() {
    try {
        const response = await fetch("./menu.json");

        if (!response.ok) {
            throw new Error("HTTP error: " + response.status);
        }

        const data = await response.json();
        dishes = data;

        renderDishes();
    } catch (error) {
        console.error(error);
        statusMessage.textContent = "Could not load the menu. " + error.message;
    }
}

function renderDishes() {
    mainsContainer.innerHTML = "";
    sidesContainer.innerHTML = "";
    drinksContainer.innerHTML = "";

    let searchText = searchInput.value.trim().toLowerCase();
    let shown = 0;

    for (let i = 0; i < dishes.length; i++) {
        let dish = dishes[i];

        if ((selectedCategory === "all" || dish.category === selectedCategory) && dish.name.toLowerCase().includes(searchText)) {
            shown++;

            let card = document.createElement("article");
            card.className = "menu-card";

            let image = document.createElement("img");
            image.src = dish.image;
            image.alt = dish.name;

            let body = document.createElement("div");
            body.className = "menu-card-body";

            let title = document.createElement("h3");
            title.className = "menu-card-title";
            title.textContent = dish.name;

            let price = document.createElement("p");
            price.className = "menu-card-price";
            price.textContent = dish.price;

            let actions = document.createElement("div");
            actions.className = "menu-card-actions";

            let detailsBtn = document.createElement("button");
            detailsBtn.type = "button";
            detailsBtn.className = "menu-btn menu-btn-secondary";
            detailsBtn.textContent = "View Details";

            detailsBtn.addEventListener("click", function () {
                // Save the selected dish
                localStorage.setItem("selectedDish", JSON.stringify(dish));

                // Open Food Details page
                window.location.href = "details.html";
            });
            let cartBtn = document.createElement("button");
            cartBtn.type = "button";
            cartBtn.className = "menu-btn";
            cartBtn.textContent = "Add";

            let addedSpan = document.createElement("span");

            if (getDishQuantity(dish.name) > 0)
                addedSpan.textContent = getDishQuantity(dish.name) + " added";

            cartBtn.addEventListener("click", function () {
                addToCart(i);
                addedSpan.textContent = getDishQuantity(dish.name) + " added";
            });

            let minusBtn = document.createElement("button");
            minusBtn.type = "button";
            minusBtn.className = "menu-btn menu-btn-secondary menu-minus";
            minusBtn.textContent = "Remove";
            minusBtn.setAttribute("aria-label", "Remove one");

            minusBtn.addEventListener("click", function () {
                removeFromCart(i);
                let qty = getDishQuantity(dish.name);
                if (qty > 0) {
                    addedSpan.textContent = qty + " added";
                } else {
                    addedSpan.textContent = "";
                }
            });

            actions.appendChild(detailsBtn);
            actions.appendChild(cartBtn);
            actions.appendChild(minusBtn);
            actions.appendChild(addedSpan);

            body.appendChild(title);
            body.appendChild(price);
            body.appendChild(actions);

            card.appendChild(image);
            card.appendChild(body);

            if (dish.category === "mains")
                mainsContainer.appendChild(card);
            else if (dish.category === "sides")
                sidesContainer.appendChild(card);
            else if (dish.category === "drinks")
                drinksContainer.appendChild(card);
        }
    }

    if (mainsContainer.children.length === 0) {
        document.getElementById("mainsGroup").style.display = "none";
    } else {
        document.getElementById("mainsGroup").style.display = "block";
    }
    if (sidesContainer.children.length === 0) {
        document.getElementById("sidesGroup").style.display = "none";
    } else {
        document.getElementById("sidesGroup").style.display = "block";
    }
    if (drinksContainer.children.length === 0) {
        document.getElementById("drinksGroup").style.display = "none";
    } else {
        document.getElementById("drinksGroup").style.display = "block";
    }

    if (shown === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }

}

let dishModal = document.getElementById("dishModal");
let closeModalBtn = document.getElementById("closeModal");

function viewDishDetails(index) {
    let dish = dishes[index];

    document.getElementById("modalDishName").textContent = dish.name;
    document.getElementById("modalDishPrice").textContent = dish.price;
    document.getElementById("modalDishIngredients").textContent = dish.ingredients;

    dishModal.classList.add("open");
    dishModal.setAttribute("aria-hidden", "false");
}

function closeDishModal() {
    dishModal.classList.remove("open");
    dishModal.setAttribute("aria-hidden", "true");
}

closeModalBtn.addEventListener("click", closeDishModal);

dishModal.addEventListener("click", function (event) {
    if (event.target === dishModal) {
        closeDishModal();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeDishModal();
    }
});


let cartKey = "cart";

function loadCart() {
    try {
        const raw = localStorage.getItem(cartKey);
        if (raw === null) return [];
        const data = JSON.parse(raw);
        if (!Array.isArray(data)) return [];
        return data.filter(function (item) {
            return item !== null && typeof item === "object" &&
                typeof item.name === "string" && typeof item.quantity === "number";
        });
    } catch (error) {
        console.error("Unable to restore cart:", error);
        return [];
    }
}

function getDishQuantity(dishName) {
    let cart = loadCart();

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === dishName) {
            return cart[i].quantity;
        }
    }

    return 0;
}

function saveCart(cart) {
    try {
        localStorage.setItem(cartKey, JSON.stringify(cart));
        updateCartCount();
        return true;
    } catch (error) {
        console.error("Unable to save cart:", error);
        return false;
    }
}

function addToCart(index) {
    let dish = dishes[index];
    let price = parseFloat(dish.price);   // "19.00$" becomes 19
    let cart = loadCart();
    let found = false;

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === dish.name) {
            cart[i].quantity = cart[i].quantity + 1;
            found = true;
        }
    }

    if (found === false) {
        cart.push({
            name: dish.name,
            price: parseFloat(dish.price),
            unitPrice: parseFloat(dish.price),
            image: dish.image,
            quantity: 1,
            extras: [],
            total: parseFloat(dish.price)
        });
    }
    saveCart(cart);
}
searchInput.addEventListener("input", renderDishes);

let catButtons = document.querySelectorAll(".cat-btn");

for (let i = 0; i < catButtons.length; i++) {
    catButtons[i].addEventListener("click", function () {
        selectedCategory = catButtons[i].dataset.category;

        for (let j = 0; j < catButtons.length; j++) {
            catButtons[j].classList.remove("active");
        }
        catButtons[i].classList.add("active");

        renderDishes();
    });
}

loadDishes();

function updateCartCount() {
    let badge = document.getElementById("cartCount");
    if (badge === null) {
        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        total = total + cart[i].quantity;
    }

    if (total > 0) {
        badge.textContent = " (" + total + ")";
    } else {
        badge.textContent = "";
    }
}

updateCartCount();

function removeFromCart(index) {
    let dish = dishes[index];
    let cart = loadCart();

    for (let i = 0; i < cart.length; i++) {
        if (cart[i].name === dish.name) {
            cart[i].quantity = cart[i].quantity - 1;
            if (cart[i].quantity <= 0) {
                cart.splice(i, 1);    // quantity reached 0: delete the item
            }
            break;
        }
    }
    saveCart(cart);
}