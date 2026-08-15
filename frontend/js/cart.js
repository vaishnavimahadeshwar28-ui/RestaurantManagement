const API = "/api";

const CART_KEY = "restaurantCart";

const TAX_RATE = 0.05;

let cart = [];


// ============================================
// START
// ============================================

document.addEventListener("DOMContentLoaded", () => {

    loadCart();

    updateCartUI();

});


// ============================================
// LOAD CART
// ============================================

function loadCart() {

    try {

        const savedCart =
            localStorage.getItem(CART_KEY);

        cart = savedCart
            ? JSON.parse(savedCart)
            : [];

        if (!Array.isArray(cart)) {
            cart = [];
        }

    } catch (error) {

        console.error(
            "Cart loading error:",
            error
        );

        cart = [];
    }

}


// ============================================
// SAVE CART
// ============================================

function saveCart() {

    localStorage.setItem(
        CART_KEY,
        JSON.stringify(cart)
    );

    // Tell other browser tabs/pages
    window.dispatchEvent(
        new Event("cartUpdated")
    );

}


// ============================================
// REFRESH CART
// ============================================

function refreshCart() {

    loadCart();

    updateCartUI();

}


// ============================================
// UPDATE CART UI
// ============================================

function updateCartUI() {

    const container =
        document.getElementById("cartContainer");

    const emptyCart =
        document.getElementById("emptyCart");

    if (!container) {
        return;
    }


    // Remove invalid items

    cart = cart.filter(item => {

        return item &&
            item.name &&
            Number(item.price) >= 0 &&
            Number(item.quantity) > 0;

    });


    if (cart.length === 0) {

        container.innerHTML = "";

        emptyCart.style.display = "block";

        updateItemCount();

        updateBilling();

        return;

    }


    emptyCart.style.display = "none";


    container.innerHTML =
        cart.map((item, index) => {

            const quantity =
                Number(item.quantity) || 1;

            const price =
                Number(item.price) || 0;

            const total =
                price * quantity;


            const image =
                item.image ||
                getDefaultImage(item.category);


            return `

                <div class="cart-item">

                    <div class="cart-item-image">

                        <img
                            src="${escapeHTML(image)}"
                            alt="${escapeHTML(item.name)}"
                            onerror="
                                this.src =
                                'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500';
                            "
                        >

                    </div>


                    <div class="cart-item-info">

                        <div class="cart-item-category">

                            ${escapeHTML(
                                item.category ||
                                "Food"
                            )}

                        </div>


                        <h3>

                            ${escapeHTML(
                                item.name
                            )}

                        </h3>


                        <div class="cart-item-price">

                            ₹${price.toFixed(2)}
                            each

                        </div>

                    </div>


                    <div class="cart-item-right">

                        <div class="quantity-control">

                            <button
                                onclick="
                                    decreaseQuantity(${index})
                                "
                            >
                                −
                            </button>


                            <span>
                                ${quantity}
                            </span>


                            <button
                                onclick="
                                    increaseQuantity(${index})
                                "
                            >
                                +
                            </button>

                        </div>


                        <div class="cart-item-total">

                            ₹${total.toFixed(2)}

                        </div>


                        <button
                            class="remove-item"
                            onclick="
                                removeItem(${index})
                            "
                        >
                            Remove
                        </button>

                    </div>

                </div>

            `;

        }).join("");


    updateItemCount();

    updateBilling();

}


// ============================================
// INCREASE
// ============================================

function increaseQuantity(index) {

    if (!cart[index]) {
        return;
    }

    cart[index].quantity =
        Number(cart[index].quantity) + 1;

    saveCart();

    updateCartUI();

}


// ============================================
// DECREASE
// ============================================

function decreaseQuantity(index) {

    if (!cart[index]) {
        return;
    }

    cart[index].quantity =
        Number(cart[index].quantity) - 1;


    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }


    saveCart();

    updateCartUI();

}


// ============================================
// REMOVE
// ============================================

function removeItem(index) {

    if (!cart[index]) {
        return;
    }


    const itemName =
        cart[index].name;


    const confirmRemove =
        confirm(
            `Remove "${itemName}" from cart?`
        );


    if (!confirmRemove) {
        return;
    }


    cart.splice(index, 1);

    saveCart();

    updateCartUI();

}


// ============================================
// CLEAR CART
// ============================================

function clearCart() {

    if (cart.length === 0) {
        return;
    }


    const confirmed =
        confirm(
            "Are you sure you want to clear the cart?"
        );


    if (!confirmed) {
        return;
    }


    cart = [];

    saveCart();

    updateCartUI();

}


