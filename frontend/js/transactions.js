const API = "/api";

let allTransactions = [];


// =========================================
// LOAD TRANSACTIONS
// =========================================

async function loadTransactions() {

    const table =
        document.getElementById("transactionTable");

    table.innerHTML = `
        <tr>
            <td colspan="7" class="loading">
                ⏳ Loading transactions...
            </td>
        </tr>
    `;


    try {

        const response =
            await fetch(`${API}/transactions`);

        const data =
            await response.json();


        if (!response.ok || !data.success) {

            throw new Error(
                data.message ||
                "Failed to load transactions"
            );
        }


        allTransactions =
            data.transactions || [];


        document.getElementById(
            "transactionCount"
        ).textContent =
            allTransactions.length;


        calculateSummary(
            allTransactions
        );


        displayTransactions(
            allTransactions
        );


    } catch (error) {

        console.error(
            "Transaction error:",
            error
        );


        table.innerHTML = `
            <tr>
                <td colspan="7" class="loading">

                    ❌ Failed to load transactions.

                    <br>

                    ${escapeHTML(
                        error.message
                    )}

                </td>
            </tr>
        `;
    }
}


// =========================================
// SUMMARY
// =========================================

function calculateSummary(transactions) {

    let revenue = 0;

    let paid = 0;


    transactions.forEach(transaction => {

        revenue += Number(
            transaction.totalAmount || 0
        );


        const paymentStatus =
            String(
                transaction.paymentStatus || ""
            ).toLowerCase();


        if (
            paymentStatus === "paid" ||
            paymentStatus === "completed"
        ) {

            paid++;
        }

    });


    document.getElementById(
        "totalRevenue"
    ).textContent =
        `₹${revenue.toFixed(2)}`;


    document.getElementById(
        "paidCount"
    ).textContent =
        paid;
}


// =========================================
// DISPLAY
// =========================================

function displayTransactions(
    transactions
) {

    const table =
        document.getElementById(
            "transactionTable"
        );


    if (transactions.length === 0) {

        table.innerHTML = `
            <tr>

                <td
                    colspan="7"
                    class="loading"
                >

                    🧾 No transactions found.

                </td>

            </tr>
        `;

        return;
    }


    table.innerHTML =
        transactions.map(
            (transaction, index) => {

                const paymentStatus =
                    transaction.paymentStatus ||
                    "Pending";


                const orderStatus =
                    transaction.orderStatus ||
                    "";


                const statusClass =
                    getStatusClass(
                        paymentStatus,
                        orderStatus
                    );


                return `

                    <tr>

                        <td>
                            ${index + 1}
                        </td>


                        <td>

                            <span
                                class="transaction-id"
                            >
                                ${escapeHTML(
                                    transaction.transactionId ||
                                    "-"
                                )}
                            </span>

                        </td>


                        <td>

                            <span
                                class="order-id"
                            >
                                ${escapeHTML(
                                    transaction.orderId ||
                                    "-"
                                )}
                            </span>

                        </td>


                        <td>

                            <span
                                class="transaction-customer"
                            >
                                ${escapeHTML(
                                    transaction.customerName ||
                                    "-"
                                )}
                            </span>

                        </td>


                        <td>

                            <strong>
                                ₹${Number(
                                    transaction.totalAmount ||
                                    0
                                ).toFixed(2)}
                            </strong>

                        </td>


                        <td>

                            <span
                                class="payment-badge"
                            >
                                ${escapeHTML(
                                    transaction.paymentMethod ||
                                    "-"
                                )}
                            </span>

                        </td>


                        <td>

                            <span
                                class="${statusClass}"
                            >
                                ${escapeHTML(
                                    paymentStatus ||
                                    orderStatus ||
                                    "Pending"
                                )}
                            </span>

                        </td>

                    </tr>

                `;

            }
        ).join("");
}


// =========================================
// SEARCH
// =========================================

function filterTransactions() {

    const search =
        document.getElementById(
            "transactionSearch"
        )
        .value
        .toLowerCase()
        .trim();


    if (!search) {

        displayTransactions(
            allTransactions
        );

        return;
    }


    const filtered =
        allTransactions.filter(
            transaction => {

                return (

                    String(
                        transaction.transactionId ||
                        ""
                    )
                    .toLowerCase()
                    .includes(search)

                    ||

                    String(
                        transaction.orderId ||
                        ""
                    )
                    .toLowerCase()
                    .includes(search)

                    ||

                    String(
                        transaction.customerName ||
                        ""
                    )
                    .toLowerCase()
                    .includes(search)

                    ||

                    String(
                        transaction.paymentMethod ||
                        ""
                    )
                    .toLowerCase()
                    .includes(search)

                    ||

                    String(
                        transaction.paymentStatus ||
                        ""
                    )
                    .toLowerCase()
                    .includes(search)

                );

            }
        );


    displayTransactions(
        filtered
    );
}


// =========================================
// STATUS
// =========================================

function getStatusClass(
    paymentStatus,
    orderStatus
) {

    const value =
        String(
            paymentStatus ||
            orderStatus ||
            ""
        )
        .toLowerCase();


    if (
        value.includes("failed") ||
        value.includes("cancel")
    ) {

        return "status-failed";
    }


    if (
        value.includes("paid") ||
        value.includes("completed")
    ) {

        return "status-paid";
    }


    return "status-pending";
}


// =========================================
// SECURITY
// =========================================

function escapeHTML(value) {

    const div =
        document.createElement("div");

    div.textContent =
        String(value);

    return div.innerHTML;
}


// =========================================
// START
// =========================================

document.addEventListener(
    "DOMContentLoaded",
    loadTransactions
);