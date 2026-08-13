// ============================================
// REUSEMARKET JAVASCRIPT
// ============================================


// ---------- SAMPLE PRODUCTS ----------

const defaultProducts = [

    {
        id: 1,
        name: "iPhone 13",
        price: 450000,
        category: "Electronics",
        condition: "Excellent",
        location: "Warri, Delta State",
        description:
            "Clean used iPhone 13. Fully functional with a good battery and no major damage.",
        image:
            "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=900&q=80",
        date: Date.now()
    },

    {
        id: 2,
        name: "Gaming Setup",
        price: 380000,
        category: "Gaming",
        condition: "Very Good",
        location: "Lagos",
        description:
            "Used gaming setup including monitor, keyboard, mouse and gaming accessories.",
        image:
            "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=80",
        date: Date.now() - 1000
    },

    {
        id: 3,
        name: "Nike Sneakers",
        price: 45000,
        category: "Fashion",
        condition: "Good",
        location: "Benin City",
        description:
            "Original sneakers that have been lightly used and are still in good condition.",
        image:
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
        date: Date.now() - 2000
    },

    {
        id: 4,
        name: "HP Laptop",
        price: 280000,
        category: "Electronics",
        condition: "Very Good",
        location: "Abuja",
        description:
            "Reliable HP laptop suitable for school, work and everyday use.",
        image:
            "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80",
        date: Date.now() - 3000
    },

    {
        id: 5,
        name: "Modern Chair",
        price: 60000,
        category: "Furniture",
        condition: "Good",
        location: "Port Harcourt",
        description:
            "Comfortable modern chair suitable for an office, bedroom or living room.",
        image:
            "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=80",
        date: Date.now() - 4000
    },

    {
        id: 6,
        name: "Mountain Bicycle",
        price: 120000,
        category: "Other",
        condition: "Very Good",
        location: "Warri",
        description:
            "Strong used bicycle suitable for exercise and everyday transportation.",
        image:
            "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=900&q=80",
        date: Date.now() - 5000
    },

    {
        id: 7,
        name: "Study Books",
        price: 15000,
        category: "Books",
        condition: "Good",
        location: "Asaba",
        description:
            "Collection of useful study books in good condition.",
        image:
            "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80",
        date: Date.now() - 6000
    },

    {
        id: 8,
        name: "Used Car",
        price: 4500000,
        category: "Vehicles",
        condition: "Good",
        location: "Lagos",
        description:
            "Used vehicle in good running condition.",
        image:
            "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
        date: Date.now() - 7000
    }

];


// ---------- LOAD SAVED DATA ----------

let products =
    JSON.parse(
        localStorage.getItem("reuseProducts")
    ) || defaultProducts;


let cart =
    JSON.parse(
        localStorage.getItem("reuseCart")
    ) || [];


let favorites =
    JSON.parse(
        localStorage.getItem("reuseFavorites")
    ) || [];


let currentProduct = null;


// ============================================
// DISPLAY PRODUCTS
// ============================================

function displayProducts(list = products) {

    const grid =
        document.getElementById(
            "productGrid"
        );

    grid.innerHTML = "";


    if (list.length === 0) {

        grid.innerHTML = `
            <div style="
                grid-column:1/-1;
                text-align:center;
                padding:60px;
            ">

                <h2>
                    No items found
                </h2>

                <p>
                    Try another search or category.
                </p>

            </div>
        `;

        return;
    }


    list.forEach(product => {

        const isFavorite =
            favorites.includes(
                product.id
            );


        const card =
            document.createElement(
                "article"
            );

        card.className =
            "product-card";


        card.innerHTML = `

            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                <span class="condition">
                    ${product.condition}
                </span>

                <button
                    class="favorite"
                    onclick="toggleFavorite(
                        ${product.id}
                    )"
                >
                    ${isFavorite ? "♥" : "♡"}
                </button>

            </div>


            <div class="product-info">

                <h3>
                    ${escapeHTML(product.name)}
                </h3>

                <div class="location">
                    📍 ${escapeHTML(product.location)}
                </div>


                <div class="product-bottom">

                    <span class="price">
                        ₦${Number(
                            product.price
                        ).toLocaleString()}
                    </span>

                    <button
                        class="view-btn"
                        onclick="viewProduct(
                            ${product.id}
                        )"
                    >
                        View
                    </button>

                </div>

            </div>
        `;


        grid.appendChild(card);

    });

}


// ============================================
// SEARCH
// ============================================

