import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Image as ImageIcon, Sparkles, Brain, ArrowRight, X } from 'lucide-react';

const NutritionAnalyzer = () => {
  const [dragActive, setDragActive] = useState(false);
  const [image, setImage] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files[0]);
    }
  };

  const handleFiles = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => setImage(e.target.result);
    reader.readAsDataURL(file);
  };

  const startAnalysis = () => {
    setAnalyzing(true);
    // Simulate complex AI calculation
    setTimeout(() => setAnalyzing(false), 3000);
  };

  return (
    <div className="glass-morphism rounded-[3rem] p-4 md:p-8 flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1">
                <h2 className="text-4xl font-black text-white mb-4 leading-tight">Vision Analytics</h2>
                <p className="text-gray-400 mb-8 text-lg">Upload a photo of your meal and let Gemini + Claude analyze your macros in seconds.</p>

                <div 
                    onDragEnter={handleDrag} 
                    onDragLeave={handleDrag} 
                    onDragOver={handleDrag} 
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current.click()}
                    className={`relative h-64 md:h-80 rounded-[2.5rem] border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center cursor-pointer group overflow-hidden ${dragActive ? 'border-primary bg-primary/5 scale-[0.98]' : 'border-white/10 hover:border-primary/50'}`}
                >
                    <input type="file" ref={fileInputRef} className="hidden" onChange={(e) => e.target.files[0] && handleFiles(e.target.files[0])} accept="image/*" />
                    
                    <AnimatePresence mode="wait">
                        {image ? (
                            <motion.div 
                                initial={{ opacity: 0 }} 
                                animate={{ opacity: 1 }} 
                                className="absolute inset-0 z-0"
                            >
                                <img src={image} className="w-full h-full object-cover" alt="Preview" />
                                <div className="absolute inset-0 bg-dark/40 backdrop-blur-sm group-hover:bg-dark/20 transition-all duration-300" />
                            </motion.div>
                        ) : null}
                    </AnimatePresence>

                    <div className="relative z-10 flex flex-col items-center text-center px-6">
                        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                             <ImageIcon className="text-primary w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Drop your image here</h3>
                        <p className="text-sm text-gray-500">JPG, PNG or WEBP (Max 10MB)</p>
                    </div>
                </div>
            </div>

            <div className="w-full md:w-[380px] bg-white/5 rounded-[2.5rem] p-8 border border-white/5 flex flex-col">
                <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-6 font-outfit uppercase tracking-widest flex items-center gap-2">
                         <Brain className="text-primary" size={20} />
                         AI Engine Status
                    </h3>
                    
                    <div className="space-y-6">
                        <div className="flex items-center justify-between p-4 rounded-2xl bg-dark border border-white/5">
                            <span className="text-gray-400 text-sm">Image Recognition</span>
                            <span className="text-xs px-2 py-1 bg-green-500/10 text-green-500 rounded-md font-bold">READY</span>
                        </div>
                        <div className="flex items-center justify-between p-4 rounded-2xl bg-dark border border-white/5">
                            <span className="text-gray-400 text-sm">Macro Calculation</span>
                            <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-md font-bold">ACTIVE</span>
                        </div>
                        <div className="flex items-center justify-between p-4 rounded-2xl bg-dark border border-white/5">
                            <span className="text-gray-400 text-sm">Advice Layer</span>
                            <span className="text-xs px-2 py-1 bg-amber-500/10 text-amber-500 rounded-md font-bold">WAITING</span>
                        </div>
                    </div>
                </div>

                <motion.button
                    disabled={!image || analyzing}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={startAnalysis}
                    className={`w-full mt-8 py-5 rounded-2xl flex items-center justify-center gap-3 font-bold text-lg transition-all duration-300 shadow-xl ${!image ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : 'bg-gradient-to-r from-primary to-primary-dark text-white shadow-primary/20'}`}
                >
                    {analyzing ? (
                        <>
                            <Sparkles className="animate-spin" size={24} />
                            Analyzing Food...
                        </>
                    ) : (
                        <>
                            Analyze Nutrition
                            <ArrowRight size={24} />
                        </>
                    )}
                </motion.button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default NutritionAnalyzer;
