import { motion } from 'framer-motion';
import { Plus, Flame, Fish, Wheat } from 'lucide-react';

const recentItems = [
  { name: "Avocado Toast with Egg", calories: 342, protein: 12, carbs: 24, type: "Breakfast" },
  { name: "Grilled Chicken Salad", calories: 420, protein: 38, carbs: 12, type: "Lunch" },
  { name: "Salmon with Quinoa", calories: 512, protein: 35, carbs: 42, type: "Dinner" },
];

const Foods = () => {
  return (
    <div className="glass-morphism rounded-[2.5rem] p-8 md:p-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2 font-outfit">Daily Tracker</h2>
          <p className="text-gray-400">Manage your nutrition intake for today</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-full flex items-center gap-2 font-semibold shadow-lg shadow-primary/20 transition-all duration-300"
        >
          <Plus size={20} />
          Add Meal Manually
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-semibold text-gray-300 mb-6 uppercase tracking-wider">Recent Logs</h3>
          {recentItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  {item.type === "Breakfast" ? <Wheat size={24} /> : item.type === "Lunch" ? <Fish size={24} /> : <Flame size={24} />}
                </div>
                <div>
                  <h4 className="text-white font-semibold group-hover:text-primary transition-colors">{item.name}</h4>
                  <p className="text-sm text-gray-500">{item.type} • Today 12:30 PM</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xl font-bold text-white block">{item.calories} kcal</span>
                <span className="text-xs text-primary font-medium">{item.protein}g protein</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-primary-dark to-dark-lighter p-8 rounded-[2rem] border border-primary/20 shadow-xl relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700">
               <Flame size={120} />
             </div>
             <div className="relative z-10">
               <h3 className="text-primary-light font-bold mb-2 uppercase tracking-widest text-sm">Target Status</h3>
               <div className="mb-6">
                 <span className="text-5xl font-black text-white">1,274</span>
                 <span className="text-gray-400 ml-2">/ 2,200 kcal</span>
               </div>
               
               <div className="w-full bg-white/10 h-3 rounded-full mb-8 overflow-hidden">
                 <motion.div 
                   initial={{ width: 0 }}
                   whileInView={{ width: '58%' }}
                   transition={{ duration: 1.5, ease: "easeOut" }}
                   className="h-full bg-gradient-to-r from-primary to-primary-light"
                 />
               </div>

               <div className="grid grid-cols-2 gap-4">
                 <div className="p-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
                    <p className="text-xs text-gray-400 mb-1">Protein</p>
                    <p className="text-lg font-bold text-white">82<span className="text-xs text-primary lowercase ml-1">g left</span></p>
                 </div>
                 <div className="p-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
                    <p className="text-xs text-gray-400 mb-1">Carbs</p>
                    <p className="text-lg font-bold text-white">145<span className="text-xs text-secondary lowercase ml-1">g left</span></p>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Foods;
