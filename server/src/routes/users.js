// User Routes

const express = require('express');
const bcrypt = require('bcrypt');
const db = require('../config/firebase');

const router = express.Router();


// POST /api/users - create a new user account
// the password is hashed with bcrupt before it is stored
router.post('/', async (req, res) => {
    try {
        // Get the user information sent by the client
        const { username, email, password } = req.body;

        // ensure all required info has been provided
        if (!username || !email || !password) {
            return res.status(400).json({
                error: 'Username, email and password are required'
            });
        }

        // Hash password before storing, 10 = the cost/work factor for creating the hash
        const passwordHash = await bcrypt.hash(password, 10);

        // create the new user document in firestore
        const documentReference = await db
            .collection('users')
            .add({
                username,
                email,
                passwordHash,
                isAdmin: false
            });

        // return confirmation without sending the password or hash back to client
        res.status(202).json({
            message: 'User created successfully',
            id: documentReference.id,
            username,
            email
        });

    } catch (error) {
        console.error('Error creating user:', error);

        res.status(500).json({
            error: 'Unable to create user'
        });
    }
});




module.exports = router;