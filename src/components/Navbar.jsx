import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Play, Search as SearchIcon, User } from 'lucide-react';
import GoogleSignInButton from './GoogleSignInButton';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Dashboard', path: '/' },
        { name: 'Analysis', path: '#analyzer' },
        { name: 'Features', path: '#features' },
        { name: 'Discovery', path: '/search' },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${scrolled ? 'py-4 bg-dark-darker/80 backdrop-blur-xl border-b border-white/5' : 'py-8 bg-transparent'}`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-3">
                    <motion.div 
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.8 }}
                        className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20"
                    >
                        <span className="text-white font-black text-xl">N</span>
                    </motion.div>
                    <span className="text-2xl font-bold font-outfit uppercase tracking-tighter text-white">NutriSense</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <Link 
                            key={link.name} 
                            to={link.path.startsWith('#') ? '/' + link.path : link.path}
                            className={`text-sm font-semibold uppercase tracking-widest nav-link ${location.pathname === link.path ? 'text-primary' : 'text-gray-400 hover:text-white'}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <div className="h-6 w-[1px] bg-white/10 mx-2" />
                    <GoogleSignInButton />
                </div>

                {/* Mobile Trigger */}
                <button 
                    className="lg:hidden p-2 text-white"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-y-0 right-0 w-full md:w-[400px] bg-dark-darker border-l border-white/5 z-[70] shadow-2xl p-12"
                    >
                        <div className="flex flex-col h-full gap-8">
                             <div className="flex justify-between items-center mb-8">
                                <span className="text-2xl font-bold font-outfit tracking-tighter">MENU</span>
                                <button onClick={() => setMobileMenuOpen(false)} className="p-2 glass-morphism rounded-full">
                                    <X size={24} />
                                </button>
                             </div>
                             
                             <div className="flex flex-col gap-6">
                                {navLinks.map((link, index) => (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.1 + (index * 0.1) }}
                                    >
                                        <Link 
                                            to={link.path.startsWith('#') ? '/' + link.path : link.path}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="text-4xl font-black uppercase tracking-tighter hover:text-primary transition-colors"
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                ))}
                             </div>

                             <div className="mt-auto pt-10 border-t border-white/5">
                                <GoogleSignInButton />
                             </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
