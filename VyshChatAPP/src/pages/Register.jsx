import React, { useState, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, Mail, ArrowRight, Check, AlertCircle, Moon, Sun } from 'lucide-react';
import { registerUser } from '../utils/auth';
import PandaScene from '../components/auth/Panda';
import { useTheme } from '../hooks/useTheme';

const Register = () => {
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Panda Logic
    const [isPasswordFocused, setIsPasswordFocused] = useState(false);
    const [isLookingCurious, setIsLookingCurious] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleRegister = (e) => {
        e.preventDefault();
        if (step === 1) {
            if (!formData.name || !formData.email) {
                setError('Please fill in all fields');
                return;
            }
            setStep(2);
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }
        if (!formData.password) {
            setError('Password is required');
            return;
        }

        setLoading(true);

        setTimeout(() => {
            try {
                registerUser({
                    name: formData.name,
                    email: formData.email,
                    password: formData.password
                });
                setLoading(false);
                navigate('/');
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        }, 1000);
    };

    return (
        <div className="relative w-full h-screen flex flex-col items-center justify-center bg-[var(--color-canvas)] overflow-hidden subtle-grid transition-colors duration-500">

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
                className="w-full h-[30vh] absolute top-0 lg:relative lg:h-[350px] lg:w-[300px] pointer-events-none lg:pointer-events-auto"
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
                className="relative z-10 w-full max-w-md p-8 premium-glass rounded-2xl shadow-xl mt-[15vh] lg:-mt-16"
            >
                <div className="mb-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-2xl font-light text-[var(--color-text-main)] tracking-wide"
                    >
                        Create Account
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-[var(--color-text-muted)] mt-1 text-sm"
                    >
                        Join Ping Me today
                    </motion.p>

                    <div className="w-full h-[1px] bg-[var(--color-border)] mt-6 relative rounded-full overflow-hidden">
                        <motion.div
                            className="absolute top-0 left-0 h-full bg-[var(--color-primary)]"
                            initial={{ width: "50%" }}
                            animate={{ width: step === 1 ? "50%" : "100%" }}
                            transition={{ duration: 0.5, ease: "circOut" }}
                        />
                    </div>
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mb-4 p-2 bg-red-500/10 border border-red-500/20 text-red-500 text-xs flex items-center gap-2 rounded"
                    >
                        <AlertCircle size={14} /> {error}
                    </motion.div>
                )}

                <form onSubmit={handleRegister} className="space-y-6">
                    <AnimatePresence mode="wait">
                        {step === 1 ? (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.2 }}
                                className="space-y-4"
                            >
                                <motion.div
                                    initial={{ x: -10, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="space-y-1"
                                >
                                    <label className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-widest font-semibold">Username</label>
                                    <div className="relative group">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] group-focus-within:text-[var(--color-primary)] transition-colors" size={16} />
                                        <input
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            type="text"
                                            className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg py-2.5 pl-10 pr-4 text-[var(--color-text-main)] placeholder-[var(--color-text-muted)] outline-none focus:border-[var(--color-primary)] focus:bg-[var(--color-surface-hover)] transition-all text-sm shadow-sm"
                                            autoFocus
                                        />
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ x: -10, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                    className="space-y-1"
                                >
                                    <label className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-widest font-semibold">Email</label>
                                    <div className="relative group">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] group-focus-within:text-[var(--color-primary)] transition-colors" size={16} />
                                        <input
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            type="email"
                                            className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg py-2.5 pl-10 pr-4 text-[var(--color-text-main)] placeholder-[var(--color-text-muted)] outline-none focus:border-[var(--color-primary)] focus:bg-[var(--color-surface-hover)] transition-all text-sm shadow-sm"
                                        />
                                    </div>
                                </motion.div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.2 }}
                                className="space-y-4"
                            >
                                <motion.div
                                    initial={{ x: -10, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.2 }}
                                    className="space-y-1"
                                >
                                    <label className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-widest font-semibold">Password</label>
                                    <div className="relative group">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] group-focus-within:text-[var(--color-primary)] transition-colors" size={16} />
                                        <input
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            onFocus={() => setIsPasswordFocused(true)}
                                            onBlur={() => setIsPasswordFocused(false)}
                                            type="password"
                                            className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg py-2.5 pl-10 pr-4 text-[var(--color-text-main)] placeholder-[var(--color-text-muted)] outline-none focus:border-[var(--color-primary)] focus:bg-[var(--color-surface-hover)] transition-all text-sm shadow-sm"
                                            autoFocus
                                        />
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ x: -10, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                    className="space-y-1"
                                >
                                    <label className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-widest font-semibold">Confirm Password</label>
                                    <div className="relative group">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] group-focus-within:text-[var(--color-primary)] transition-colors" size={16} />
                                        <input
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            onFocus={() => setIsPasswordFocused(true)}
                                            onBlur={() => setIsPasswordFocused(false)}
                                            type="password"
                                            className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg py-2.5 pl-10 pr-4 text-[var(--color-text-main)] placeholder-[var(--color-text-muted)] outline-none focus:border-[var(--color-primary)] focus:bg-[var(--color-surface-hover)] transition-all text-sm shadow-sm"
                                        />
                                    </div>
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        className="w-full bg-[var(--color-primary)] text-[var(--color-primary-foreground)] font-bold py-3 rounded-lg shadow-md hover:brightness-110 transition-colors flex items-center justify-center gap-2 text-sm"
                        disabled={loading}
                    >
                        {loading ? "Processing..." : (step === 1 ? "Next" : "Create Account")}
                        {!loading && (step === 1 ? <ArrowRight size={16} /> : <Check size={16} />)}
                    </motion.button>
                </form>

                <div className="mt-8 text-center text-xs text-[var(--color-text-muted)]">
                    Already have an account?
                    <Link to="/" className="ml-1 text-[var(--color-primary)] hover:underline transition-all font-medium">
                        Log in
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default Register;
