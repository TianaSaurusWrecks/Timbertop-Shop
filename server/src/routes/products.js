// Product Routes
// Handles requests relating to Timbertop United products

const express = require('express');
const Joi = require('joi');


const db = require('../config/firebase');

const router = express.Router();

// Joi validation schema for products
const productSchema = Joi.object({
    name: Joi.string().trim().min(2).required(),
    price: Joi.number().positive().required(),
    category: Joi.string().trim().required(),
    stock: Joi.number().integer().min(0).required()
});

// Get all products
router.get('/', async (req, res) => {
    try {
        // retrieve the documents from Firestore
        const snapshot = await db.collection('products').get();
        // converts the Firestore documents into a normal JavaScript array
        const products = snapshot.docs.map((document) => ({
            id: document.id,
            ...document.data()
        }));

        res.status(200).json(products);
    } catch (error) {
        console.error('Error retrieving products:', error);

        res.status(500).json({
            error: 'Unable to retrieve products'
        });
    }
});


// Create a product
router.post('/', async (req, res) => {
    try {
        // Validate the data sent by the client
        const { error, value } = productSchema.validate(req.body);

        // return a validation error if the data is invalid
        if (error) {
            return res.status(400).json({
                error: error.details[0].message
            });
        }

        // Add the validated product to Firestore
        const documentreference = await db
            .collection('products')
            .add(value);

        res.status(201).json({
            message: 'Product created successfully',
            id: documentReference.id,
            product: value
        });

    } catch (error) {
        console.error('Error creating product:', error);

        res.status(500).json({
            error: 'Unable to create product'
        });
    }

});

module.exports = router;


