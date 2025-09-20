import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Globe, Leaf, Waves, TreePine, Users, Award, TrendingUp, LogIn, UserPlus } from 'lucide-react';
import { UserRole } from '../App';
import AuthInterface from './AuthInterface';

interface LandingPageProps {
  onLogin: (role: UserRole) => void;
}

export default function LandingPage({ onLogin }: LandingPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const [showAuth, setShowAuth] = useState(false);
  
  const earthRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const scaleTransform = useTransform(scrollYProgress, [0, 0.5], [1, 1.2]);

  return (
    <div ref={containerRef} className="relative">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Animated Earth Background */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ rotateY: earthRotate, scale: scaleTransform }}
        >
          <div className="relative w-96 h-96 rounded-full overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1533921482637-8e125577dde6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXJ0aCUyMHBsYW5ldCUyMHNwYWNlfGVufDF8fHx8MTc1NzkyMDQ2Nnww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Earth"
              className="w-full h-full object-cover"
            />
            {/* Glowing overlay for carbon zones */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-blue-500/20 to-emerald-500/20 animate-pulse" />
          </div>
        </motion.div>

        {/* Floating Particles */}
        <div className="absolute inset-0">
          {Array.from({ length: 30 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-emerald-400/60 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
              }}
              animate={{
                x: [null, Math.random() * window.innerWidth],
                y: [null, Math.random() * window.innerHeight],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 8 + Math.random() * 4,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <motion.div
          className="relative z-10 text-center text-white max-w-4xl px-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <motion.h1 
            className="text-6xl md:text-8xl mb-6 bg-gradient-to-r from-emerald-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent"
            animate={{ backgroundPosition: ['0%', '100%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            Carbon Footprint Registry
          </motion.h1>
          
          <motion.p
            className="text-xl md:text-2xl mb-12 text-slate-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            Blockchain-powered forest restoration and carbon offset verification
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={() => setShowAuth(true)}
                className="bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 border-0 text-white transition-all duration-300 px-8 py-4 text-lg shadow-2xl shadow-emerald-500/25"
                size="lg"
              >
                <LogIn className="w-5 h-5 mr-2" />
                Enter Registry
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={() => setShowAuth(true)}
                variant="outline"
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all duration-300 px-8 py-4 text-lg"
                size="lg"
              >
                <UserPlus className="w-5 h-5 mr-2" />
                Join Community
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <motion.section 
        className="py-20 px-6"
        style={{ y: parallaxY }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-4xl md:text-6xl text-center text-white mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Regenerating Our Planet
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: TreePine,
                title: "Forest Restoration",
                description: "AI-verified tree planting with real-time monitoring",
                image: "https://images.unsplash.com/photo-1714414828900-650eab1251eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBjYW5vcHklMjBhZXJpYWx8ZW58MXx8fHwxNzU4MDE5NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080",
                color: "from-emerald-500/20 to-green-600/20"
              },
              {
                icon: Waves,
                title: "Coastal Protection",
                description: "Mangrove restoration and marine ecosystem recovery",
                image: "https://images.unsplash.com/photo-1669338301909-ef7424917c38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMGNvYXN0YWwlMjBlY29zeXN0ZW18ZW58MXx8fHwxNzU4MDE5NzE3fDA&ixlib=rb-4.1.0&q=80&w=1080",
                color: "from-blue-500/20 to-cyan-600/20"
              },
              {
                icon: Globe,
                title: "Global Impact",
                description: "Blockchain-verified carbon credits and transparent tracking",
                image: "https://images.unsplash.com/photo-1533921482637-8e125577dde6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXJ0aCUyMHBsYW5ldCUyMHNwYWNlfGVufDF8fHx8MTc1NzkyMDQ2Nnww&ixlib=rb-4.1.0&q=80&w=1080",
                color: "from-purple-500/20 to-indigo-600/20"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ y: -10 }}
              >
                <Card className="relative overflow-hidden bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${feature.color}`} />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <feature.icon className="w-8 h-8 text-emerald-400 mr-3" />
                      <h3 className="text-xl text-white">{feature.title}</h3>
                    </div>
                    <p className="text-slate-300">{feature.description}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        className="py-20 px-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: "2.5M", label: "Trees Planted", icon: TreePine },
              { value: "150K", label: "Tons CO₂ Offset", icon: Leaf },
              { value: "85", label: "Projects Active", icon: Globe },
              { value: "12K", label: "Community Members", icon: Users },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <stat.icon className="w-8 h-8 text-emerald-400 mx-auto mb-4" />
                <motion.div
                  className="text-3xl text-white mb-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 1, delay: index * 0.2 }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-slate-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Authentication Modal */}
      <AnimatePresence>
        {showAuth && (
          <AuthInterface
            onLogin={onLogin}
            onClose={() => setShowAuth(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}