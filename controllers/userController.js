const users = require('../data/users');

const getUsers = (req, res) => {
    res.status(200).json(users);
};


// POST create user
const createUser = (req, res) => {

    const newUser = {
        id: users.length + 1,
        name: req.body.name,
        age: req.body.age
    };

    users.push(newUser);

    res.status(201).json({
        message: "User created",
        user: newUser
    });
};


// PATCH update user
const updateUser = (req, res) => {

    const id = parseInt(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    if (req.body.name) {
        user.name = req.body.name;
    }

    if (req.body.age) {
        user.age = req.body.age;
    }

    res.status(200).json({
        message: "User updated",
        user
    });
};


// DELETE user
const deleteUser = (req, res) => {

    const id = parseInt(req.params.id);

    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    users.splice(index, 1);

    res.status(200).json({
        message: "User deleted"
    });
};


module.exports = {
    getUsers,
    createUser,
    updateUser,
    deleteUser
};