//  we use in memory database
let users = [
    {
        id: 1, 
        name: "Amit Sharma", 
        mob: "684684xxxx", 
        email: "amit.example@gmail.com"
    },
    {
        id: 2, 
        name: "Shiva Yadav", 
        mob: "954684xxxx", 
        email: "shiva.example@gmail.com"}
];

let nextId = 3;

export const getAllUsers = () => {
    return users.map((user) => ({ ...user }));
}

export const getUserById = (pid) => {
    const found = users.find((user) => user.id === pid);
    return found ? { ...found } : undefined;
}



export const getUsers = () => getAllUsers();

export const addUser = (user) => {
    const newUser = { ...user, id: nextId++ };
    users.push(newUser);
    return { ...newUser };
}

export const updateUser = (pid, updateData) => {
    const index = users.findIndex((user) => user.id === pid);
    if (index === -1) {
        return false;
    }

    const updatedUser = { ...updateData, id: pid };
    users[index] = updatedUser;
    return { ...updatedUser };
}

export const deleteUser = (pid) => {
    const index = users.findIndex((user) => user.id === pid);
    if (index === -1) {
        return false;
    }

    users.splice(index, 1);
    return true;
}
