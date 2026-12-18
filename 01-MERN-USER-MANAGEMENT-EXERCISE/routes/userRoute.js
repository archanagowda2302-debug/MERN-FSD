
const express = require('express');
const router = express.Router();

const {
    addUser,
    getAllUsers,
    getAUser,
    updateUser,
    deleteUser
} = require('../controller/userController');

// Create user
router.post('/', addUser);

// Get all users
router.get('/', getAllUsers);

// Get single user
router.get('/:id', getAUser);

// Update user (support both methods)
router.put('/:id', updateUser);
router.patch('/:id', updateUser);

// Delete user
router.delete('/:id', deleteUser);

module.exports = router;