function searchProducts() {

    const search =
        document
            .getElementById(
                "searchInput"
            )
            .value
            .toLowerCase()
            .trim();


    const results =
        products.filter(product =>

            product.name
                .toLowerCase()
                .includes(search)

            ||

            product.category
                .toLowerCase()
                .includes(search)

            ||

            product.location
                .toLowerCase()
                .includes(search)

        );


    displayProducts(results);
}


// ============================================
// CATEGORY FILTER
// ============================================

function filterCategory(category) {

    if (category === "All") {

        displayProducts();

    } else {

        const filtered =
            products.filter(
                product =>
                    product.category ===
                    category
            );

        displayProducts(filtered);

    }


    document
        .getElementById(
            "products"
        )
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ============================================
// SORT
// ============================================

function sortProducts() {

    const option =
        document
            .getElementById(
                "sortSelect"
            )
            .value;


    let sorted =
        [...products];


    if (option === "low") {

        sorted.sort(
            (a,b) =>
                a.price - b.price
        );

    }


    if (option === "high") {

        sorted.sort(
            (a,b) =>
                b.price - a.price
        );

    }


    if (option === "newest") {

        sorted.sort(
            (a,b) =>
                b.date - a.date
        );

    }


    displayProducts(sorted);
}


// ============================================
// VIEW PRODUCT
// ============================================

function viewProduct(id) {

    const product =
        products.find(
            item =>
                item.id === id
        );


    if (!product) return;


    currentProduct =
        product;


    document
        .getElementById(
            "modalProductImage"
        )
        .src =
        product.image;


    document
        .getElementById(
            "modalProductName"
        )
        .textContent =
        product.name;


    document
        .getElementById(
            "modalProductPrice"
        )
        .textContent =
        `₦${Number(
            product.price
        ).toLocaleString()}`;


    document
        .getElementById(
            "modalProductDescription"
        )
        .textContent =
        product.description;


    document
        .getElementById(
            "modalCondition"
        )
        .textContent =
        product.condition;


    document
        .getElementById(
            "modalLocation"
        )
        .textContent =
        product.location;


    document
        .getElementById(
            "productModal"
        )
        .classList.add(
            "active"
        );

}


// ============================================
// CLOSE PRODUCT
// ============================================

function closeProductModal() {

    document
        .getElementById(
            "productModal"
        )
        .classList.remove(
            "active"
        );

}


// ============================================
// FAVORITES
// ============================================

function toggleFavorite(id) {

    if (favorites.includes(id)) {

        favorites =
            favorites.filter(
                item => item !== id
            );

    } else {

        favorites.push(id);

    }


    localStorage.setItem(
        "reuseFavorites",
        JSON.stringify(
            favorites
        )
    );


    displayProducts();
}


function showFavorites() {

    const favoriteProducts =
        products.filter(
            product =>
                favorites.includes(
                    product.id
                )
        );


    displayProducts(
        favoriteProducts
    );


    document
        .getElementById(
            "products"
        )
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ============================================
// CART
// ============================================

function addCurrentToCart() {

    if (!currentProduct)
        return;


    const exists =
        cart.some(
            item =>
                item.id ===
                currentProduct.id
        );


    if (!exists) {

        cart.push(
            currentProduct
        );

        saveCart();

    }


    updateCartCount();

    closeProductModal();

    openCart();
}


function saveCart() {

    localStorage.setItem(
        "reuseCart",
        JSON.stringify(cart)
    );

}


function updateCartCount() {

    document
        .getElementById(
            "cartCount"
        )
        .textContent =
        cart.length;

}


function openCart() {

    renderCart();

    document
        .getElementById(
            "cartModal"
        )
        .classList.add(
            "active"
        );

}


function closeCart() {

    document
        .getElementById(
            "cartModal"
        )
        .classList.remove(
            "active"
        );

}


function renderCart() {

    const container =
        document.getElementById(
            "cartItems"
        );


    container.innerHTML = "";


    if (cart.length === 0) {

        container.innerHTML = `
            <p>
                Your cart is empty.
            </p>
        `;

        document
            .getElementById(
                "cartTotal"
            )
            .textContent =
            "₦0";

        return;
    }


    let total = 0;


    cart.forEach(product => {

        total +=
            Number(
                product.price
            );


        container.innerHTML += `

            <div class="cart-item">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div class="cart-item-info">

                    <strong>
                        ${escapeHTML(
                            product.name
                        )}
                    </strong>

                    <p>
                        ₦${Number(
                            product.price
                        ).toLocaleString()}
                    </p>

                </div>

                <button
                    class="remove-cart"
                    onclick="removeFromCart(
                        ${product.id}
                    )"
                >
                    Remove
                </button>

            </div>

        `;

    });


    document
        .getElementById(
            "cartTotal"
        )
        .textContent =
        `₦${total.toLocaleString()}`;

}


function removeFromCart(id) {

    cart =
        cart.filter(
            product =>
                product.id !== id
        );


    saveCart();

    updateCartCount();

    renderCart();

}


// ============================================
// CHECKOUT
// ============================================

function checkout() {

    if (cart.length === 0) {

        alert(
            "Your cart is empty."
        );

        return;
    }


    alert(
        "Checkout is ready to be connected to a real payment system."
    );

}


// ============================================
// SELL MODAL
// ============================================

function openSellModal() {

    document
        .getElementById(
            "sellModal"
        )
        .classList.add(
            "active"
        );

}


function closeSellModal() {

    document
        .getElementById(
            "sellModal"
        )
        .classList.remove(
            "active"
        );

}


// ============================================
// SELL FORM
// ============================================

document
    .getElementById(
        "sellForm"
    )
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const name =
                document
                    .getElementById(
                        "itemName"
                    )
                    .value;


            const price =
                Number(
                    document
                        .getElementById(
                            "itemPrice"
                        )
                        .value
                );


            const category =
                document
                    .getElementById(
                        "itemCategory"
                    )
                    .value;


            const condition =
                document
                    .getElementById(
                        "itemCondition"
                    )
                    .value;


            const location =
                document
                    .getElementById(
                        "itemLocation"
                    )
                    .value;


            const description =
                document
                    .getElementById(
                        "itemDescription"
                    )
                    .value;


            const imageInput =
                document
                    .getElementById(
                        "itemImage"
                    );


            const imageFile =
                imageInput.files[0];


            if (imageFile) {

                const reader =
                    new FileReader();


                reader.onload =
                    function(event) {

                        saveNewProduct(
                            name,
                            price,
                            category,
                            condition,
                            location,
                            description,
                            event.target.result
                        );

                    };


                reader.readAsDataURL(
                    imageFile
                );

            } else {

                saveNewProduct(
                    name,
                    price,
                    category,
                    condition,
                    location,
                    description,
                    "https://images.unsplash.com/photo-1560393464-5c69a73c5770?auto=format&fit=crop&w=900&q=80"
                );

            }

        }
    );


