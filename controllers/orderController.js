import orderModel from "../models/orderModels.js";
import userModel from "../models/userModel.js";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// placing user orders for frontend
const placeOrder = async (req, res) => {
    const frontend_url = process.env.FRONTEND_URL;

    try {
        const { userId, items, amount, address, paymentMethod } = req.body;

        if (!userId || !items || !amount || !address || !paymentMethod) {
            return res.status(400).json({
                success: false,
                message: "Missing required fields"
            });
        }

        const newOrder = new orderModel({
            userId,
            items,
            amount,
            address,
            paymentMethod
        });

        await newOrder.save();

        await userModel.findByIdAndUpdate(userId, {
            cartData: {}
        });

        if (paymentMethod === "cod") {
            return res.status(201).json({
                success: true,
                cod: true
            });
        }

        const line_items = items.map((item) => ({
            price_data: {
                currency: "bdt",
                product_data: {
                    name: item.name
                },
                unit_amount: item.price * 100
            },
            quantity: item.quantity
        }));

        line_items.push({
            price_data: {
                currency: "bdt",
                product_data: {
                    name: "Delivery Charge"
                },
                unit_amount: 200
            },
            quantity: 1
        });

        const session = await stripe.checkout.sessions.create({
            line_items,
            mode: "payment",
            success_url: `${frontend_url}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url: `${frontend_url}/verify?success=false&orderId=${newOrder._id}`
        });

        res.status(201).json({
            success: true,
            session_url: session.url
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });

    }
};


// verify order and payment
const verifyOrder = async (req, res) => {
    const { orderId, success } = req.body;

    try {

        const order = await orderModel.findById(orderId);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        if (success === "true") {

            await orderModel.findByIdAndUpdate(orderId, {
                payment: true
            });

            return res.status(200).json({
                success: true,
                message: "Paid"
            });

        }

        await orderModel.findByIdAndDelete(orderId);

        res.status(400).json({
            success: false,
            message: "Not Paid"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });

    }
};


// users orders for frontend
const userOrders = async (req, res) => {
    try {

        const orders = await orderModel.find({
            userId: req.body.userId
        });

        res.status(200).json({
            success: true,
            data: orders
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });

    }
};


// Listing orders for admin panel
const listOrders = async (req, res) => {
    try {

        const orders = await orderModel.find({});

        res.status(200).json({
            success: true,
            data: orders
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });

    }
};


// api for updating order status
const updateStatus = async (req, res) => {
    try {

        const order = await orderModel.findById(req.body.orderId);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        await orderModel.findByIdAndUpdate(
            req.body.orderId,
            {
                status: req.body.status
            }
        );

        res.status(200).json({
            success: true,
            message: "Status Updated"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });

    }
};


export {
    placeOrder,
    verifyOrder,
    userOrders,
    listOrders,
    updateStatus
};
