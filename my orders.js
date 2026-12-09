const ordersList = document.getElementById("ordersList");

let orders = JSON.parse(
    localStorage.getItem("shopEaseOrders") || "[]"
);
if (typeof updateCartCount === "function") {
    updateCartCount();
}
function saveOrders() {
    localStorage.setItem(
        "shopEaseOrders",
        JSON.stringify(orders)
    );
}


function cancelOrder(orderId) {

    const order = orders.find(
        item => String(item.orderId) === String(orderId)
    );

    if (order && order.status !== "Cancelled") {

        order.status = "Cancelled";

        localStorage.setItem(
            "shopEaseOrders",
            JSON.stringify(orders)
        );

        displayOrders();
    }
}
function displayOrders() {

    ordersList.innerHTML = "";

    if (orders.length === 0) {

        ordersList.innerHTML = `
            <div class="empty-orders">
                <h2>No Orders Yet!</h2>
                <p>Your ordered items will appear here after checkout.</p>
                <a href="product.html" class="shop-now-btn">
                    Start Shopping
                </a>
            </div>
        `;

        return;
    }
    const sortedOrders = [...orders].reverse();

    sortedOrders.forEach(order => {

        const card = document.createElement("div");
        card.className = "order-card";

        const top = document.createElement("div");
        top.className = "order-top";

        const info = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = "Order #" + order.orderId;

        const date = document.createElement("p");
        date.textContent = "Date: " + order.orderDate;

        const payment = document.createElement("p");
        payment.textContent = "Payment: " + order.paymentMethod;

        info.appendChild(heading);
        info.appendChild(date);
        info.appendChild(payment);
        const status = document.createElement("span");
       status.className = "order-status";
       if (order.status === "Cancelled") {
        status.classList.add("cancelled");
    }

status.textContent = order.status || "Order Placed";

        top.appendChild(info);
        top.appendChild(status);
        if (order.status !== "Cancelled") {

            const cancelBtn = document.createElement("button");

            cancelBtn.type = "button";
            cancelBtn.className = "cancel-order-btn";
            cancelBtn.textContent = "Cancel Order";

            cancelBtn.addEventListener("click", function () {
                cancelOrder(order.orderId);
            });

            top.appendChild(cancelBtn);
        }

        const title = document.createElement("h4");
        title.className = "ordered-items-title";
        title.textContent = "Ordered Items";

        const items = document.createElement("div");
        const groupedProducts = {};

        (order.products || []).forEach(product => {

            if (!groupedProducts[product.id]) {
                groupedProducts[product.id] = {
                    ...product,
                    quantity: 0
                };
            }

            groupedProducts[product.id].quantity++;

        });

        Object.values(groupedProducts).forEach(product => {

            const item = document.createElement("div");
            item.className = "ordered-item";

            const name = document.createElement("span");

            name.textContent =
                product.name + " × " + product.quantity;

            const price = document.createElement("strong");

            price.textContent =
                "₹" + (
                    Number(product.price) * product.quantity
                ).toLocaleString("en-IN");

            item.appendChild(name);
            item.appendChild(price);

            items.appendChild(item);

        });

        const bottom = document.createElement("div");
        bottom.className = "order-bottom";

        const address = document.createElement("span");

        address.textContent =
            "Delivery: " + (order.address || "-");

        const total = document.createElement("span");
        total.className = "order-total";

        total.textContent =
            "Total: ₹" + Number(order.total || 0).toLocaleString("en-IN");

        bottom.appendChild(address);
        bottom.appendChild(total);

        card.appendChild(top);
        card.appendChild(title);
        card.appendChild(items);
        card.appendChild(bottom);

        ordersList.appendChild(card);

    });
}
displayOrders();
