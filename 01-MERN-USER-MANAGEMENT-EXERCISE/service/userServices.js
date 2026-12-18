
const User = require('../model/userSchema');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');

// Password validation
const validatePassword = (password) => {
    if (typeof password !== 'string' || password.length < 8) {
        return false;
    }

    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasSpecialChar = /[^A-Za-z0-9]/.test(password);

    return hasUppercase && hasLowercase && hasSpecialChar;
};

// Field validation
const validateFields = (data, isUpdate = false) => {
    const errors = [];

    const allowedFields = [
        'name',
        'email',
        'password',
        'age',
        'role'
    ];

    Object.keys(data).forEach((field) => {
        if (!allowedFields.includes(field)) {
            errors.push(`Invalid field: ${field}`);
        }
    });

    if (!isUpdate || data.name !== undefined) {
        if (
            !data.name ||
            typeof data.name !== 'string' ||
            !data.name.trim()
        ) {
            errors.push('Name is required');
        }
    }

    if (!isUpdate || data.email !== undefined) {
        if (!data.email) {
            errors.push('Email is required');
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())
        ) {
            errors.push('Enter a valid email');
        }
    }

    if (!isUpdate || data.password !== undefined) {
        if (!data.password) {
            errors.push('Password is required');
        } else if (!validatePassword(data.password)) {
            errors.push(
                'Password must be at least 8 characters and contain uppercase, lowercase and special characters'
            );
        }
    }

    if (!isUpdate || data.age !== undefined) {
        if (
            data.age === undefined ||
            data.age === null ||
            data.age === ''
        ) {
            errors.push('Age is required');
        } else if (
            !Number.isFinite(Number(data.age)) ||
            Number(data.age) < 18
        ) {
            errors.push('Age must be 18 or above');
        }
    }

    if (data.role !== undefined) {
        if (!['USER', 'ADMIN'].includes(data.role)) {
            errors.push('Role must be USER or ADMIN');
        }
    }

    return errors;
};

// Create user
const addUser = async (userData) => {
    const errors = validateFields(userData);

    if (errors.length) {
        const error = new Error('Validation failed');
        error.statusCode = 400;
        error.errors = errors;
        throw error;
    }

    const email = userData.email.toLowerCase().trim();

    // Check duplicate email
    const existingUser = await User.findOne({ email });

    if (existingUser) {
        const error = new Error('Email already exists');
        error.statusCode = 409;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    try {
        const user = await User.create({
            ...userData,
            email,
            name: userData.name.trim(),
            age: Number(userData.age),
            password: hashedPassword
        });

        // Remove password from response
        const safeUser = user.toObject();
        delete safeUser.password;

        return safeUser;

    } catch (error) {
        if (error.code === 11000) {
            const duplicateError = new Error('Email already exists');
            duplicateError.statusCode = 409;
            throw duplicateError;
        }

        throw error;
    }
};

// Get all users
const getAllUsers = async () => {
    return await User.find().select('-password');
};

// Get user by ID
const getAUser = async (id) => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        const error = new Error('Invalid user ID');
        error.statusCode = 400;
        throw error;
    }

    const user = await User.findById(id).select('-password');

    if (!user) {
        const error = new Error('User not found');
        error.statusCode = 404;
        throw error;
    }

    return user;
};

// Update user
const updateUser = async (id, updateData) => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        const error = new Error('Invalid user ID');
        error.statusCode = 400;
        throw error;
    }

    if (!Object.keys(updateData).length) {
        const error = new Error('Please provide fields to update');
        error.statusCode = 400;
        throw error;
    }

    const errors = validateFields(updateData, true);

    if (errors.length) {
        const error = new Error('Validation failed');
        error.statusCode = 400;
        error.errors = errors;
        throw error;
    }

    const updatedData = { ...updateData };

    if (updatedData.email) {
        updatedData.email = updatedData.email.toLowerCase().trim();

        const existingUser = await User.findOne({
            email: updatedData.email,
            _id: { $ne: id }
        });

        if (existingUser) {
            const error = new Error('Email already exists');
            error.statusCode = 409;
            throw error;
        }
    }

    if (updatedData.name) {
        updatedData.name = updatedData.name.trim();
    }

    if (updatedData.age !== undefined) {
        updatedData.age = Number(updatedData.age);
    }

    if (updatedData.password) {
        updatedData.password = await bcrypt.hash(
            updatedData.password,
            10
        );
    }

    try {
        const user = await User.findByIdAndUpdate(
            id,
            updatedData,
            {
                new: true,
                runValidators: true
            }
        ).select('-password');

        if (!user) {
            const error = new Error('User not found');
            error.statusCode = 404;
            throw error;
        }

        return user;

    } catch (error) {
        if (error.code === 11000) {
            const duplicateError = new Error('Email already exists');
            duplicateError.statusCode = 409;
            throw duplicateError;
        }

        throw error;
    }
};

// Delete user
const deleteUser = async (id) => {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        const error = new Error('Invalid user ID');
        error.statusCode = 400;
        throw error;
    }

    const user = await User.findByIdAndDelete(id);

    if (!user) {
        const error = new Error('User not found');
        error.statusCode = 404;
        throw error;
    }

    return user;
};

module.exports = {
    addUser,
    getAllUsers,
    getAUser,
    updateUser,
    deleteUser
};
