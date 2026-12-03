// User Routes

const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Joi = require('joi');
const db = require('../config/firebase');
const authenticateToken = require('../middleware/authMiddleware');
const authorizeAdmin = require('../middleware/adminMiddleware');


const router = express.Router();




// Joi validation schema for user registration
const userSchema = Joi.object({
    username: Joi.string().trim().min(3).required(),
    email: Joi.string().email().required(),
    password: Joi.string()
        .min(8)
        .pattern(/[A-Z]/, 'uppercase letter')
        .pattern(/[a-z]/, 'lowercase letter')
        .pattern(/[0-9]/, 'number')
        .pattern(/[!@#$%^&*(),.?":{}|<>]/, 'special character')
        .required()
});


// POST /api/users - create a new user account
// the password is hashed with bcrupt before it is stored
router.post('/', async (req, res) => {
    try {
        // validate
        const { error, value } = userSchema.validate(req.body);

        // ensure all required info has been provided
        if (error) {
            return res.status(400).json({
                error: error.details[0].message
        });
    }

    // get the validated user information
    const { username, email, password } = value;
        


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
    res.status(201).json({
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


// POST /api/users/login
// the password is compared with the stored bcrypt hash
router.post('/login', async (req, res) => {
    try {
        // Get the login info sent by user
        const { email, password } = req.body;

        // make sure both values are given
        if (!email || !password) {
            return res.status(400).json({
                error: 'Email and password are required'
            });
        }

        // search firestore for a user with that email
        const snapshot = await db
            .collection('users')
            .where('email', '==', email)
            .limit(1)
            .get();

        // if no match - reject the login
        if (snapshot.empty) {
            return res.status(404).json({
                error: 'Invalid email or password'
            });
        }

        // get the first matching user document
        const document = snapshot.docs[0];
        const user = document.data();

        // compare the password entered by the user with the stored hash
        const passwordMatches = await bcrypt.compare(
            password,
            user.passwordHash
        );

        if(!passwordMatches) {
            return res.status(401).json({
                error: 'Invalid email or password'
            });
        }

        // create a JWT after password has been verified, expires after 1 hour
        const token = jwt.sign(
            {
                userId: document.id,
                isAdmin: user.isAdmin
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1h'
            }
        );

        // if password matches return basic user info NOT password or hash
        res.status(200).json({
            message: 'Login successful',
            id: document.id,
            username: user.username,
            email: user.email,
            isAdmin: user.isAdmin,
            token: token
        });

    } catch (error) {
        console.error('Error logging in:', error);

        res.status(500).json({
            error: 'Unable to log in'
        });
    }
    
});

// GET /api/users/profile      testing
router.get('/profile', authenticateToken, (req, res) => {
    // the middleware has already verified the token
    res.status(200).json({
        message: 'You have accessed a protected route!',
        user: req.user
    });
});

// GET all users (admin only)
router.get('/', authenticateToken, authorizeAdmin, async (req, res) => {
    try {
        const snapshot = await db.collection('users').get();

        const users = snapshot.docs.map((document) => {
            const user = document.data();

            return {
                id: document.id,
                username: user.username,
                email: user.email,
                isAdmin: user.isAdmin
            };
        });
        res.status(200).json(users);
    } catch (error) {
        console.error('Error retrieving users:', error);

        res.status(500).json({
            error: 'Unable to retrieve users'
        });
    }
});

// DELETE a user (admin only)
router.delete('/:id', authenticateToken, authorizeAdmin, async (req, res) => {
    try {
        const userId = req.params.id;

        // prevent an admin from deleting their own account
        if (userId === req.user.userId) {
            return res.status(400).json({
                error: 'You cannot delete your own account'
            });
        }
        const userRef = db.collection('users').doc(userId);
        const userDoc = await userRef.get();

        if (!userDoc.exists) {
            return res.status(404).json({
                error: 'User not found'
            });
        }
        await userRef.delete();

        res.status(200).json({
            message: 'User deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({
            error: 'Unable to delete user'
        });
    }
});

// admin-only route
router.get('/admin', authenticateToken, authorizeAdmin, (req, res) => {
    res.status(200).json({
        message: 'Welcome, admin! You have accessed the admin-only route.'
    });
}


);

module.exports = router;