// ============================================
// ITEM COUNT
// ============================================

function updateItemCount() {

    const count =
        cart.reduce(
            (total, item) =>
                total +
                Number(item.quantity || 0),
            0
        );


    const element =
        document.getElementById("itemCount");

    if (element) {

        element.textContent =
            `${count} ${count === 1 ? "item" : "items"}`;

    }


    const headerCount =
        document.getElementById(
            "headerCartCount"
        );

    if (headerCount) {

        headerCount.textContent =
            count;

    }

}


// ============================================
// BILLING
// ============================================

function updateBilling() {

    const billItems =
        document.getElementById(
            "billItems"
        );

    if (!billItems) {
        return;
    }


    let subtotal = 0;


    if (cart.length === 0) {

        billItems.innerHTML = `
            <p style="
                color:#999;
                text-align:center;
                padding:20px 0;
            ">
                No items in cart
            </p>
        `;

    } else {

        billItems.innerHTML =
            cart.map(item => {

                const quantity =
                    Number(item.quantity) || 1;

                const price =
                    Number(item.price) || 0;

                const total =
                    quantity * price;

                subtotal += total;


                return `

                    <div class="bill-item">

                        <span class="bill-item-name">

                            ${escapeHTML(
                                item.name
                            )}

                            × ${quantity}

                        </span>

                        <span class="bill-item-price">

                            ₹${total.toFixed(2)}

                        </span>

                    </div>

                `;

            }).join("");

    }


    // If cart had no items

    if (cart.length === 0) {

        subtotal = 0;

    }


    const tax =
        subtotal * TAX_RATE;


    let discount =
        Number(
            document.getElementById(
                "discount"
            )?.value || 0
        );


    if (discount < 0) {
        discount = 0;
    }


    // Discount cannot exceed subtotal + tax

    const maxDiscount =
        subtotal + tax;

    if (discount > maxDiscount) {

        discount =
            maxDiscount;

        document.getElementById(
            "discount"
        ).value =
            discount.toFixed(0);

    }


    const total =
        subtotal +
        tax -
        discount;


    setText(
        "subtotal",
        formatCurrency(subtotal)
    );

    setText(
        "tax",
        formatCurrency(tax)
    );

    setText(
        "totalAmount",
        formatCurrency(total)
    );

    setText(
        "checkoutTotal",
        formatCurrency(total)
    );

}


// ============================================
// PLACE ORDER
// ============================================

