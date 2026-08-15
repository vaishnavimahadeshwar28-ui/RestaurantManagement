let billingCart = [];

document.addEventListener("DOMContentLoaded", () => {

    billingCart =
        JSON.parse(
            localStorage.getItem("restaurantCart")
        ) || [];

    loadBillingSummary();

});


function loadBillingSummary() {

    const container =
        document.getElementById("billingItems");

    if (!container) return;


    if (billingCart.length === 0) {

        container.innerHTML = `
            <p>Your cart is empty.</p>
        `;

        return;
    }


    container.innerHTML =
        billingCart.map(item => {

            const total =
                Number(item.price) *
                Number(item.quantity);

            return `
                <div class="billing-item">

                    <span>
                        ${escapeHTML(item.name)}
                        × ${item.quantity}
                    </span>

                    <strong>
                        ₹${total.toFixed(2)}
                    </strong>

                </div>
            `;

        }).join("");


    const subtotal =
        calculateSubtotal();

    const tax =
        subtotal * 0.05;

    const discount = 0;

    const total =
        subtotal + tax - discount;


    setText(
        "billingSubtotal",
        `₹${subtotal.toFixed(2)}`
    );

    setText(
        "billingTax",
        `₹${tax.toFixed(2)}`
    );

    setText(
        "billingDiscount",
        `₹${discount.toFixed(2)}`
    );

    setText(
        "billingTotal",
        `₹${total.toFixed(2)}`
    );
}


function calculateSubtotal() {

    return billingCart.reduce(
        (sum, item) =>
            sum +
            Number(item.price) *
            Number(item.quantity),
        0
    );

}


async function placeOrder() {

    if (billingCart.length === 0) {

        alert("Cart is empty.");

        return;
    }


    const customerName =
        document.getElementById("customerName").value.trim();

    const customerPhone =
        document.getElementById("customerPhone").value.trim();

    const paymentMethod =
        document.getElementById("paymentMethod").value;


    if (!customerName || !customerPhone) {

        alert("Please enter customer name and phone.");

        return;
    }


    const subtotal =
        calculateSubtotal();

    const tax =
        subtotal * 0.05;

    const total =
        subtotal + tax;


    const transactionId =
        "TXN" + Date.now();

    const orderId =
        "ORD" + Date.now();


    const body = {

        transactionId,

        orderId,

        customerName,

        customerPhone,

        items: billingCart.map(item => ({
            name: item.name,
            quantity: Number(item.quantity),
            price: Number(item.price)
        })),

        subtotal,

        tax,

        discount: 0,

        totalAmount: total,

        paymentMethod,

        paymentStatus:
            paymentMethod === "Cash"
                ? "Pending"
                : "Paid",

        orderStatus: "Completed"

    };


    try {

        const response =
            await fetch("/api/transactions", {

                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify(body)

            });


        const data =
            await response.json();


        if (!response.ok || !data.success) {

            throw new Error(
                data.message ||
                "Failed to create transaction"
            );

        }


        alert(
            "✅ Order placed successfully!\n" +
            "Transaction ID: " +
            transactionId
        );


        localStorage.removeItem(
            "restaurantCart"
        );


        window.location.href =
            "transactions.html";


    } catch (error) {

        console.error(error);

        alert(
            "❌ Order failed: " +
            error.message
        );

    }

}


function setText(id, value) {

    const element =
        document.getElementById(id);

    if (element)
        element.textContent = value;

}


function escapeHTML(value) {

    const div =
        document.createElement("div");

    div.textContent =
        String(value);

    return div.innerHTML;
}