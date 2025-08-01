const express = require('express');
const authController = require('../controllers/auth.controller');
const authMiddleware = require('../middlewares/auth.middleware');   
const router = express.Router();

// Register route
router.post('/register', authController.register);  

// Login route
router.post('/login', authController.login);

// Protected route example
router.get('/profile', authMiddleware.authenticate, (req, res) => {
    res.status(200).json({
        message: "Profile accessed",
        user: {
            id: req.user._id,
            username: req.user.username,
            email: req.user.email,
            role: req.user.role,
        },
    });
});