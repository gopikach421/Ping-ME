import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, LogOut, UserPlus, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { logoutUser, getUsers } from '../../utils/auth';

const Sidebar = ({ onSelectUser, selectedUser, currentUser }) => {
    const navigate = useNavigate();
    const [friends, setFriends] = useState([]);

    useEffect(() => {
        if (currentUser && currentUser.friends) {
            // Fetch full friend objects from IDs
            const allUsers = getUsers();
            const myFriends = allUsers.filter(u => currentUser.friends.includes(u.id));
            setFriends(myFriends);
        }
    }, [currentUser]);

    const handleLogout = () => {
        logoutUser();
        navigate('/');
    };

    return (
        <motion.div
            className="w-full md:w-80 h-full bg-[#121212] border-r border-white/5 flex flex-col z-20 flex-shrink-0"
        >
            <div className="p-5 border-b border-white/5 flex justify-between items-center bg-[#121212]">
                <h2 className="text-lg font-semibold text-white tracking-wide">
                    Ping Me
                </h2>
                <div className="flex gap-2">
                    <button onClick={() => navigate('/add-friend')} title="Add Friend" className="text-gray-400 hover:text-white transition-colors p-2 rounded-full hover:bg-white/5">
                        <UserPlus size={18} />
                    </button>
                    <button onClick={handleLogout} title="Logout" className="text-gray-400 hover:text-red-400 transition-colors p-2 rounded-full hover:bg-white/5">
                        <LogOut size={18} />
                    </button>
                </div>
            </div>

            <div className="p-4">
                <button onClick={() => navigate('/add-friend')} className="w-full bg-[#18181b] border border-white/5 rounded-md py-2.5 px-4 text-left text-sm text-gray-500 hover:border-white/20 transition-all flex items-center gap-2">
                    <Search size={14} /> Find friends...
                </button>
            </div>

            <div className="flex-1 overflow-y-auto px-2 space-y-1 custom-scrollbar">
                {friends.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-gray-600 space-y-4">
                        <Users size={32} className="opacity-20" />
                        <p className="text-sm">No friends yet</p>
                        <button onClick={() => navigate('/add-friend')} className="text-xs text-blue-400 hover:underline">Find someone</button>
                    </div>
                ) : (
                    friends.map((user) => (
                        <motion.div
                            key={user.id}
                            layoutId={`user-${user.id}`}
                            onClick={() => onSelectUser(user)}
                            className={`p-3 rounded-md flex items-center gap-3 cursor-pointer transition-all duration-200 group border border-transparent ${selectedUser?.id === user.id ? 'bg-white/5 border-white/5' : 'hover:bg-white/5'}`}
                        >
                            <div className="relative">
                                <div className="w-10 h-10 rounded-full bg-[#27272a] flex items-center justify-center overflow-hidden">
                                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover opacity-90" />
                                </div>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-baseline mb-0.5">
                                    <h3 className={`text-sm font-medium truncate ${selectedUser?.id === user.id ? 'text-white' : 'text-gray-400'}`}>{user.name}</h3>
                                </div>
                                <p className="text-xs text-gray-600 truncate group-hover:text-gray-500 transition-colors">Start a conversation</p>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>

            <div className="p-4 border-t border-white/5 bg-[#0f0f10]">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center text-xs font-bold">
                        {currentUser?.name?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <div className="flex-1">
                        <p className="text-sm font-medium text-gray-200">{currentUser?.name || 'User'}</p>
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider">
                            Online
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Sidebar;
