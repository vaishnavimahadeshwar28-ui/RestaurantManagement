const express = require("express");
const router = express.Router();

const Transaction =
    require("../models/Transaction");


// ==========================================
// GET ALL TRANSACTIONS
// ==========================================

router.get("/", async (req, res) => {

    try {

        const transactions =
            await Transaction
                .find()
                .sort({ createdAt: -1 });


        res.json({

            success: true,

            count: transactions.length,

            transactions

        });


    } catch (error) {

        console.error(
            "GET TRANSACTIONS ERROR:",
            error
        );


        res.status(500).json({

            success: false,

            message:
                "Failed to fetch transactions",

            error: error.message

        });

    }

});


// ==========================================
// CREATE TRANSACTION
// ==========================================

router.post("/", async (req, res) => {

    try {

        const {

            transactionId,

            orderId,

            customerName,

            customerPhone,

            items,

            subtotal,

            tax,

            discount,

            totalAmount,

            paymentMethod,

            paymentStatus,

            orderStatus

        } = req.body;


        if (!customerName) {

            return res.status(400).json({

                success: false,

                message:
                    "Customer name is required"

            });

        }


        if (!items || items.length === 0) {

            return res.status(400).json({

                success: false,

                message:
                    "At least one item is required"

            });

        }


        const transaction =
            await Transaction.create({

                transactionId:
                    transactionId ||
                    `TXN${Date.now()}`,

                orderId:
                    orderId ||
                    `ORD${Date.now()}`,

                customerName,

                customerPhone:
                    customerPhone || "",

                items,

                subtotal:
                    Number(subtotal || 0),

                tax:
                    Number(tax || 0),

                discount:
                    Number(discount || 0),

                totalAmount:
                    Number(totalAmount || 0),

                paymentMethod:
                    paymentMethod || "Cash",

                paymentStatus:
                    paymentStatus || "Paid",

                orderStatus:
                    orderStatus || "Completed"

            });


        res.status(201).json({

            success: true,

            message:
                "Transaction created successfully",

            transaction

        });


    } catch (error) {

        console.error(
            "CREATE TRANSACTION ERROR:",
            error
        );


        res.status(500).json({

            success: false,

            message:
                "Failed to create transaction",

            error: error.message

        });

    }

});


module.exports = router;