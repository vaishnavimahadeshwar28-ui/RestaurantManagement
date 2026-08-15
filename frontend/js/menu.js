// =========================================================
// RESTAURANT PRO - MENU PAGE JAVASCRIPT
// FINAL VERSION
// =========================================================

const API = "/api";

let allMenuItems = [];
let selectedCategory = "All";


// =========================================================
// LOAD MENU FROM BACKEND
// =========================================================

async function loadMenuPage() {

    const container = document.getElementById("menuPageContainer");

    if (!container) return;

    container.innerHTML = `
        <div class="loading-card">
            <div class="loader"></div>
            <p>Loading delicious food...</p>
        </div>
    `;

    try {

        const response = await fetch(`${API}/menu`, {
            method: "GET",
            headers: {
                "Accept": "application/json"
            },
            cache: "no-store"
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(
                data.message || "Failed to load menu"
            );
        }

        allMenuItems = Array.isArray(data.menuItems)
            ? data.menuItems
            : [];

        displayMenu(allMenuItems);

        updateCartCount();

    } catch (error) {

        console.error("Menu loading error:", error);

        container.innerHTML = `
            <div class="loading-card">

                <div style="font-size:45px;">
                    ⚠️
                </div>

                <h3>
                    Unable to load menu
                </h3>

                <p>
                    ${escapeHTML(error.message)}
                </p>

                <button
                    onclick="loadMenuPage()"
                    style="
                        margin-top:15px;
                        padding:10px 20px;
                        border:none;
                        border-radius:25px;
                        background:#c84b31;
                        color:white;
                        cursor:pointer;
                        font-weight:700;
                    "
                >
                    Try Again
                </button>

            </div>
        `;
    }
}


// =========================================================
// DISPLAY MENU
// =========================================================

function displayMenu(items) {

    const container =
        document.getElementById("menuPageContainer");

    const noResults =
        document.getElementById("noResults");

    if (!container) return;

    if (!items || items.length === 0) {

        container.innerHTML = "";

        if (noResults) {
            noResults.style.display = "block";
        }

        return;
    }

    if (noResults) {
        noResults.style.display = "none";
    }

    container.innerHTML = items.map((item, index) => {

        const available =
            item.isAvailable !== false;

        const image =
            item.image ||
            getDefaultImage(item.category);

        const price =
            Number(item.price || 0);

        const rating =
            Number(item.rating || 4.5);

        return `

            <div
                class="food-card"
                style="animation-delay:${index * 0.04}s"
            >

                <!-- FOOD IMAGE -->

                <div class="food-image">

                    <img
                        src="${escapeHTML(image)}"
                        alt="${escapeHTML(item.name || "Food")}"
                        loading="lazy"
                        onerror="
                            this.onerror=null;
                            this.src='${getDefaultImage(item.category)}';
                        "
                    >

                    <span class="category-badge">
                        ${escapeHTML(item.category || "Food")}
                    </span>

                </div>


                <!-- FOOD INFORMATION -->

                <div class="food-info">

                    <div class="food-title-row">

                        <h3>
                            ${escapeHTML(
                                item.name || "Unnamed Item"
                            )}
                        </h3>

                        <span class="food-price">
                            ₹${price.toFixed(0)}
                        </span>

                    </div>


                    <!-- RATING -->

                    <div class="food-rating">
                        ⭐ ${rating.toFixed(1)}
                    </div>


                    <!-- DESCRIPTION -->

                    <p class="food-description">

                        ${escapeHTML(
                            item.description ||
                            "Delicious restaurant special prepared fresh for you."
                        )}

                    </p>


                    <!-- FOOTER -->

                    <div class="food-footer">

                        <span
                            class="${
                                available
                                    ? "available"
                                    : "unavailable"
                            }"
                        >

                            ●
                            ${
                                available
                                    ? "Available"
                                    : "Unavailable"
                            }

                        </span>


                        ${
                            available

                            ? `

                                <button
                                    class="add-cart-btn"
                                    onclick="addFoodToCart('${escapeJS(
                                        String(item._id || "")
                                    )}')"
                                >
                                    🛒 Add to Cart
                                </button>

                            `

                            : `

                                <button
                                    class="add-cart-btn"
                                    disabled
                                    style="
                                        background:#ddd;
                                        color:#999;
                                        cursor:not-allowed;
                                    "
                                >
                                    Unavailable
                                </button>

                            `
                        }

                    </div>

                </div>

            </div>

        `;

    }).join("");
}


