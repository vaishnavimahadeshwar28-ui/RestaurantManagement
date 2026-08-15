const API = "/api";


// =====================================================
// ESCAPE HTML
// =====================================================

function escapeHTML(value) {

    const div = document.createElement("div");

    div.textContent = String(value ?? "");

    return div.innerHTML;
}


// =====================================================
// DEFAULT FOOD IMAGES
// =====================================================

function getDefaultImage(category) {

    const value =
        String(category || "").toLowerCase();

    if (value.includes("pizza")) {
        return "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=85";
    }

    if (value.includes("burger")) {
        return "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85";
    }

    if (value.includes("pasta")) {
        return "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=85";
    }

    if (
        value.includes("drink") ||
        value.includes("beverage") ||
        value.includes("coffee")
    ) {
        return "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85";
    }

    if (value.includes("dessert")) {
        return "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=900&q=85";
    }

    return "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85";
}


// =====================================================
// LOAD MENU
// =====================================================

async function loadMenu() {

    try {

        const response =
            await fetch(`${API}/menu`);

        const data =
            await response.json();

        if (!response.ok || !data.success) {

            throw new Error(
                data.message ||
                "Unable to load menu"
            );
        }

        const items =
            data.menuItems || [];

        const count =
            document.getElementById("menuCount");

        if (count) {
            count.textContent = items.length;
        }

        displayPopularFood(items);

    } catch (error) {

        console.error(
            "Menu loading error:",
            error
        );

        const container =
            document.getElementById(
                "popularContainer"
            );

        if (container) {

            container.innerHTML = `
                <div class="loading">
                    ❌ Unable to load menu.
                    <br>
                    ${escapeHTML(error.message)}
                </div>
            `;

        }

    }

}


// =====================================================
// DISPLAY POPULAR FOOD
// =====================================================

function displayPopularFood(items) {

    const container =
        document.getElementById(
            "popularContainer"
        );

    if (!container) return;

    if (items.length === 0) {

        container.innerHTML = `
            <div class="empty-state">

                <div class="empty-icon">
                    🍽️
                </div>

                <h3>
                    No food items yet
                </h3>

                <p>
                    Add food items from your menu management page.
                </p>

                <a
                    href="menu.html"
                    class="primary-btn"
                >
                    Manage Menu
                </a>

            </div>
        `;

        return;
    }


    const popular =
        items.slice(0, 6);


    container.innerHTML =
        popular.map(item => {

            const available =
                item.isAvailable !== false;

            const image =
                item.image ||
                getDefaultImage(
                    item.category
                );

            return `

                <div class="food-card">

                    <div class="food-image">

                        <img
                            src="${escapeHTML(image)}"
                            alt="${escapeHTML(item.name)}"
                            onerror="
                                this.src='${getDefaultImage(item.category)}'
                            "
                        >

                        <span class="category-badge">
                            ${escapeHTML(
                                item.category ||
                                "Food"
                            )}
                        </span>

                    </div>


                    <div class="food-info">

                        <div class="food-title-row">

                            <h3>
                                ${escapeHTML(
                                    item.name ||
                                    "Food Item"
                                )}
                            </h3>

                            <span class="food-price">
                                ₹${Number(
                                    item.price || 0
                                ).toFixed(0)}
                            </span>

                        </div>


                        <p class="food-description">

                            ${escapeHTML(
                                item.description ||
                                "Delicious restaurant special."
                            )}

                        </p>


                        <div class="food-footer">

                            <span
                                class="${
                                    available
                                    ? "available"
                                    : "unavailable"
                                }"
                            >
                                ${
                                    available
                                    ? "● Available"
                                    : "● Unavailable"
                                }
                            </span>


                            ${
                                available
                                ? `
                                    <button
                                        class="add-cart-btn"
                                        onclick='addToCart(${JSON.stringify(item).replace(/'/g, "&#39;")})'
                                    >
                                        + Add
                                    </button>
                                `
                                : `
                                    <span class="unavailable">
                                        Sold Out
                                    </span>
                                `
                            }

                        </div>

                    </div>

                </div>

            `;

        }).join("");

}


// =====================================================
// ADD TO CART
// =====================================================

function addToCart(item) {

    let cart =
        JSON.parse(
            localStorage.getItem(
                "restaurantCart"
            )
        ) || [];


    const existing =
        cart.find(
            product =>
                product._id === item._id
        );


    if (existing) {

        existing.quantity += 1;

    } else {

        cart.push({

            _id: item._id,

            name: item.name,

            price: Number(
                item.price || 0
            ),

            image:
                item.image ||
                getDefaultImage(
                    item.category
                ),

            quantity: 1

        });

    }


    localStorage.setItem(
        "restaurantCart",
        JSON.stringify(cart)
    );


    updateCartBadge();


    showToast(
        `${item.name} added to cart`
    );

}


// =====================================================
// CART BADGE
// =====================================================

function updateCartBadge() {

    const badge =
        document.getElementById(
            "cartBadge"
        );

    if (!badge) return;


    const cart =
        JSON.parse(
            localStorage.getItem(
                "restaurantCart"
            )
        ) || [];


    const count =
        cart.reduce(
            (total, item) =>
                total +
                Number(item.quantity || 0),
            0
        );


    badge.textContent = count;

}


// =====================================================
// LOAD CUSTOMERS
// =====================================================

async function loadCustomers() {

    try {

        const response =
            await fetch(
                `${API}/customers`
            );

        const data =
            await response.json();

        if (!response.ok || !data.success) {

            throw new Error(
                data.message ||
                "Unable to load customers"
            );
        }


        const customers =
            data.customers || [];


        const element =
            document.getElementById(
                "customerCount"
            );


        if (element) {

            element.textContent =
                customers.length;

        }


    } catch (error) {

        console.error(
            "Customer error:",
            error
        );

    }

}


// =====================================================
// LOAD TRANSACTIONS
// =====================================================

async function loadTransactionsCount() {

    try {

        const response =
            await fetch(
                `${API}/transactions`
            );

        const data =
            await response.json();

        if (!response.ok || !data.success) {

            throw new Error(
                data.message ||
                "Unable to load transactions"
            );

        }


        const transactions =
            data.transactions || [];


        const element =
            document.getElementById(
                "transactionCount"
            );


        if (element) {

            element.textContent =
                transactions.length;

        }

    } catch (error) {

        console.error(
            "Transaction error:",
            error
        );

    }

}


// =====================================================
// TOAST
// =====================================================

function showToast(message) {

    let toast =
        document.getElementById(
            "restaurantToast"
        );


    if (!toast) {

        toast =
            document.createElement(
                "div"
            );

        toast.id =
            "restaurantToast";

        toast.style.position =
            "fixed";

        toast.style.bottom =
            "25px";

        toast.style.right =
            "25px";

        toast.style.zIndex =
            "9999";

        toast.style.background =
            "#191919";

        toast.style.color =
            "white";

        toast.style.padding =
            "14px 20px";

        toast.style.borderRadius =
            "10px";

        toast.style.boxShadow =
            "0 10px 30px rgba(0,0,0,.25)";

        toast.style.fontWeight =
            "600";

        document.body.appendChild(
            toast
        );

    }


    toast.textContent =
        `✓ ${message}`;


    toast.style.display =
        "block";


    clearTimeout(
        window.restaurantToastTimer
    );


    window.restaurantToastTimer =
        setTimeout(() => {

            toast.style.display =
                "none";

        }, 2500);

}


// =====================================================
// INITIALIZE
// =====================================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadMenu();

        loadCustomers();

        loadTransactionsCount();

        updateCartBadge();

    }
);