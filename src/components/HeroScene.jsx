import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sphere, MeshDistortMaterial, MeshWobbleMaterial } from '@react-three/drei';
import { useRef } from 'react';
import { motion } from 'framer-motion';

const AnimatedShape = () => {
  const meshRef = useRef();
  
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = time * 0.2;
    meshRef.current.rotation.y = time * 0.3;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef}>
        <Sphere args={[1, 100, 100]} scale={2.4}>
          <MeshDistortMaterial
            color="#2ab7ca"
            attach="material"
            distort={0.4}
            speed={2}
            roughness={0.1}
            metalness={0.8}
          />
        </Sphere>
      </mesh>
      
      <mesh position={[2, 1, -1]}>
        <Sphere args={[0.4, 32, 32]}>
          <MeshWobbleMaterial color="#ff6b6b" factor={0.6} speed={2} />
        </Sphere>
      </mesh>
      
      <mesh position={[-2, -1, 1]}>
        <Sphere args={[0.3, 32, 32]}>
          <MeshWobbleMaterial color="#4ecdc4" factor={0.8} speed={3} />
        </Sphere>
      </mesh>
    </Float>
  );
};

const HeroScene = () => {
  return (
    <div className="relative h-[80vh] md:h-screen w-full overflow-hidden bg-dark-darker">
      <div className="absolute inset-0 z-0 opacity-40">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#2ab7ca" />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#ff6b6b" />
          <spotLight position={[0, 5, 0]} intensity={2} color="#ffffff" />
          <AnimatedShape />
          <OrbitControls enableZoom={false} enablePan={false} />
        </Canvas>
      </div>

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
        >
          <span className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-sm font-semibold mb-6 inline-block uppercase tracking-widest">
            Revolutionizing Nutrition
          </span>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight tracking-tighter">
            Smart Health <br />
            <span className="gradient-text">NutriSense AI</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Harness the power of Multi-Modal Vision AI to transform your diet. Just one photo to unlock detailed nutritional insights and customized meal planning.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 text-lg hover:bg-primary-dark transition-all duration-300"
            >
              Get Started Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 glass-morphism text-white font-bold rounded-2xl text-lg hover:bg-white/10 transition-all duration-300"
            >
              Learn More
            </motion.button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce cursor-pointer flex flex-col items-center gap-2">
        <span className="text-xs uppercase tracking-widest text-gray-500">Scroll to Explore</span>
        <div className="w-1 h-12 bg-gradient-to-b from-primary to-transparent rounded-full" />
      </div>
    </div>
  );
};

export default HeroScene;
