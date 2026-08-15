const express = require("express");
const router = express.Router();

const Customer = require("../models/Customer");


// ==========================================
// GET ALL CUSTOMERS
// ==========================================

router.get("/", async (req, res) => {

    try {

        const customers = await Customer
            .find()
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: customers.length,
            customers
        });

    } catch (error) {

        console.error("GET CUSTOMERS ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch customers",
            error: error.message
        });

    }

});


// ==========================================
// CREATE CUSTOMER
// ==========================================

router.post("/", async (req, res) => {

    try {

        const {
            name,
            phone,
            email,
            address
        } = req.body;


        if (!name || !phone) {

            return res.status(400).json({
                success: false,
                message: "Customer name and phone are required"
            });

        }


        // Check existing customer using phone

        let customer =
            await Customer.findOne({ phone });


        if (customer) {

            // Update existing customer details

            customer.name =
                name || customer.name;

            customer.email =
                email || customer.email;

            customer.address =
                address || customer.address;

            await customer.save();


            return res.json({
                success: true,
                message: "Customer updated successfully",
                customer
            });

        }


        // Create new customer

        customer = await Customer.create({

            name,
            phone,
            email: email || "",
            address: address || ""

        });


        res.status(201).json({

            success: true,

            message: "Customer created successfully",

            customer

        });


    } catch (error) {

        console.error(
            "CREATE CUSTOMER ERROR:",
            error
        );

        res.status(500).json({

            success: false,

            message: "Failed to create customer",

            error: error.message

        });

    }

});


module.exports = router;