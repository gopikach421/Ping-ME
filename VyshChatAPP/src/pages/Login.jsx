import React, { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, AlertCircle, Eye, EyeOff, Moon, Sun } from 'lucide-react';
import { loginUser } from '../utils/auth';
import PandaScene from '../components/auth/Panda';
import { useTheme } from '../hooks/useTheme';

const Login = () => {
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({ email: '', password: '' });

    // Panda Logic State
    const [isPasswordFocused, setIsPasswordFocused] = useState(false);
    const [isLookingCurious, setIsLookingCurious] = useState(false); // i.e., show password clicked
    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
        setIsLookingCurious(!showPassword); // Toggle curious state
    };

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        if (!formData.email || !formData.password) {
            setError("Please enter credentials");
            return;
        }

        setLoading(true);
        setTimeout(() => {
            try {
                loginUser(formData.email, formData.password);
                setLoading(false);
                navigate('/chat');
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        }, 1000);
    };

    return (
        <div className="relative w-full h-screen flex flex-col items-center justify-center bg-[var(--color-canvas)] overflow-hidden subtle-grid transition-colors duration-500">
            {/* Theme Toggle */}
            <button
                onClick={toggleTheme}
                className="absolute top-6 right-6 p-3 rounded-full bg-[var(--color-surface)] shadow-lg hover:scale-110 transition-transform z-50 text-[var(--color-text-main)] border border-[var(--color-border)]"
            >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* 3D Panda Scene Container */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full h-[30vh] absolute top-0 lg:relative lg:h-[350px] lg:w-[400px] z-0 pointer-events-none lg:pointer-events-auto"
            >
                <Suspense fallback={null}>
                    <PandaScene
                        isPasswordFocused={isPasswordFocused}
                        isLookingCurious={isLookingCurious}
                    />
                </Suspense>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 100 }}
                className="relative z-10 w-full max-w-sm p-8 premium-glass rounded-2xl shadow-xl mt-[15vh] lg:-mt-16"
            >
                <div className="text-center mb-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-3xl font-light text-[var(--color-text-main)] tracking-widest uppercase mb-1"
                    >
                        Ping Me
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-[var(--color-text-muted)] text-xs uppercase tracking-widest"
                    >
                        Sign in to continue
                    </motion.p>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mb-6 p-2 bg-red-500/10 border border-red-500/20 text-center text-red-500 text-xs flex justify-center items-center gap-2 rounded"
                    >
                        <AlertCircle size={12} /> {error}
                    </motion.div>
                )}

                <form onSubmit={handleLogin} className="space-y-5">
                    <div className="space-y-4">
                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="relative group"
                        >
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] group-focus-within:text-[var(--color-primary)] transition-colors" size={18} />
                            <input
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                type="email"
                                autoComplete="username"
                                placeholder="EMAIL"
                                className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg py-3 pl-10 pr-4 text-[var(--color-text-main)] placeholder-[var(--color-text-muted)] outline-none focus:border-[var(--color-primary)] focus:bg-[var(--color-surface-hover)] transition-all duration-300 text-sm shadow-sm"
                            />
                        </motion.div>

                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="relative group"
                        >
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] group-focus-within:text-[var(--color-primary)] transition-colors" size={18} />
                            <input
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                onFocus={() => setIsPasswordFocused(true)}
                                onBlur={() => setIsPasswordFocused(false)}
                                type={showPassword ? "text" : "password"}
                                autoComplete="current-password"
                                placeholder="PASSWORD"
                                className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg py-3 pl-10 pr-10 text-[var(--color-text-main)] placeholder-[var(--color-text-muted)] outline-none focus:border-[var(--color-primary)] focus:bg-[var(--color-surface-hover)] transition-all duration-300 text-sm shadow-sm"
                            />
                            <button
                                type="button"
                                onClick={togglePasswordVisibility}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors focus:outline-none"
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        </motion.div>
                    </div>

                    <motion.button
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.7 }}
                        whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-[var(--color-primary)] text-[var(--color-primary-foreground)] font-bold py-3.5 rounded-lg shadow-md hover:brightness-110 transition-all uppercase text-xs tracking-widest relative overflow-hidden"
                        disabled={loading}
                    >
                        <span className="relative z-10">{loading ? "Logging in..." : "Login"}</span>
                    </motion.button>
                </form>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mt-8 text-center text-xs text-[var(--color-text-muted)]"
                >
                    First time here?
                    <Link to="/register" className="ml-2 text-[var(--color-primary)] hover:underline uppercase tracking-wide font-medium">
                        Register for free
                    </Link>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default Login;