// =========================================================
// SEARCH MENU
// =========================================================

function filterMenu() {

    const input =
        document.getElementById("searchInput");

    const searchText =
        input
            ? input.value.trim().toLowerCase()
            : "";

    const filtered =
        allMenuItems.filter(item => {

            const name =
                String(item.name || "")
                    .toLowerCase();

            const category =
                String(item.category || "")
                    .toLowerCase();

            const description =
                String(item.description || "")
                    .toLowerCase();

            const matchesSearch =
                name.includes(searchText) ||
                category.includes(searchText) ||
                description.includes(searchText);

            const matchesCategory =
                selectedCategory === "All" ||
                categoryMatches(
                    category,
                    selectedCategory
                );

            return (
                matchesSearch &&
                matchesCategory
            );
        });

    displayMenu(filtered);
}


// =========================================================
// CATEGORY FILTER
// =========================================================

function selectCategory(category, button) {

    selectedCategory = category;

    document
        .querySelectorAll(".category-btn")
        .forEach(btn => {
            btn.classList.remove("active");
        });

    if (button) {
        button.classList.add("active");
    }

    filterMenu();
}


// =========================================================
// CATEGORY MATCHING
// =========================================================

function categoryMatches(
    actualCategory,
    selectedCategory
) {

    const actual =
        String(actualCategory || "")
            .toLowerCase()
            .trim();

    const selected =
        String(selectedCategory || "")
            .toLowerCase()
            .trim();

    if (actual === selected) {
        return true;
    }

    if (
        selected.includes("pizza") &&
        actual.includes("pizza")
    ) {
        return true;
    }

    if (
        selected.includes("burger") &&
        actual.includes("burger")
    ) {
        return true;
    }

    if (
        selected.includes("starter") &&
        (
            actual.includes("starter") ||
            actual.includes("starters")
        )
    ) {
        return true;
    }

    if (
        selected.includes("main") &&
        (
            actual.includes("main") ||
            actual.includes("course")
        )
    ) {
        return true;
    }

    if (
        selected.includes("dessert") &&
        (
            actual.includes("dessert") ||
            actual.includes("sweet")
        )
    ) {
        return true;
    }

    if (
        selected.includes("beverage") &&
        (
            actual.includes("beverage") ||
            actual.includes("drink") ||
            actual.includes("coffee")
        )
    ) {
        return true;
    }

    return false;
}


// =========================================================
// ADD FOOD TO CART
// =========================================================

function addFoodToCart(itemId) {

    const item =
        allMenuItems.find(
            product =>
                String(product._id) === String(itemId)
        );

    if (!item) {

        showCartMessage(
            "Food item could not be found."
        );

        return;
    }

    addToCart(item);
}


// =========================================================
// ADD TO CART
// =========================================================

