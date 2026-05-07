const express = require('express');

const router = express.Router();

const {
    getUsers,
    createUser,
    updateUser,
    deleteUser
} = require('../controllers/userController');


// GET
router.get('/', getUsers);


// POST
router.post('/', createUser);


// PATCH
router.patch('/:id', updateUser);


// DELETE
router.delete('/:id', deleteUser);


module.exports = router;