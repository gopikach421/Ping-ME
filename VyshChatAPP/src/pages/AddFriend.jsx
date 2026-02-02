import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, UserPlus, ArrowLeft, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getUsers, getCurrentUser, addFriend } from '../utils/auth';

const AddFriend = () => {
    const navigate = useNavigate();
    const [currentUser, setCurrentUser] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    // All users is the "Global Directory" simulation
    const [allUsers, setAllUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [addedIds, setAddedIds] = useState([]);

    useEffect(() => {
        const user = getCurrentUser();
        if (!user) {
            navigate('/');
            return;
        }
        setCurrentUser(user);
        setAddedIds(user.friends || []);

        const loadedUsers = getUsers().filter(u => u.id !== user.id); // Exclude self
        setAllUsers(loadedUsers);
    }, [navigate]);

    useEffect(() => {
        if (!searchTerm.trim()) {
            setFilteredUsers([]);
            return;
        }
        const lower = searchTerm.toLowerCase();
        const results = allUsers.filter(u =>
            u.name.toLowerCase().includes(lower) ||
            u.email.toLowerCase().includes(lower)
        );
        setFilteredUsers(results);
    }, [searchTerm, allUsers]);

    const handleAdd = (friendId) => {
        const success = addFriend(currentUser.id, friendId);
        if (success) {
            setAddedIds(prev => [...prev, friendId]);
        }
    };

    return (
        <div className="w-full h-screen bg-[#09090b] text-white flex flex-col items-center p-6 subtle-grid">
            <div className="w-full max-w-2xl mt-10">
                <div className="flex items-center gap-4 mb-8">
                    <button onClick={() => navigate('/chat')} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <ArrowLeft size={24} />
                    </button>
                    <h1 className="text-2xl font-light tracking-wide">Add Friends</h1>
                </div>

                {/* Animated Search Bar */}
                <motion.div
                    layout
                    className="relative group mb-10"
                >
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-white transition-colors" size={20} />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search by name or email..."
                        className="w-full bg-[#18181b] border border-white/10 rounded-lg py-4 pl-12 pr-4 text-white placeholder-gray-600 outline-none focus:border-white/30 transition-all shadow-xl text-lg font-light"
                        autoFocus
                    />
                </motion.div>

                <div className="space-y-3">
                    {searchTerm && filteredUsers.length === 0 && (
                        <div className="text-center text-gray-600 mt-10">No users found. Try searching for "Registered User".</div>
                    )}

                    {filteredUsers.map(user => {
                        const isAdded = addedIds.includes(user.id);
                        return (
                            <motion.div
                                key={user.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-[#18181b] p-4 rounded-lg border border-white/5 flex justify-between items-center hover:border-white/10 transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-white/10 rounded-full overflow-hidden">
                                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover opacity-80" />
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-gray-200">{user.name}</h3>
                                        <p className="text-sm text-gray-600">{user.email}</p>
                                    </div>
                                </div>

                                <button
                                    onClick={() => handleAdd(user.id)}
                                    disabled={isAdded}
                                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${isAdded ? 'bg-green-500/10 text-green-500' : 'bg-white text-black hover:bg-gray-200'}`}
                                >
                                    {isAdded ? <><Check size={16} /> Added</> : <><UserPlus size={16} /> Add</>}
                                </button>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default AddFriend;