async function placeOrder() {

    loadCart();


    // Validate cart

    if (cart.length === 0) {

        alert(
            "❌ Your cart is empty."
        );

        return;

    }


    // Customer details

    const customerName =
        document.getElementById(
            "customerName"
        ).value.trim();


    const customerPhone =
        document.getElementById(
            "customerPhone"
        ).value.trim();


    const customerEmail =
        document.getElementById(
            "customerEmail"
        ).value.trim();


    const customerAddress =
        document.getElementById(
            "customerAddress"
        ).value.trim();


    if (!customerName) {

        alert(
            "Please enter customer name."
        );

        return;

    }


    if (!/^[0-9]{10}$/.test(customerPhone)) {

        alert(
            "Please enter a valid 10-digit phone number."
        );

        return;

    }


    // Calculate billing

    const subtotal =
        cart.reduce(
            (sum, item) =>
                sum +
                Number(item.price || 0) *
                Number(item.quantity || 0),
            0
        );


    const tax =
        Number(
            (subtotal * TAX_RATE).toFixed(2)
        );


    const discount =
        Number(
            document.getElementById(
                "discount"
            ).value || 0
        );


    const totalAmount =
        Number(
            (
                subtotal +
                tax -
                discount
            ).toFixed(2)
        );


    const paymentMethod =
        document.querySelector(
            'input[name="paymentMethod"]:checked'
        )?.value || "Cash";


    const paymentStatus =
        paymentMethod === "Cash"
            ? "Pending"
            : "Paid";


    const orderStatus =
        "Completed";


    // Generate IDs

    const timestamp =
        Date.now();

    const transactionId =
        `TXN${timestamp}`;

    const orderId =
        `ORD${timestamp}`;


    // Disable button

    const button =
        document.getElementById(
            "checkoutBtn"
        );

    button.disabled = true;

    button.innerHTML =
        `
            <span>
                Processing...
            </span>
            <strong>
                ${formatCurrency(totalAmount)}
            </strong>
        `;


    try {


        // ====================================
        // 1. CREATE CUSTOMER
        // ====================================

        const customerResponse =
            await fetch(
                `${API}/customers`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        name:
                            customerName,

                        phone:
                            customerPhone,

                        email:
                            customerEmail,

                        address:
                            customerAddress

                    })

                }
            );


        const customerData =
            await customerResponse.json();


        if (
            !customerResponse.ok ||
            !customerData.success
        ) {

            throw new Error(
                customerData.message ||
                "Failed to create customer"
            );

        }


        // ====================================
        // 2. CREATE TRANSACTION
        // ====================================

        const transactionResponse =
            await fetch(
                `${API}/transactions`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        transactionId:
                            transactionId,

                        orderId:
                            orderId,

                        customerName:
                            customerName,

                        customerPhone:
                            customerPhone,

                        items:
                            cart.map(item => ({

                                name:
                                    item.name,

                                quantity:
                                    Number(
                                        item.quantity
                                    ),

                                price:
                                    Number(
                                        item.price
                                    )

                            })),

                        subtotal:
                            subtotal,

                        tax:
                            tax,

                        discount:
                            discount,

                        totalAmount:
                            totalAmount,

                        paymentMethod:
                            paymentMethod,

                        paymentStatus:
                            paymentStatus,

                        orderStatus:
                            orderStatus

                    })

                }
            );


        const transactionData =
            await transactionResponse.json();


        if (
            !transactionResponse.ok ||
            !transactionData.success
        ) {

            throw new Error(
                transactionData.message ||
                "Failed to create transaction"
            );

        }


        // ====================================
        // 3. SUCCESS
        // ====================================

        showSuccess(
            orderId,
            transactionId,
            totalAmount
        );


        // Clear cart

        cart = [];

        saveCart();

        updateCartUI();


        // Reset customer form

        document.getElementById(
            "checkoutForm"
        ).reset();


        document.getElementById(
            "discount"
        ).value = 0;


    } catch (error) {

        console.error(
            "ORDER ERROR:",
            error
        );


        alert(
            "❌ Order failed\n\n" +
            error.message
        );


    } finally {

        button.disabled = false;

        button.innerHTML =
            `
                <span>
                    Place Order
                </span>

                <strong id="checkoutTotal">
                    ₹0.00
                </strong>
            `;

        updateBilling();

    }

}


// ============================================
// SUCCESS
// ============================================

function showSuccess(
    orderId,
    transactionId,
    total
) {

    document.getElementById(
        "successOrderId"
    ).textContent =
        orderId;


    document.getElementById(
        "successTransactionId"
    ).textContent =
        transactionId;


    document.getElementById(
        "successTotal"
    ).textContent =
        formatCurrency(total);


    document.getElementById(
        "successModal"
    ).style.display =
        "flex";

}


// ============================================
// CLOSE SUCCESS
// ============================================

function closeSuccess() {

    document.getElementById(
        "successModal"
    ).style.display =
        "none";

}


// ============================================
// DEFAULT FOOD IMAGE
// ============================================

function getDefaultImage(category) {

    const value =
        String(
            category || ""
        ).toLowerCase();


    if (value.includes("pizza")) {

        return "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500";

    }


    if (value.includes("burger")) {

        return "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500";

    }


    if (
        value.includes("drink") ||
        value.includes("beverage")
    ) {

        return "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500";

    }


    if (value.includes("dessert")) {

        return "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500";

    }


    return "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500";

}


// ============================================
// FORMAT CURRENCY
// ============================================

function formatCurrency(value) {

    return `₹${Number(value || 0).toFixed(2)}`;

}


// ============================================
// SAFE TEXT
// ============================================

function setText(
    id,
    value
) {

    const element =
        document.getElementById(id);

    if (element) {

        element.textContent =
            value;

    }

}


// ============================================
// ESCAPE HTML
// ============================================

function escapeHTML(value) {

    const div =
        document.createElement("div");

    div.textContent =
        String(value ?? "");

    return div.innerHTML;

}


// ============================================
// LISTEN FOR CART CHANGES
// ============================================

window.addEventListener(
    "cartUpdated",
    () => {

        loadCart();

        updateCartUI();

    }
);


// ============================================
// LISTEN WHEN PAGE BECOMES VISIBLE
// ============================================

document.addEventListener(
    "visibilitychange",
    () => {

        if (
            document.visibilityState ===
            "visible"
        ) {

            refreshCart();

        }

    }
);


// ============================================
// STORAGE EVENT
// ============================================

window.addEventListener(
    "storage",
    event => {

        if (
            event.key === CART_KEY
        ) {

            loadCart();

            updateCartUI();

        }

    }
);