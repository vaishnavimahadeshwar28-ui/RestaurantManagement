const Customer = require("../models/Customer");

const createCustomer = async (req, res) => {
    try {
        const customer = await Customer.create(req.body);

        res.status(201).json({
            success: true,
            message: "Customer created successfully",
            customer
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create customer",
            error: error.message
        });
    }
};

const getCustomers = async (req, res) => {
    try {
        const customers = await Customer.find().sort({ createdAt: -1 });

        res.json({
            success: true,
            count: customers.length,
            customers
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch customers",
            error: error.message
        });
    }
};

module.exports = {
    createCustomer,
    getCustomers
};