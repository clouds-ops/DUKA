import users from '../data/users.js';

const getAllUsers = (req, res) => {
    res.json(users);

};

const getUserById = (req, res) => {
    const id = Number(req.params.id);
    const user = users.find(user => user.id ===id);

    if (!user) {
    return res.status(404).json({
        message: "User not found"
    });
}

    res.json(user);
}

//Updating user.
const updateuser = (req, res) => {
    const id = Number(req.params.id);
    const index = users.findIndex(user => user.id === id);


        if (index === -1) {
        return res.status(404).json({
        message: "User not found"
    });
    }

        users[index] = {
        ...users[index],
        ...req.body
    };

        res.json({
            message: "User updated successfully",
            user: users[index]
    });
};


export { getAllUsers, getUserById, updateuser };