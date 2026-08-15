const Menu = require("../models/Menu");

const getMenu = async (req, res) => {
    try {
        const menuItems = await Menu.find().sort({ createdAt: -1 });

        res.json({
            success: true,
            count: menuItems.length,
            menuItems
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch menu",
            error: error.message
        });
    }
};

const getMenuItem = async (req, res) => {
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
            message: "Failed to fetch menu item",
            error: error.message
        });
    }
};

const addMenuItem = async (req, res) => {
    try {
        const menuItem = await Menu.create(req.body);

        res.status(201).json({
            success: true,
            message: "Menu item added successfully",
            menuItem
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to add menu item",
            error: error.message
        });
    }
};

const updateMenuItem = async (req, res) => {
    try {
        const menuItem = await Menu.findByIdAndUpdate(
            req.params.id,
            req.body,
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
            message: "Menu item updated successfully",
            menuItem
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Failed to update menu item",
            error: error.message
        });
    }
};

const deleteMenuItem = async (req, res) => {
    try {
        const menuItem = await Menu.findByIdAndDelete(req.params.id);

        if (!menuItem) {
            return res.status(404).json({
                success: false,
                message: "Menu item not found"
            });
        }

        res.json({
            success: true,
            message: "Menu item deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete menu item",
            error: error.message
        });
    }
};

module.exports = {
    getMenu,
    getMenuItem,
    addMenuItem,
    updateMenuItem,
    deleteMenuItem
};