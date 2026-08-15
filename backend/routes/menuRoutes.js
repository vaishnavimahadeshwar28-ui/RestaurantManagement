const express = require("express");

const Menu = require("../models/Menu");

const router = express.Router();


// ==========================================
// GET ALL MENU ITEMS
// ==========================================

router.get("/", async (req, res) => {

    try {

        const menuItems = await Menu.find()
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            count: menuItems.length,
            menuItems
        });

    } catch (error) {

        console.error("GET MENU ERROR:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch menu items"
        });

    }

});


// ==========================================
// GET SINGLE MENU ITEM
// ==========================================

router.get("/:id", async (req, res) => {

    try {

        const item = await Menu.findById(req.params.id);

        if (!item) {

            return res.status(404).json({
                success: false,
                message: "Menu item not found"
            });

        }

        res.json({
            success: true,
            menuItem: item
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

});


// ==========================================
// ADD FOOD
// ==========================================

router.post("/", async (req, res) => {

    try {

        const {
            name,
            category,
            description,
            price,
            image,
            isAvailable
        } = req.body;

        if (!name || !category || price === undefined) {

            return res.status(400).json({
                success: false,
                message: "Name, category and price are required"
            });

        }

        const menuItem = await Menu.create({

            name,
            category,
            description: description || "",
            price: Number(price),
            image: image || "",
            isAvailable:
                isAvailable !== undefined
                    ? Boolean(isAvailable)
                    : true

        });

        res.status(201).json({

            success: true,

            message: "Food added successfully",

            menuItem

        });

    } catch (error) {

        console.error("ADD FOOD ERROR:", error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

});


// ==========================================
// UPDATE FOOD
// ==========================================

router.put("/:id", async (req, res) => {

    try {

        const {
            name,
            category,
            description,
            price,
            image,
            isAvailable
        } = req.body;

        const menuItem = await Menu.findByIdAndUpdate(

            req.params.id,

            {
                name,
                category,
                description,
                price: Number(price),
                image,
                isAvailable
            },

            {
                new: true,
                runValidators: true
            }

        );

        if (!menuItem) {

            return res.status(404).json({

                success: false,

                message: "Menu item not found"

            });

        }

        res.json({

            success: true,

            message: "Food updated successfully",

            menuItem

        });

    } catch (error) {

        console.error("UPDATE FOOD ERROR:", error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

});


// ==========================================
// DELETE FOOD
// ==========================================

router.delete("/:id", async (req, res) => {

    try {

        const menuItem =
            await Menu.findByIdAndDelete(req.params.id);

        if (!menuItem) {

            return res.status(404).json({

                success: false,

                message: "Menu item not found"

            });

        }

        res.json({

            success: true,

            message: "Food deleted successfully"

        });

    } catch (error) {

        console.error("DELETE FOOD ERROR:", error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

});


module.exports = router;