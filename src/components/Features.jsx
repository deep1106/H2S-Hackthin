import { motion } from 'framer-motion';
import { Zap, Camera, Shield, Heart, BarChart3, Clock } from 'lucide-react';

const features = [
  {
    title: "AI Analysis",
    description: "Multi-modal vision analysis powered by Gemini for instant food identification.",
    icon: Camera,
    color: "from-blue-400 to-cyan-500",
    delay: 0.1
  },
  {
    title: "Detailed Macros",
    description: "Comprehensive breakdown of proteins, carbs, fats, and micronutrients.",
    icon: BarChart3,
    color: "from-purple-400 to-pink-500",
    delay: 0.2
  },
  {
    title: "Health Guard",
    description: "Proactive warnings for allergens and ingredients that clash with your goals.",
    icon: Shield,
    color: "from-emerald-400 to-teal-500",
    delay: 0.3
  },
  {
    title: "Real-time Metrics",
    description: "Track your progress throughout the day with automated daily targets.",
    icon: Zap,
    color: "from-orange-400 to-amber-500",
    delay: 0.4
  },
  {
    title: "Heart Health",
    description: "Specific focus on cardiovascular metrics and anti-inflammatory diets.",
    icon: Heart,
    color: "from-red-400 to-rose-500",
    delay: 0.5
  },
  {
    title: "Log History",
    description: "Never lose a meal. Your entire history is stored and analyzed for patterns.",
    icon: Clock,
    color: "from-indigo-400 to-violet-500",
    delay: 0.6
  }
];

const Features = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {features.map((feature, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: feature.delay }}
          whileHover={{ translateY: -10 }}
          className="glass-morphism p-8 rounded-3xl group cursor-pointer transition-all duration-300 glow-card"
        >
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
            <feature.icon className="text-white w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors duration-300">
            {feature.title}
          </h3>
          <p className="text-gray-400 leading-relaxed">
            {feature.description}
          </p>
        </motion.div>
      ))}
    </div>
  );
};

export default Features;