// ============================================
// SAVE NEW PRODUCT
// ============================================

function saveNewProduct(
    name,
    price,
    category,
    condition,
    location,
    description,
    image
) {

    const newProduct = {

        id:
            Date.now(),

        name,

        price,

        category,

        condition,

        location,

        description,

        image,

        date:
            Date.now()

    };


    products.unshift(
        newProduct
    );


    localStorage.setItem(
        "reuseProducts",
        JSON.stringify(
            products
        )
    );


    document
        .getElementById(
            "sellForm"
        )
        .reset();


    closeSellModal();

    displayProducts();


    alert(
        "🎉 Your item has been listed successfully!"
    );


    document
        .getElementById(
            "products"
        )
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ============================================
// MOBILE MENU
// ============================================

function toggleMenu() {

    document
        .getElementById(
            "navMenu"
        )
        .classList.toggle(
            "open"
        );

}


// ============================================
// SCROLL
// ============================================

function scrollToProducts() {

    document
        .getElementById(
            "products"
        )
        .scrollIntoView({
            behavior: "smooth"
        });

}


// ============================================
// SECURITY HELPER
// ============================================

function escapeHTML(text) {

    const div =
        document.createElement(
            "div"
        );

    div.textContent =
        text;

    return div.innerHTML;

}


// ============================================
// CLOSE MODALS WHEN CLICKING OUTSIDE
// ============================================

window.addEventListener(
    "click",
    function(event) {

        const sellModal =
            document.getElementById(
                "sellModal"
            );

        const productModal =
            document.getElementById(
                "productModal"
            );

        const cartModal =
            document.getElementById(
                "cartModal"
            );


        if (event.target === sellModal) {

            closeSellModal();

        }


        if (event.target === productModal) {

            closeProductModal();

        }


        if (event.target === cartModal) {

            closeCart();

        }

    }
);


// ============================================
// START WEBSITE
// ============================================

displayProducts();

updateCartCount();