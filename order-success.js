const order = JSON.parse(
    localStorage.getItem("shopEaseLatestOrder") || "null"
);
if (typeof updateCartCount === "function") {
    updateCartCount();
}
if (!order) {
    document.querySelector(".success-container").innerHTML = `
        <h1>No Order Found</h1>
        <p>Please place an order before visiting this page.</p>
        <a href="product.html" class="continue-shopping">
            Continue Shopping
        </a>
    `;
} else {
    document.getElementById("orderId").textContent =
        order.orderId || "-";

    document.getElementById("orderDate").textContent =
        order.orderDate || "-";

    document.getElementById("paymentMethod").textContent =
        order.paymentMethod || "-";

    document.getElementById("orderTotal").textContent =
        "₹" + Number(order.total || 0).toLocaleString("en-IN");
    document.getElementById("customerName").textContent =
        order.customerName || "-";

    document.getElementById("customerAddress").textContent =
        order.address
            ? order.address + " - " + (order.pincode || "")
            : "-";

    document.getElementById("customerPhone").textContent =
        order.phone ? "Phone: " + order.phone : "-";
    const productsContainer =
        document.getElementById("orderedProducts");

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
        item.className = "ordered-product";

        const name = document.createElement("span");
        name.textContent =
            product.name + " × " + product.quantity;

        const price = document.createElement("strong");
        price.textContent =
            "₹" + (
                Number(product.price || 0) * product.quantity
            ).toLocaleString("en-IN");

        item.appendChild(name);
        item.appendChild(price);

        productsContainer.appendChild(item);
    });
}
