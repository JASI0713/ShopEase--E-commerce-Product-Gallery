const products = [
    {
        id: 1,
        name: "Classic T-Shirt",
        category: "Men",
        price: 599,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 2,
        name: "Casual Shirt",
        category: "Men",
        price: 899,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500"
    },
    {
        id: 3,
        name: "Men's Jeans",
        category: "Men",
        price: 1299,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500"
    },
    {
        id: 4,
        name: "Men's Hoodie",
        category: "Men",
        price: 999,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500"
    },
    {
        id: 5,
        name: "Men's Jacket",
        category: "Men",
        price: 1599,
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500"
    },
    {
        id: 6,
        name: "Women's Dress",
        category: "Women",
        price: 1199,
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500"
    },
    {
        id: 7,
        name: "Women's Skirt",
        category: "Women",
        price: 699,
        image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=500"
    },
    {
        id: 8,
        name: "Women's Kurti",
        category: "Women",
        price: 899,
        image: "https://images.unsplash.com/photo-1741847639057-b51a25d42892?w=500"
    },
    {
        id: 9,
        name: "Women's Saree",
        category: "Women",
        price: 499,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500"
   },
    {
        id: 10,
        name: "Women's shirt",
        category: "Women",
        price: 799,
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500"
    },
    {
        id: 11,
        name: "Kids T-Shirt and toursers",
        category: "Kids",
        price: 399,
        image: "https://www.laredoute.gr/Images/Products/350346745_6421_6.jpg"
    },
    {
        id: 12,
        name: "Kids casual wear",
        category: "Kids",
        price: 599,
        image: "https://cdn.awsli.com.br/2500x2500/2089/2089728/produto/225408055/fusao-amarelo-11-ketadbrw6g.jpg"
    },
    {
        id: 13,
        name: "Kids Shoes",
        category: "Kids",
        price: 699,
        image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=500"
    },
    {
        id: 14,
        name: "Kids frock",
        category: "Kids",
        price: 899,
        image: "https://cdn1.giltcdn.jp/cdn_images/sales/155928554/default/1/1400?v=mi46y3yk"
    },
    {
        id: 15,
        name: "Kids Backpack",
        category: "Kids",
        price: 499,
        image: "https://americantourister.in/cdn/shop/files/OLLIE4.0XLBP02P.MINTLEFT455954copy.jpg?v=1748268576"
    },

    {
        id: 16,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 1999,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 17,
        name: "Smart Watch",
        category: "Electronics",
        price: 2499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 18,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 1499,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500"
    },
    {
        id: 19,
        name: "Digital Camera",
        category: "Electronics",
        price: 4999,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
    },
    {
        id: 20,
        name: "Wireless Mouse",
        category: "Electronics",
        price: 799,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"
    },
    {
        id: 21,
        name: "Running Shoes",
        category: "Shoes",
        price: 1799,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 22,
        name: "White Sneakers",
        category: "Shoes",
        price: 1499,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500"
    },
    {
        id: 23,
        name: "Casual Shoes",
        category: "Shoes",
        price: 1299,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500"
    },
    {
        id: 24,
        name: "Sports Shoes",
        category: "Shoes",
        price: 1999,
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500"
    },
    {
        id: 26,
        name: "Sunglasses",
        category: "Accessories",
        price: 599,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500"
    },
    {
        id: 27,
        name: "Leather Wallet",
        category: "Accessories",
        price: 799,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500"
    },
    {
        id: 28,
        name: "Wrist Watch",
        category: "Accessories",
        price: 1299,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500"
    },
    {
        id: 29,
        name: "Handbag",
        category: "Accessories",
        price: 1599,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500"
    },
    {
        id: 30,
        name: "Backpack",
        category: "Accessories",
        price: 999,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    }

];
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const categoryButtons = document.querySelectorAll(".category-btn");

const cartCount = document.getElementById("cartCount");
const cartBtn = document.getElementById("cartBtn");
const wishlistBtn = document.getElementById("wishlistBtn");

let cart = JSON.parse(localStorage.getItem("shopEaseCart")) || [];

let wishlist = JSON.parse(localStorage.getItem("shopEaseWishlist")) || [];
let appliedSearch = "";

function displayProducts(productList) {

    if (!productGrid) return;

    productGrid.innerHTML = "";

    if (productList.length === 0) {

        productGrid.innerHTML = `
            <p class="empty-message">
                No products found.
            </p>
        `;

        return;
    }

    productList.forEach(product => {

        const isWishlisted = wishlist.includes(product.id);

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.name}"
                class="product-image"
            >

            <div class="product-info">

                <p class="product-category">
                    ${product.category}
                </p>

                <h3>${product.name}</h3>

                <p class="product-price">
                    ₹${product.price.toLocaleString("en-IN")}
                </p>

                <button
                    class="add-cart"
                    onclick="addToCart(${product.id})"
                >
                    Add to Cart
                </button>

                <button
                    class="wishlist-action"
                    onclick="toggleWishlist(${product.id})"
                >
                    ${isWishlisted ? "♥ Added to Wishlist" : "♡ Add to Wishlist"}
                </button>

            </div>
        `;

        productGrid.appendChild(card);

    });

}

function addToCart(id) {

    cart.push(id);

    localStorage.setItem(
        "shopEaseCart",
        JSON.stringify(cart)
    );

    updateCartCount();

}

function updateCartCount() {

    if (cartCount) {

        let currentCart = [];

        try {
            currentCart = JSON.parse(
                localStorage.getItem("shopEaseCart") || "[]"
            );
        } catch (error) {
            currentCart = [];
        }

        cartCount.textContent = currentCart.length;
    }

}
function toggleWishlist(id) {

    if (wishlist.includes(id)) {

        wishlist = wishlist.filter(item => item !== id);

    } else {

        wishlist.push(id);

    }

    localStorage.setItem(
        "shopEaseWishlist",
        JSON.stringify(wishlist)
    );

    displayProducts(getFilteredProducts());

}

function getFilteredProducts() {

    const activeButton = document.querySelector(
        ".category-btn.active"
    );

    const activeCategory = activeButton
        ? activeButton.dataset.category
        : "All";

    return products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(appliedSearch) ||
            product.category.toLowerCase().includes(appliedSearch);

        const matchesCategory =
            activeCategory === "All" ||
            product.category === activeCategory;

        return matchesSearch && matchesCategory;

    });

}

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayProducts(getFilteredProducts());

    });

});

if (searchBtn && searchInput) {

    searchBtn.addEventListener("click", () => {

        appliedSearch = searchInput.value.trim().toLowerCase();

        displayProducts(getFilteredProducts());

    });

}

if (searchInput && searchBtn) {

    searchInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {

            event.preventDefault();

            searchBtn.click();

        }

    });

}

if (cartBtn) {

    cartBtn.addEventListener("click", () => {

        alert("You have " + cart.length + " items in your cart.");

    });

}
if (wishlistBtn) {

    wishlistBtn.addEventListener("click", () => {

        window.location.href = "wishlist.html";

    });

}
updateCartCount();

displayProducts(getFilteredProducts());




