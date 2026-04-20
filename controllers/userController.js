const getUsers = (req,res) => {
    res.send("Get Users");
    
}

const createUser = (req,res) => {
    res.send("Create User");
}

const updateUser = (req,res) => {
    res.send("Update User");
}

const deleteUser = (req,res) => {
    res.send("Delete User");
}

module.exports = {
    getUsers,
    createUser,
    updateUser,
    deleteUser
}