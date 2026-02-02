import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Smile, Paperclip, MoreVertical } from 'lucide-react';

const ChatWindow = ({ selectedUser, messages, currentUser, onSendMessage }) => {
    const [inputText, setInputText] = React.useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!inputText.trim()) return;
        onSendMessage(inputText);
        setInputText('');
    };

    if (!selectedUser) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center bg-[#09090b] text-gray-500 z-10 w-full subtle-grid">
                <div className="text-center p-8 opacity-50">
                    <h3 className="text-xl font-light text-white mb-2 tracking-wide uppercase">Ping Me</h3>
                    <p className="text-gray-600 text-sm max-w-xs mx-auto">Select a friend to begin chatting</p>
                </div>
            </div>
        );
    }

    // Filter messages for this conversation
    const conversationMessages = messages.filter(m =>
        (m.senderId === currentUser.id && m.receiverId === selectedUser.id) ||
        (m.senderId === selectedUser.id && m.receiverId === currentUser.id)
    );

    return (
        <div className="flex-1 flex flex-col bg-[#09090b] relative overflow-hidden h-full z-10 ml-0">
            {/* Header */}
            <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center bg-[#09090b]/95 backdrop-blur-sm sticky top-0 z-10">
                <div className="flex items-center gap-4">
                    <div className="w-9 h-9 rounded-full bg-gray-800 overflow-hidden border border-white/10">
                        <img src={selectedUser.avatar} alt={selectedUser.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <h3 className="text-gray-200 font-medium text-sm tracking-wide">{selectedUser.name}</h3>
                        <p className="text-xs text-green-500/80">Active now</p>
                    </div>
                </div>
                <div className="flex gap-4 text-gray-500">
                    {/* Removed Video/Phone Icons as requested */}
                    <MoreVertical size={18} className="hover:text-white cursor-pointer transition-colors" />
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 custom-scrollbar subtle-grid">
                {conversationMessages.length === 0 && (
                    <div className="flex justify-center mt-20">
                        <span className="text-xs text-gray-700 bg-white/5 px-4 py-1 rounded-full uppercase tracking-widest">No messages yet</span>
                    </div>
                )}

                <AnimatePresence initial={false}>
                    {conversationMessages.map((msg) => {
                        const isOwnMessage = msg.senderId === currentUser.id;

                        return (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ duration: 0.3 }}
                                className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`max-w-[75%] md:max-w-[60%] relative group`}>
                                    <div
                                        className={`px-5 py-3 text-[14px] leading-relaxed shadow-sm break-words
                        ${isOwnMessage
                                                ? 'bg-white text-black rounded-2xl rounded-tr-sm'
                                                : 'bg-[#18181b] text-gray-200 border border-white/10 rounded-2xl rounded-tl-sm'
                                            }`}
                                    >
                                        {msg.text}
                                    </div>
                                    <span className={`text-[9px] text-gray-600 mt-1 block ${isOwnMessage ? 'text-right' : 'text-left'} opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider`}>
                                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
                <div ref={messagesEndRef} className="h-1" />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/5 bg-[#09090b] z-20">
                <form onSubmit={handleSend} className="relative flex items-center gap-3 max-w-4xl mx-auto">
                    <div className="flex items-center gap-2 bg-[#18181b] rounded-full p-1.5 pl-4 border border-white/5 focus-within:border-white/20 transition-all w-full">
                        <button type="button" className="text-gray-500 hover:text-white transition-colors">
                            <Paperclip size={18} />
                        </button>
                        <input
                            type="text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder="Type a message..."
                            className="flex-1 bg-transparent text-gray-200 placeholder-gray-600 outline-none h-10 text-sm"
                        />
                        <button type="button" className="text-gray-500 hover:text-yellow-500 transition-colors mr-2">
                            <Smile size={18} />
                        </button>
                    </div>
                    <motion.button
                        type="submit"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        disabled={!inputText.trim()}
                        className="p-3 bg-white text-black rounded-full shadow-lg disabled:opacity-50 disabled:grayscale transition-all"
                    >
                        <Send size={18} strokeWidth={2.5} className="ml-0.5" />
                    </motion.button>
                </form>
            </div>
        </div>
    );
};

export default ChatWindow;