function addToCart(item) {

    if (!item) return;

    if (item.isAvailable === false) {

        showCartMessage(
            `${item.name} is currently unavailable.`
        );

        return;
    }


    let cart = [];

    try {

        cart =
            JSON.parse(
                localStorage.getItem(
                    "restaurantCart"
                )
            ) || [];

    } catch (error) {

        console.error(
            "Cart data corrupted:",
            error
        );

        cart = [];
    }


    if (!Array.isArray(cart)) {
        cart = [];
    }


    const itemId =
        String(item._id || "");


    const existing =
        cart.find(
            product =>
                String(product._id) === itemId
        );


    if (existing) {

        existing.quantity =
            Number(existing.quantity || 0) + 1;

    } else {

        cart.push({

            _id: itemId,

            name:
                item.name || "Food Item",

            price:
                Number(item.price || 0),

            image:
                item.image ||
                getDefaultImage(item.category),

            category:
                item.category || "Food",

            quantity: 1

        });
    }


    // Save cart

    localStorage.setItem(
        "restaurantCart",
        JSON.stringify(cart)
    );


    // Update menu page cart badge

    updateCartCount();


    // IMPORTANT:
    // This fixes same-tab cart updating.

    window.dispatchEvent(
        new CustomEvent(
            "restaurantCartUpdated",
            {
                detail: {
                    cart: cart
                }
            }
        )
    );


    showCartMessage(
        `${item.name} added to cart!`
    );
}


// =========================================================
// UPDATE CART COUNT
// =========================================================

function updateCartCount() {

    let cart = [];

    try {

        cart =
            JSON.parse(
                localStorage.getItem(
                    "restaurantCart"
                )
            ) || [];

    } catch {

        cart = [];
    }


    if (!Array.isArray(cart)) {
        cart = [];
    }


    const count =
        cart.reduce(
            (total, item) => {

                return total +
                    Number(item.quantity || 0);

            },
            0
        );


    const cartCount =
        document.getElementById(
            "cartCount"
        );

    const floatingCount =
        document.getElementById(
            "floatingCartCount"
        );


    if (cartCount) {
        cartCount.textContent = count;
    }


    if (floatingCount) {
        floatingCount.textContent = count;
    }


    // Optional elements

    document
        .querySelectorAll(".cart-count")
        .forEach(element => {

            element.textContent = count;

        });
}


// =========================================================
// REMOVE FROM CART
// =========================================================

function removeFromCart(itemId) {

    let cart =
        getCart();


    cart =
        cart.filter(
            item =>
                String(item._id) !==
                String(itemId)
        );


    saveCart(cart);

    showCartMessage(
        "Item removed from cart."
    );
}


// =========================================================
// DECREASE CART ITEM
// =========================================================

function decreaseCartItem(itemId) {

    let cart =
        getCart();


    const item =
        cart.find(
            product =>
                String(product._id) ===
                String(itemId)
        );


    if (!item) return;


    item.quantity =
        Number(item.quantity || 1) - 1;


    if (item.quantity <= 0) {

        cart =
            cart.filter(
                product =>
                    String(product._id) !==
                    String(itemId)
            );
    }


    saveCart(cart);

    showCartMessage(
        "Cart updated."
    );
}


// =========================================================
// INCREASE CART ITEM
// =========================================================

function increaseCartItem(itemId) {

    let cart =
        getCart();


    const item =
        cart.find(
            product =>
                String(product._id) ===
                String(itemId)
        );


    if (!item) return;


    item.quantity =
        Number(item.quantity || 0) + 1;


    saveCart(cart);

    showCartMessage(
        "Cart updated."
    );
}


// =========================================================
// CLEAR CART
// =========================================================

function clearCart() {

    localStorage.removeItem(
        "restaurantCart"
    );

    updateCartCount();


    window.dispatchEvent(
        new CustomEvent(
            "restaurantCartUpdated",
            {
                detail: {
                    cart: []
                }
            }
        )
    );


    showCartMessage(
        "Cart cleared."
    );
}


// =========================================================
// GET CART
// =========================================================

function getCart() {

    try {

        const cart =
            JSON.parse(
                localStorage.getItem(
                    "restaurantCart"
                )
            ) || [];

        return Array.isArray(cart)
            ? cart
            : [];

    } catch {

        return [];
    }
}


// =========================================================
// SAVE CART
// =========================================================

