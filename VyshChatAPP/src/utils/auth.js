// Auth & Storage Utilities

// Keys
const USERS_KEY = 'ping_users';
const CURRENT_USER_KEY = 'ping_current_user';

// Get all registered users
export const getUsers = () => {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
};

// Register a new user
export const registerUser = (userData) => {
    const users = getUsers();
    if (users.find(u => u.email === userData.email)) {
        throw new Error('User already exists');
    }

    // Create simple ID and empty friends list
    const newUser = {
        ...userData,
        id: Date.now().toString(),
        friends: [], // List of friend IDs
        avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=' + userData.name,
        status: 'online'
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return newUser;
};

// Login user
export const loginUser = (email, password) => {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        throw new Error('Invalid credentials');
    }

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    return user;
};

// Get current logged in user
export const getCurrentUser = () => {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
};

// Logout
export const logoutUser = () => {
    localStorage.removeItem(CURRENT_USER_KEY);
};

// Add Friend
export const addFriend = (currentUserId, friendId) => {
    const users = getUsers();
    const currentUserIdx = users.findIndex(u => u.id === currentUserId);
    const friendIdx = users.findIndex(u => u.id === friendId); // Actually checks if friend exists in global DB

    if (currentUserIdx === -1) return false;

    // If friend isn't in global DB (for simulation, we might want to allow adding 'anyone' or just real users)
    // For this strict requirement, we only add if they exist in our "Registered" mock DB OR a Global Directory.
    // Let's assume we can add other registered users.

    if (friendIdx === -1) return false; // Friend must exist
    if (users[currentUserIdx].friends.includes(friendId)) return true; // Already friends

    users[currentUserIdx].friends.push(friendId);
    // Optional: Add reverse friendship
    // users[friendIdx].friends.push(currentUserId);

    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    // Update current user session if it's the one logged in
    const currentUser = getCurrentUser();
    if (currentUser && currentUser.id === currentUserId) {
        currentUser.friends.push(friendId);
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(currentUser));
    }

    return true;
};

// Dummy "Global Directory" Generator (If no users exist, we can show these to add)
// But user said "user should register". So we only find OTHER registered users.
// However, if I am the first user, I have no one to add.
// So, I will seed a few "System" users if the DB is empty, ONLY for the purpose of having someone to add?
// User said "dont add demo users". Okay, so initially it will be strictly empty.
// You must register 2 users in different browsers (or logout/login) to chat.
// I'll stick to that strict interpretation. Use 2 accounts to test.
