// Needs: jQuery, menu.json (team), dietary.json (mine). Open the site with Live Server.
$(function () {
  const CART_KEY = "cart";   // must be the same key the Cart page reads

  // Save the table number when the customer arrives from the QR code (menu.html?table=5)
  const tableParam = new URLSearchParams(window.location.search).get("table");
  if (tableParam) localStorage.setItem("tableNumber", tableParam);

  // Show how many dishes are in the cart, next to "Cart" in the navbar
  function updateCartCount() {
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) {}
    const n = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);
    $("#cartCount").text(n ? "(" + n + ")" : "");
  }

  // NEW: show, on each card, how many of that dish are in the cart
  function updateQtyBadges() {
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) {}
    $(".ft-qty").each(function () {
      const name = $(this).data("name");
      const item = cart.find(i => i.name === name && (!i.extras || i.extras.length === 0));
      $(this).text(item ? item.quantity : 0);
    });
  }

  updateCartCount();
  $(window).on("storage", function () {
    updateCartCount();
    updateQtyBadges();
  });

  let dishes = [];
  const spiceNames = ["Not spicy", "Mild", "Medium", "Hot"];

  // Load both JSON files and join them by dish name
  $.when($.getJSON("menu.json"), $.getJSON("dietary.json"))
    .done(function (menuRes, dietRes) {
      const info = dietRes[0];
      dishes = menuRes[0].map(function (d) {
        const extra = info[d.name] || { diet: [], allergens: [], spice: 0, calories: 0, popular: false };
        return Object.assign({}, d, extra);
      });
      filter();
      show("#chef", dishes.filter(d => d.popular));
    })
    .fail(function () {
      $("#status").text("Could not load the menu. Open the site with Live Server.");
    });

  // Show a list of dishes inside a box
  function show(box, list) {
    let html = "";
    list.forEach(function (d) {
      const diets = d.diet.map(x => `<span class="ft-badge">${x}</span>`).join("");
      const allergens = d.allergens.length
        ? d.allergens.map(a => `<span class="ft-badge ft-allergen">Contains ${a}</span>`).join("")
        : `<span class="ft-badge">No major allergens</span>`;
      html += `<article class="ft-card">
        <img src="${d.image}" alt="${d.name}">
        <div class="ft-card-body">
          <h4>${d.name}</h4>
          <p class="ft-price">${d.price}</p>
          <div>${diets}</div>
          <div>${allergens}</div>
          <small>${spiceNames[d.spice]} | ${d.calories} kcal</small>
          <a class="ft-btn view-details" href="details.html" data-name="${d.name}">View details</a>
          <button class="ft-btn remove" type="button" data-name="${d.name}">Remove</button>
          <button class="ft-btn add" type="button" data-name="${d.name}">Add to cart</button>
          <span class="ft-qty" data-name="${d.name}" title="In your cart">0</span>
        </div>
      </article>`;
    });
    $(box).html(html || `<p class="ft-empty">No dishes match. Try removing a filter.</p>`);
    updateQtyBadges();   // NEW: fill in the numbers after the cards are drawn
  }

  // Apply all filters
  function filter() {
    let list = dishes;

    $(".diet:checked").each(function () {
      const need = $(this).val();
      list = list.filter(d => d.diet.includes(need));
    });

    const spice = $("#spice").val();
    if (spice !== "all") list = list.filter(d => d.spice == spice);

    const maxCal = Number($("#cal").val());
    $("#calText").text(maxCal);
    list = list.filter(d => d.calories <= maxCal);

    $("#resultsTitle").text("Matching dishes (" + list.length + ")");
    show("#results", list);
  }

  $(".diet, #spice").on("change", filter);
  $("#cal").on("input", filter);

  // Mood quiz: suggest one random dish
  $(".mood").click(function () {
    const mood = $(this).data("mood");
    let list = dishes;
    if (mood === "light") list = dishes.filter(d => d.calories <= 450);
    if (mood === "hearty") list = dishes.filter(d => d.calories >= 700);
    if (mood === "spicy") list = dishes.filter(d => d.spice >= 2);
    if (mood === "plant") list = dishes.filter(d => d.diet.includes("vegan") || d.diet.includes("vegetarian"));
    const pick = list[Math.floor(Math.random() * list.length)];
    show("#quiz", pick ? [pick] : []);
  });

  // Add a dish to the shared cart (same format the Cart page expects)
  $(document).on("click", ".add", function () {
    const dish = dishes.find(d => d.name === $(this).data("name"));
    const price = parseFloat(dish.price);          // "19.00$" becomes 19
    let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
    const found = cart.find(i => i.name === dish.name && (!i.extras || i.extras.length === 0));
    if (found) {
      found.unitPrice = price;
      found.quantity++;
      found.total = found.quantity * found.unitPrice;
    } else {
      cart.push({
        name: dish.name,
        image: dish.image,
        basePrice: price,
        unitPrice: price,
        quantity: 1,
        extras: [],
        total: price
      });
    }
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
    updateQtyBadges();   // NEW: the number goes up by one
  });

  // Remove one of this dish from the cart
  $(document).on("click", ".remove", function () {
    const name = $(this).data("name");
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) {}

    const index = cart.findIndex(i => i.name === name && (!i.extras || i.extras.length === 0));
    if (index === -1) return;               // not in the cart, nothing to remove

    const item = cart[index];
    item.quantity--;

    if (item.quantity <= 0) {
      cart.splice(index, 1);                // quantity reached 0, remove the whole line
    } else {
      item.total = item.quantity * item.unitPrice;
    }

    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
    updateQtyBadges();   // NEW: the number goes down by one
  });

  // ==========================================
  // OPEN THE SELECTED DISH DETAILS
  // ==========================================
  $(document).on("click", ".view-details", function (event) {
    event.preventDefault();
    let dishName = $(this).attr("data-name");
    let selectedDish = dishes.find(function (dish) {
      return dish.name === dishName;
    });
    if (selectedDish) {
      localStorage.setItem("selectedDish", JSON.stringify(selectedDish));
      window.location.href = "details.html";
    }
  });
});