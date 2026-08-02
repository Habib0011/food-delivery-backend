import foodModel from "../models/foodModels.js";
import fs from "fs";

// add new food item
const addFood = async (req, res) => {
    try {
        const image_filename = req.file.filename;

        const food = new foodModel({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            category: req.body.category,
            image: image_filename
        });

        await food.save();

        res.status(201).json({
            success: true,
            message: "Food Added"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });

    }
};


// get all food list
const listFood = async (req, res) => {
    try {

        console.time("food-list");

        const foods = await foodModel.find({}).lean();

        console.timeEnd("food-list");

        res.status(200).json({
            success: true,
            data: foods
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });

    }
}
    ;


// remove food item
const removeFood = async (req, res) => {
    try {

        const food = await foodModel.findById(req.body.id);

        if (!food) {
            return res.status(404).json({
                success: false,
                message: "Food not found"
            });
        }

        fs.unlink(`uploads/${food.image}`, () => { });

        await foodModel.findByIdAndDelete(req.body.id);

        res.status(200).json({
            success: true,
            message: "Food removed"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });

    }
};


export {
    addFood,
    listFood,
    removeFood
};
