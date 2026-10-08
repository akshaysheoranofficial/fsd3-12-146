<<<<<<< HEAD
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
    return users;
}

export const getUserById = (pid) => {
    const found = users.find((user) => user.id === pid);
    return found;
}



export const getUsers = () => users;

export const addUser = (user) => {
    user.id = nextId++;
    users.push(user);
    return user;
}

export const updateUser = (pid, updateData) => {
    const index = users.findIndex ((user) => user.id === pid);
    if (index == -1) {
        return false;
    }
    updateData.id = pid;
    users[index] = updateData;
    return updateData;
}

export const deleteUser = (pid) => {
    const index = users.findIndex((user) => user.id === pid);
    if (index == -1) {
        return false;
    }
    users.splice(index, 1);
}

=======
// we use in memory database
let users = [
    {id:1,name:'Amit Sharma',mob:'98345xxxxx',email:'amit.example@exam.com'},
    {id:2,name:'Monika Verma',mob:'92345xxxxx',email:'moni.example@exam.com'},
]

let nextId = 3;

export const getUsers = () => users;
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
