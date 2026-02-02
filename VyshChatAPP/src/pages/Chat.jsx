import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/chat/Sidebar';
import ChatWindow from '../components/chat/ChatWindow';
import { getCurrentUser } from '../utils/auth';

const Chat = () => {
    const navigate = useNavigate();
    const [currentUser, setCurrentUser] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);

    // Load user and messages
    useEffect(() => {
        const user = getCurrentUser();
        if (!user) {
            navigate('/');
            return;
        }
        setCurrentUser(user);

        // Load messages from LocalStorage (shared "database")
        const storedMsgs = localStorage.getItem('ping_messages');
        if (storedMsgs) {
            setMessages(JSON.parse(storedMsgs));
        }
    }, [navigate]);

    const handleSendMessage = (text) => {
        if (!currentUser || !selectedUser) return;

        const newMessage = {
            id: Date.now().toString(),
            senderId: currentUser.id,
            receiverId: selectedUser.id,
            text,
            timestamp: new Date().toISOString(),
        };

        const updatedMessages = [...messages, newMessage];
        setMessages(updatedMessages);
        localStorage.setItem('ping_messages', JSON.stringify(updatedMessages));
    };

    if (!currentUser) return null;

    return (
        <div className="flex w-full h-screen bg-[#09090b] overflow-hidden relative">
            <div className="flex w-full h-full max-w-[1920px] mx-auto z-10 bg-[#09090b] overflow-hidden">
                <Sidebar
                    onSelectUser={setSelectedUser}
                    selectedUser={selectedUser}
                    currentUser={currentUser}
                />
                <div className={`flex-1 flex flex-col h-full bg-[#09090b] border-l border-white/5 ${!selectedUser ? 'hidden md:flex' : 'flex'}`}>
                    <ChatWindow
                        selectedUser={selectedUser}
                        messages={messages}
                        currentUser={currentUser}
                        onSendMessage={handleSendMessage}
                    />
                </div>
            </div>
        </div>
    );
};

export default Chat;
