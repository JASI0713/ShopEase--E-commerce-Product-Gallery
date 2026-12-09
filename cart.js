const cartItemsContainer = document.getElementById("cartItems");
function getCartProducts() {
    let savedCart = [];

    try {
        savedCart = JSON.parse(localStorage.getItem("shopEaseCart")) || [];
    } catch (error) {
        savedCart = [];
    }

    // Remove IDs that do not exist in the product list
    return savedCart
        .map(id => products.find(product => String(product.id) === String(id)))
        .filter(Boolean)
        .map(product => product.id);
}
function saveCartProducts(items) {
    localStorage.setItem("shopEaseCart", JSON.stringify(items));

    if (typeof updateCartCount === "function") {
        updateCartCount();
    }
}
function displayCart() {
    const cartProducts = getCartProducts();
    saveCartProducts(cartProducts);

    cartItemsContainer.innerHTML = "";

    if (cartProducts.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <div class="empty-icon">🛒</div>
                <h3>Your Cart is Empty!</h3>
                <p>You haven't added any products to your cart yet.</p>
                <a href="product.html">Start Shopping</a>
            </div>
        `;

        updateCartSummary(0, 0);
        return;
    }
    const groupedProducts = {};

    cartProducts.forEach(id => {
        const product = products.find(
            item => String(item.id) === String(id)
        );

        if (!product) return;

        if (!groupedProducts[id]) {
            groupedProducts[id] = {
                product: product,
                quantity: 0
            };
        }

        groupedProducts[id].quantity++;
    });

    let subtotal = 0;
    let totalItems = 0;
    Object.values(groupedProducts).forEach(item => {
        const product = item.product;
        const quantity = item.quantity;
        const itemTotal = product.price * quantity;

        subtotal += itemTotal;
        totalItems += quantity;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img src="${product.image}"
                 alt="${product.name}"
                 class="cart-item-image">

            <div class="cart-item-details">
                <h3>${product.name}</h3>

                <p class="cart-item-price">
                    ₹${product.price.toLocaleString("en-IN")}
                </p>

                <div class="quantity-control">
                    <button type="button"
                            class="decrease-quantity"
                            data-id="${product.id}">−</button>

                    <span>${quantity}</span>

                    <button type="button"
                            class="increase-quantity"
                            data-id="${product.id}">+</button>
                </div>
            </div>

            <div class="cart-item-right">
                <p class="cart-item-total">
                    ₹${itemTotal.toLocaleString("en-IN")}
                </p>

                <button type="button"
                        class="remove-item"
                        data-id="${product.id}">
                    Remove
                </button>
            </div>
        `;

        cartItemsContainer.appendChild(cartItem);
    });

    updateCartSummary(subtotal, totalItems);
    document.querySelectorAll(".increase-quantity").forEach(button => {
        button.addEventListener("click", function () {
            const id = this.dataset.id;
            const updatedCart = getCartProducts();

            const product = products.find(
                item => String(item.id) === String(id)
            );

            if (product) {
                updatedCart.push(product.id);
                saveCartProducts(updatedCart);
                displayCart();
            }
        });
    });
    document.querySelectorAll(".decrease-quantity").forEach(button => {
        button.addEventListener("click", function () {
            const id = this.dataset.id;
            const updatedCart = getCartProducts();

            const index = updatedCart.findIndex(
                item => String(item) === String(id)
            );

            if (index !== -1) {
                updatedCart.splice(index, 1);
            }

            saveCartProducts(updatedCart);
            displayCart();
        });
    });
    document.querySelectorAll(".remove-item").forEach(button => {
        button.addEventListener("click", function () {
            const id = this.dataset.id;

            const updatedCart = getCartProducts().filter(
                item => String(item) !== String(id)
            );

            saveCartProducts(updatedCart);
            displayCart();
        });
    });
}
function updateCartSummary(subtotal, totalItems) {
    document.getElementById("itemCount").textContent =
        `${totalItems} ${totalItems === 1 ? "item" : "items"}`;

    document.getElementById("cartSubtotal").textContent =
        `₹${subtotal.toLocaleString("en-IN")}`;

    document.getElementById("cartTotal").textContent =
        `₹${subtotal.toLocaleString("en-IN")}`;

    document.getElementById("deliveryCharge").textContent = "Free";
}

document.getElementById("checkoutBtn").addEventListener("click", function () {

    const cartProducts = getCartProducts();
    const message = document.getElementById("checkoutMessage");

    if (cartProducts.length === 0) {
        message.textContent = "Your cart is empty. Please add products first.";
        message.classList.add("show");
        return;
    }

    window.location.href = "checkout.html";
});

// INITIALIZE
displayCart();

