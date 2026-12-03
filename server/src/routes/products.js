// Product Routes
// Handles requests relating to Timbertop United products
const express = require('express');
const Joi = require('joi');


const db = require('../config/firebase');
const authenticateToken = require('../middleware/authMiddleware');
const authorizeAdmin = require('../middleware/adminMiddleware');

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

// GET /api/products/:id
router.get('/:id', async (req, res) => {
    try {
        // req.params from the url - Firestore document id
        const productId = req.params.id;

        // look for the product document using the ID supplied in the URL
        const documentReference = db
            .collection('products')
            .doc(productId);

        const documentSnapshot = await documentReference.get();

        if (!documentSnapshot.exists) {
            return res.status(404).json({
                error: 'Product not found'
            });
        }

        // Combine the firestore doc id with the product data
        const product = {
            id: documentSnapshot.id,
            ...documentSnapshot.data()
        };

        // return the product as json
        res.status(200).json(product);
    } catch (error) {
        console.error('Error retrieving product:', error);
        res.status(500).json({
            error: 'Unable to retrieve product'
        });
    }
});

    
// Create a product
router.post('/', authenticateToken, authorizeAdmin, async (req, res) => {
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
        const documentReference = await db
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



// update a product PUT api/products/:id
// data validated with Joi before saving
router.put('/:id', authenticateToken, authorizeAdmin, async (req, res) => {
    try {
        // validate the data sent in the request body 
        const { error, value } = productSchema.validate(req.body);

        if (error) {
            return res.status(400).json({
                error: error.details[0].message
            });
        }

        // Get the product id from the URL
        const productId = req.params.id;

        // create a reference to the existing forestore document
        const documentReference = db
            .collection('products')
            .doc(productId);

        // check the product exists
        const documentSnapshot = await documentReference.get();

        if (!documentSnapshot.exists) {
            return res.status(404).json({
                error: 'Product not found'
            });
        }

        // Update the existing product with the validated data
        await documentReference.update(value);

        res.status(200).json({
            message: 'Product updated successfully',
            id: productId,
            product: value
        });

    } catch (error) {
        console.error('Error updating product:', error);

        res.status(500).json({
            error: 'Unable to update product'
        });
    }
});

// Delete route /api/products/:id
router.delete('/:id', authenticateToken, authorizeAdmin, async (req, res) =>{
    try {
        // get the product id from url
        const productId = req.params.id;

        // create a reference to the product document in firestore
        const documentReference = db
            .collection('products')
            .doc(productId);

        // check if product exists
        const documentSnapshot = await documentReference.get();

        if (!documentSnapshot.exists) {
            return res.status(404).json({
                error: 'Product not found'
            });
        }

        // Delete the product from firestore
        await documentReference.delete();

        res.status(200).json({
            message: 'Product deleted successfully',
            id: productId
        });

    } catch (error) {
        console.error('Error deleting product:', error);

        
        res.status(500).json({
            error: 'Unable to delete product'
        });
    }
});


module.exports = router;