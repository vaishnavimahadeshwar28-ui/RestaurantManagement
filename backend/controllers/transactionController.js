const Transaction = require("../models/Transaction");

// CREATE TRANSACTION
const createTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.create(req.body);

        res.status(201).json({
            success: true,
            message: "Transaction created successfully",
            transaction
        });

    } catch (error) {
        console.error(error);

        res.status(400).json({
            success: false,
            message: "Failed to create transaction",
            error: error.message
        });
    }
};


// GET ALL TRANSACTIONS
const getTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: transactions.length,
            transactions
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch transactions",
            error: error.message
        });
    }
};


// GET SINGLE TRANSACTION
const getTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findById(
            req.params.id
        );

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: "Transaction not found"
            });
        }

        res.status(200).json({
            success: true,
            transaction
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch transaction",
            error: error.message
        });
    }
};


// UPDATE TRANSACTION
const updateTransaction = async (req, res) => {
    try {
        const transaction =
            await Transaction.findByIdAndUpdate(
                req.params.id,
                req.body,
                {
                    new: true,
                    runValidators: true
                }
            );

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: "Transaction not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Transaction updated successfully",
            transaction
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to update transaction",
            error: error.message
        });
    }
};


// DELETE TRANSACTION
const deleteTransaction = async (req, res) => {
    try {
        const transaction =
            await Transaction.findByIdAndDelete(
                req.params.id
            );

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: "Transaction not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Transaction deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete transaction",
            error: error.message
        });
    }
};


module.exports = {
    createTransaction,
    getTransactions,
    getTransaction,
    updateTransaction,
    deleteTransaction
};