// ORDER SUMMARY - SCAN & DINE

(function () {

    // Get order information from the URL
    const params = new URLSearchParams(window.location.search);

    const id = params.get("order");
    const table = params.get("table");
    const total = Number(params.get("total") || 0);
    const rawItems = params.get("items") || "";

    // Get HTML elements
    const itemsBox = document.getElementById("summaryItems");
    const infoBox = document.getElementById("summaryInfo");

    // Check if an order exists
    if (!id || rawItems === "") {

        infoBox.innerHTML = `
            <p class="ft-empty">
                No order found. Add dishes from the menu and confirm your order from the cart.
            </p>

            <p>
                <a class="ft-btn" href="menu.html">Go to the menu</a>
                <a class="ft-btn" href="cart.html">Go to cart</a>
            </p>
        `;

        return;
    }

    // Display ordered items
    itemsBox.innerHTML = rawItems.split("|").map(function (line) {

        const f = line.split(";");

        const extras = f[4]
            ? f[4].split(",").join(", ")
            : "None";

        return `
            <div class="cart-item">

                <img src="${f[3]}"
                     alt="${f[0]}"
                     class="cart-food-image">

                <div class="cart-food-info">

                    <h4>${f[0]}</h4>

                    <p>Extras: ${extras}</p>

                    <p>Quantity: ${f[1]}</p>

                    <h4>$${Number(f[2]).toFixed(2)}</h4>

                </div>

            </div>
        `;

    }).join("");

    // Display order details
    infoBox.innerHTML = `

        <div class="summary-row">
            <span>Order number</span>
            <strong>#${id}</strong>
        </div>

        <div class="summary-row">
            <span>Table</span>
            <strong>${table}</strong>
        </div>

        <div class="summary-row">
            <span>Status</span>
            <span class="ft-pill">Received</span>
        </div>

        <div class="summary-row total-row">
            <span>Total</span>
            <span id="grandTotal">$${total.toFixed(2)}</span>
        </div>

        <p>
            <a class="ft-btn" href="tracking.html?order=${id}">
                Track this order
            </a>

            <a class="ft-btn" href="menu.html">
                Order more food
            </a>

            <a class="ft-btn" href="contact.html">
                Need help? Contact us
            </a>
        </p>
    `;

})();