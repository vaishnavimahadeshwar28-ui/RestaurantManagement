const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

const connectDB = require("./backend/config/db");

const menuRoutes = require("./backend/routes/menuRoutes");
const customerRoutes = require("./backend/routes/customerRoutes");
const transactionRoutes = require("./backend/routes/transactionRoutes");

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;


// ==========================================
// MIDDLEWARE
// ==========================================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));


// ==========================================
// FRONTEND
// ==========================================

app.use(
    express.static(
        path.join(__dirname, "frontend")
    )
);


// ==========================================
// DATABASE
// ==========================================

connectDB();


// ==========================================
// API HOME
// ==========================================

app.get("/api", (req, res) => {

    res.json({
        success: true,
        message: "Restaurant Management API is running!"
    });

});


// ==========================================
// API ROUTES
// ==========================================

app.use(
    "/api/menu",
    menuRoutes
);

app.use(
    "/api/customers",
    customerRoutes
);

app.use(
    "/api/transactions",
    transactionRoutes
);


// ==========================================
// FRONTEND PAGES
// ==========================================

// Dashboard
app.get("/", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "frontend",
            "index.html"
        )
    );

});


// Customers
app.get("/customers.html", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "frontend",
            "customers.html"
        )
    );

});


// Transactions
app.get("/transactions.html", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "frontend",
            "transactions.html"
        )
    );

});


// Menu
app.get("/menu.html", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "frontend",
            "menu.html"
        )
    );

});


// Cart
app.get("/cart.html", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "frontend",
            "cart.html"
        )
    );

});


// Billing
app.get("/billing.html", (req, res) => {

    res.sendFile(
        path.join(
            __dirname,
            "frontend",
            "billing.html"
        )
    );

});


// ==========================================
// 404 API HANDLER
// ==========================================

app.use("/api", (req, res) => {

    res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.originalUrl} not found`
    });

});


// ==========================================
// START SERVER
// ==========================================

app.listen(PORT, () => {

    console.log("");
    console.log("======================================");
    console.log("🍽️  RESTAURANT PRO");
    console.log("======================================");
    console.log(
        `🚀 Server: http://localhost:${PORT}`
    );
    console.log(
        `📊 Dashboard: http://localhost:${PORT}/`
    );
    console.log(
        `🍔 Menu: http://localhost:${PORT}/menu.html`
    );
    console.log(
        `👥 Customers: http://localhost:${PORT}/customers.html`
    );
    console.log(
        `🧾 Transactions: http://localhost:${PORT}/transactions.html`
    );
    console.log("======================================");
    console.log("");

});