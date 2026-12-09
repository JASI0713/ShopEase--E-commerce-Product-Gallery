function displayWishlist() {

    const wishlistGrid = document.getElementById("wishlistGrid");

    const wishlist = JSON.parse(
        localStorage.getItem("shopEaseWishlist")
    ) || [];

    wishlistGrid.innerHTML = "";

    if (wishlist.length === 0) {

        wishlistGrid.innerHTML = `
            <div class="empty-message">

                <h2>Your Wishlist is Empty ❤️</h2>

                <p>Start adding your favourite products!</p>

                <a href="product.html" class="shop-btn">
                    Explore Products
                </a>

            </div>
        `;

        return;
    }

    wishlist.forEach(id => {

        const product = products.find(
            item => item.id === id
        );

        if (!product) return;

        wishlistGrid.innerHTML += `
            <div class="product-card">

                <img src="${product.image}" alt="${product.name}">

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p class="price">₹${product.price}</p>

                    <button
                        class="add-cart"
                        onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>

                    <button
                        class="wishlist-action"
                        onclick="removeFromWishlist(${product.id})">
                        Remove ❤️
                    </button>

                </div>

            </div>
        `;

    });

}

function removeFromWishlist(id) {

    let wishlist = JSON.parse(
        localStorage.getItem("shopEaseWishlist")
    ) || [];

    wishlist = wishlist.filter(
        productId => productId !== id
    );

    localStorage.setItem(
        "shopEaseWishlist",
        JSON.stringify(wishlist)
    );

    displayWishlist();
}

displayWishlist();
