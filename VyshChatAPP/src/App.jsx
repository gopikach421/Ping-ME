import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Login from './pages/Login';
import Register from './pages/Register';
import Chat from './pages/Chat';
import AddFriend from './pages/AddFriend';
import CustomCursor from './components/ui/CustomCursor';

// Wrapper for AnimatePresence
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/add-friend" element={<AddFriend />} />
      </Routes>
    </AnimatePresence>
  );
};

import { ThemeProvider } from './hooks/useTheme';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="bg-[var(--color-canvas)] min-h-screen text-[var(--color-text-main)] font-outfit overflow-hidden transition-colors duration-500">
          <CustomCursor />
          <AnimatedRoutes />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
