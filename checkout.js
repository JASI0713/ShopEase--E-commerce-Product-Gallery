function getCheckoutCart() {

    let savedCart = [];

    try {
        savedCart = JSON.parse(
            localStorage.getItem("shopEaseCart")
        ) || [];
    } catch (error) {
        savedCart = [];
    }

    return savedCart
        .map(id => products.find(
            product => String(product.id) === String(id)
        ))
        .filter(Boolean);
}

function displayCheckoutCartCount() {

    const count = getCheckoutCart().length;
    const cartCount = document.getElementById("cartCount");

    if (cartCount) {
        cartCount.textContent = count;
    }
}
function displayCheckoutSummary() {

    const cart = getCheckoutCart();
    const container = document.getElementById("checkoutProducts");

    container.innerHTML = "";

    if (cart.length === 0) {

        container.innerHTML = `
            <div class="checkout-empty">
                <p>Your cart is empty.</p>
                <a href="product.html">Continue Shopping</a>
            </div>
        `;

        document.getElementById("checkoutSubtotal").textContent = "₹0";
        document.getElementById("checkoutTotal").textContent = "₹0";

        document.querySelector(".place-order-btn").disabled = true;
        return;
    }

    document.querySelector(".place-order-btn").disabled = false;

    const grouped = {};

    cart.forEach(product => {

        if (!grouped[product.id]) {
            grouped[product.id] = {
                product: product,
                quantity: 0
            };
        }

        grouped[product.id].quantity++;
    });

    let subtotal = 0;

    Object.values(grouped).forEach(item => {

        const product = item.product;
        const quantity = item.quantity;

        subtotal += product.price * quantity;

        const div = document.createElement("div");

        div.className = "checkout-product";

        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">

            <div class="checkout-product-info">
                <h3>${product.name}</h3>
                <p>₹${product.price.toLocaleString("en-IN")}</p>
            </div>

            <span class="checkout-product-quantity">
                × ${quantity}
            </span>
        `;

        container.appendChild(div);
    });

    document.getElementById("checkoutSubtotal").textContent =
        `₹${subtotal.toLocaleString("en-IN")}`;

    document.getElementById("checkoutTotal").textContent =
        `₹${subtotal.toLocaleString("en-IN")}`;
}

document.getElementById("checkoutForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const cart = getCheckoutCart();
        const errorMessage = document.getElementById("checkoutError");

        errorMessage.classList.remove("show");
        errorMessage.textContent = "";

        if (cart.length === 0) {
            errorMessage.textContent =
                "Your cart is empty. Please add products first.";

            errorMessage.classList.add("show");
            return;
        }

        if (!this.checkValidity()) {
            this.reportValidity();
            return;
        }

        const customerName =
            document.getElementById("customerName").value.trim();

        const customerEmail =
            document.getElementById("customerEmail").value.trim();

        const customerPhone =
            document.getElementById("customerPhone").value.trim();

        const customerAddress =
            document.getElementById("customerAddress").value.trim();

        const customerPincode =
            document.getElementById("customerPincode").value.trim();

        const paymentMethod =
            document.querySelector('input[name="payment"]:checked').value;

        if (
            !customerName ||
            !customerEmail ||
            !customerPhone ||
            !customerAddress ||
            !customerPincode
        ) {
            errorMessage.textContent =
                "Please complete all required fields.";

            errorMessage.classList.add("show");
            return;
        }

        const total = cart.reduce(
            (sum, product) => sum + product.price,
            0
        );

        const order = {
            orderId: "SE" + Date.now(),
            customerName: customerName,
            email: customerEmail,
            phone: customerPhone,
            address: customerAddress,
            pincode: customerPincode,
            paymentMethod: paymentMethod,
            products: cart,
            total: total,
            orderDate: new Date().toLocaleString()
        };

        let orders = [];

        try {
            orders = JSON.parse(
                localStorage.getItem("shopEaseOrders")
            ) || [];
        } catch (error) {
            orders = [];
        }

        orders.push(order);

        localStorage.setItem(
            "shopEaseOrders",
            JSON.stringify(orders)
        );

        localStorage.setItem(
            "shopEaseLatestOrder",
            JSON.stringify(order)
        );
        localStorage.removeItem("shopEaseCart");

        window.location.href = "order-success.html";
    }
);

const paymentOptions = document.querySelectorAll(
    'input[name="payment"]'
);

const upiDemoSection = document.getElementById("upiDemoSection");

const simulatePaymentBtn = document.getElementById(
    "simulatePaymentBtn"
);

const upiDemoMessage = document.getElementById("upiDemoMessage");

paymentOptions.forEach(option => {

    option.addEventListener("change", function () {

        const isUPI = this.value === "UPI (Demo)" && this.checked;

        upiDemoSection.classList.toggle("show", isUPI);

        upiDemoMessage.textContent = "";

    });

});

simulatePaymentBtn.addEventListener("click", function () {

    upiDemoMessage.textContent =
        "Demo payment successful! No real payment was made.";

    upiDemoMessage.style.color = "#239653";

});

displayCheckoutCartCount();
displayCheckoutSummary();
