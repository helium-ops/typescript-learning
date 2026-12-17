type User = {
    id: number
    username: string
    role: "member" | "contributor" | "admin"
}
type updatedUser = Partial<User>
let nextUserId: number = 0;
const users: User[] = [
    { id: 1, username: "john_doe", role: "member" },
    { id: 2, username: "jane_smith", role: "contributor" },
    { id: 3, username: "alice_jones", role: "admin" },
    { id: 4, username: "charlie_brown", role: "member" },
];

function updateUser(id: number, updates: updatedUser) {
    const user = users.find((user)=>user.id === id);
    if(user === undefined){
        throw new Error(`User with the id ${id} does not exist.`)
    }
    Object.assign(user, updates);
}

function addNewUser(newUser: Omit<User, 'id'>): User{
    const user: User = {
      id: nextUserId++,
      ...newUser
    }
    users.push(user);
    return user;
}

// Example updates:
updateUser(1, { username: "new_john_doe" });
updateUser(4, { role: "contributor" });

addNewUser({username: 'josh_schmoe', role: 'member'})
console.log(users)
