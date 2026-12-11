// Needs: jQuery, menu.json (team), dietary.json (mine). Open the site with Live Server.
$(function () {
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
          <a class="ft-btn" href="details.html?name=${encodeURIComponent(d.name)}">View details</a>
        </div>
      </article>`;
    });
    $(box).html(html || `<p class="ft-empty">No dishes match. Try removing a filter.</p>`);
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
});