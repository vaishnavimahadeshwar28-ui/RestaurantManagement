const API = "/api";

let allCustomers = [];


// =========================================
// LOAD CUSTOMERS
// =========================================

async function loadCustomers() {

    const table = document.getElementById("customerTable");

    table.innerHTML = `
        <tr>
            <td colspan="6" class="loading">
                ⏳ Loading customer data...
            </td>
        </tr>
    `;

    try {

        const response = await fetch(`${API}/customers`);

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(
                data.message || "Failed to load customers"
            );
        }

        allCustomers = data.customers || [];

        document.getElementById("customerCount").textContent =
            allCustomers.length;

        document.getElementById("registeredCount").textContent =
            allCustomers.length;

        displayCustomers(allCustomers);

    } catch (error) {

        console.error("Customer error:", error);

        table.innerHTML = `
            <tr>
                <td colspan="6" class="loading">
                    ❌ Failed to load customers.
                    <br>
                    ${escapeHTML(error.message)}
                </td>
            </tr>
        `;
    }
}


// =========================================
// DISPLAY CUSTOMERS
// =========================================

function displayCustomers(customers) {

    const table =
        document.getElementById("customerTable");

    if (customers.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="6" class="loading">
                    👥 No customers found.
                </td>
            </tr>
        `;

        return;
    }


    table.innerHTML = customers.map((customer, index) => {

        const name =
            customer.name || "Unknown";

        const initial =
            name.charAt(0).toUpperCase();


        let registeredDate = "-";

        if (customer.createdAt) {

            registeredDate =
                new Date(customer.createdAt)
                    .toLocaleDateString("en-IN");
        }


        return `

            <tr>

                <td>
                    ${index + 1}
                </td>

                <td>

                    <span class="customer-avatar">
                        ${escapeHTML(initial)}
                    </span>

                    <span class="customer-name">
                        ${escapeHTML(name)}
                    </span>

                </td>

                <td>
                    ${escapeHTML(customer.phone || "-")}
                </td>

                <td>
                    ${escapeHTML(customer.email || "-")}
                </td>

                <td>
                    ${escapeHTML(customer.address || "-")}
                </td>

                <td>

                    <span class="customer-status">
                        ${registeredDate}
                    </span>

                </td>

            </tr>

        `;

    }).join("");
}


// =========================================
// SEARCH
// =========================================

function filterCustomers() {

    const search =
        document.getElementById("customerSearch")
            .value
            .toLowerCase()
            .trim();


    if (!search) {

        displayCustomers(allCustomers);

        return;
    }


    const filtered =
        allCustomers.filter(customer => {

            return (

                String(customer.name || "")
                    .toLowerCase()
                    .includes(search)

                ||

                String(customer.phone || "")
                    .toLowerCase()
                    .includes(search)

                ||

                String(customer.email || "")
                    .toLowerCase()
                    .includes(search)

                ||

                String(customer.address || "")
                    .toLowerCase()
                    .includes(search)

            );

        });


    displayCustomers(filtered);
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
    loadCustomers
);