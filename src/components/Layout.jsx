import { motion } from 'framer-motion';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen relative">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.div
           key="page-content"
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           transition={{ duration: 0.5 }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
      
      <footer className="relative z-10 py-12 px-4 border-t border-white/5 bg-dark-darker/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary rotate-12 flex items-center justify-center">
                    <span className="text-white font-black text-xl">N</span>
                </div>
                <span className="text-xl font-bold font-outfit uppercase tracking-tighter">NutriSense AI</span>
            </div>
            
            <div className="flex gap-8 text-gray-500 text-sm">
                <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-primary transition-colors">Documentation</a>
            </div>
            
            <p className="text-gray-500 text-sm">© 2026 NutriSense AI. Optimized for AMD Workshops.</p>
        </div>
      </footer>
    </div>
  );
};

import { AnimatePresence } from 'framer-motion';
export default Layout;
