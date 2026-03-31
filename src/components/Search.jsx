import { motion } from 'framer-motion';
import { Search as SearchIcon, Filter, MapPin, Star, Clock } from 'lucide-react';
import { useState } from 'react';

const Search = () => {
    const [query, setQuery] = useState('');

    return (
        <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <h1 className="text-5xl md:text-7xl font-black mb-6">Discovery Hub</h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">Find healthy restaurants near you or discover community recipes optimized for your fitness goals.</p>
            </motion.div>

            <div className="relative max-w-4xl mx-auto mb-16">
                 <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                    <SearchIcon className="text-primary" size={24} />
                 </div>
                 <input 
                    type="text" 
                    placeholder="Search recipes, ingredients or restaurants..." 
                    className="w-full bg-white/5 border border-white/10 rounded-[2rem] py-6 pl-16 pr-8 text-xl text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-light"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                 />
                 <button className="absolute right-4 top-1/2 -translate-y-1/2 p-4 bg-primary text-white rounded-2xl shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all">
                    <Filter size={24} />
                 </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-morphism rounded-[2rem] overflow-hidden group hover:translate-y-[-8px] transition-all duration-300"
                    >
                        <div className="h-56 bg-gray-800 relative">
                             <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-60" />
                             <div className="absolute top-4 right-4 bg-dark/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-accent flex items-center gap-1">
                                <Star size={12} fill="currentColor" /> 4.8
                             </div>
                        </div>
                        <div className="p-8">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-xs uppercase tracking-widest text-primary font-bold">Trending Recipe</span>
                                <div className="flex items-center gap-1 text-gray-500 text-xs font-medium">
                                    <Clock size={12} /> 25 mins
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">Quinoa Mediterranean Bowl</h3>
                            <p className="text-gray-400 text-sm mb-6 line-clamp-2">High protein, vegan friendly meal with fresh vegetables and zesty lemon dressing.</p>
                            
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                     <div className="w-8 h-8 rounded-full bg-gray-700" title="Author" />
                                     <span className="text-xs text-gray-300">By Elena R.</span>
                                </div>
                                <span className="text-white font-black">410 <span className="text-xs font-normal text-gray-500">kcal</span></span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Search;