function saveCart(cart) {

    if (!Array.isArray(cart)) {
        cart = [];
    }


    localStorage.setItem(
        "restaurantCart",
        JSON.stringify(cart)
    );


    updateCartCount();


    // Same-tab update event

    window.dispatchEvent(
        new CustomEvent(
            "restaurantCartUpdated",
            {
                detail: {
                    cart: cart
                }
            }
        )
    );
}


// =========================================================
// CART SUCCESS MESSAGE
// =========================================================

function showCartMessage(message) {

    let toast =
        document.getElementById(
            "cartToast"
        );


    if (!toast) {

        toast =
            document.createElement(
                "div"
            );

        toast.id =
            "cartToast";


        toast.style.cssText = `

            position:fixed;

            right:25px;
            bottom:90px;

            z-index:99999;

            background:#211a17;
            color:white;

            padding:14px 20px;

            border-radius:12px;

            font-size:14px;
            font-weight:700;

            box-shadow:
                0 15px 35px rgba(0,0,0,0.25);

            transform:
                translateY(20px);

            opacity:0;

            transition:
                opacity .25s ease,
                transform .25s ease;

        `;


        document.body.appendChild(
            toast
        );
    }


    toast.textContent =
        `✓ ${message}`;


    requestAnimationFrame(() => {

        toast.style.opacity =
            "1";

        toast.style.transform =
            "translateY(0)";
    });


    clearTimeout(
        toast.hideTimer
    );


    toast.hideTimer =
        setTimeout(() => {

            toast.style.opacity =
                "0";

            toast.style.transform =
                "translateY(20px)";

        }, 2200);
}


// =========================================================
// DEFAULT FOOD IMAGES
// =========================================================

function getDefaultImage(category) {

    const value =
        String(category || "")
            .toLowerCase();


    if (value.includes("pizza")) {

        return "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=85";
    }


    if (value.includes("burger")) {

        return "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85";
    }


    if (
        value.includes("drink") ||
        value.includes("beverage")
    ) {

        return "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85";
    }


    if (value.includes("coffee")) {

        return "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85";
    }


    if (
        value.includes("dessert") ||
        value.includes("sweet")
    ) {

        return "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=85";
    }


    if (
        value.includes("starter") ||
        value.includes("salad")
    ) {

        return "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=85";
    }


    if (
        value.includes("main") ||
        value.includes("course")
    ) {

        return "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85";
    }


    if (value.includes("roll")) {

        return "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=85";
    }


    return "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85";
}


// =========================================================
// HTML SECURITY
// =========================================================

function escapeHTML(value) {

    const div =
        document.createElement(
            "div"
        );

    div.textContent =
        String(value ?? "");

    return div.innerHTML;
}


// =========================================================
// JAVASCRIPT STRING SECURITY
// =========================================================

function escapeJS(value) {

    return String(value ?? "")
        .replace(/\\/g, "\\\\")
        .replace(/'/g, "\\'")
        .replace(/"/g, '\\"')
        .replace(/\r/g, "\\r")
        .replace(/\n/g, "\\n");
}


// =========================================================
// INITIALIZE PAGE
// =========================================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadMenuPage();

        updateCartCount();

    }
);


// =========================================================
// UPDATE CART WHEN USER RETURNS TO TAB
// =========================================================

window.addEventListener(
    "storage",
    event => {

        if (
            event.key ===
            "restaurantCart"
        ) {

            updateCartCount();

        }
    }
);


// =========================================================
// IMPORTANT:
// SAME-TAB CART UPDATE
// =========================================================

window.addEventListener(
    "restaurantCartUpdated",
    () => {

        updateCartCount();

    }
);


// =========================================================
// REFRESH MENU WHEN TAB BECOMES ACTIVE
// =========================================================

document.addEventListener(
    "visibilitychange",
    () => {

        if (
            document.visibilityState ===
            "visible"
        ) {

            updateCartCount();

        }

    }
);