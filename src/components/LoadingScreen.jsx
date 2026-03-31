import { motion } from 'framer-motion';

const LoadingScreen = () => {
    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-dark flex flex-col items-center justify-center"
        >
            <div className="relative w-32 h-32 mb-8">
                <motion.div
                    animate={{ 
                        scale: [1, 1.2, 1],
                        rotate: [0, 180, 360],
                        borderRadius: ["20%", "50%", "20%"] 
                    }}
                    transition={{ 
                        duration: 2, 
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-50 blur-xl"
                />
                <motion.div
                    animate={{ 
                        rotate: [0, -360]
                    }}
                    transition={{ 
                        duration: 3, 
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute inset-0 border-4 border-t-primary border-r-transparent border-b-secondary border-l-transparent rounded-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-black text-white font-outfit">N</span>
                </div>
            </div>
            <motion.h2 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-2xl font-bold text-white tracking-widest font-outfit uppercase"
            >
                NutriSense AI
            </motion.h2>
            <motion.div
                 initial={{ width: 0 }}
                 animate={{ width: 200 }}
                 transition={{ duration: 1.5, ease: "easeInOut" }}
                 className="h-0.5 bg-primary/30 mt-4 rounded-full"
            >
                <motion.div 
                    animate={{ x: [-200, 200] }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="h-full w-20 bg-primary shadow-[0_0_10px_#2ab7ca]"
                />
            </motion.div>
        </motion.div>
    );
};

export default LoadingScreen;
