import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Waves, Leaf, Users, Award, TrendingUp, LogIn, UserPlus, Shield, Zap, Globe2, TreePine } from 'lucide-react';
import { UserRole } from '../App';
import BlueBlockAuthInterface from './BlueBlockAuthInterface';

interface BlueBlockLandingPageProps {
  onLogin: (role: UserRole) => void;
}

export default function BlueBlockLandingPage({ onLogin }: BlueBlockLandingPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  
  const waveOffset1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const waveOffset2 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const scaleTransform = useTransform(scrollYProgress, [0, 0.5], [1, 1.2]);

  // Floating mangrove particles
  const mangroveParticles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 4 + Math.random() * 2
  }));

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-x-hidden">
      {/* Animated Background Waves */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div 
          className="absolute inset-0 bg-gradient-to-b from-blue-900/20 via-teal-900/30 to-emerald-900/40"
          style={{ y: waveOffset1 }}
        />
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-blue-500/10 to-emerald-500/5"
          style={{ y: waveOffset2 }}
        />
        
        {/* Animated SVG Waves */}
        <svg className="absolute bottom-0 w-full h-64" viewBox="0 0 1200 320" preserveAspectRatio="none">
          <motion.path
            d="M0,160 C300,100 600,220 1200,160 L1200,320 L0,320 Z"
            fill="url(#wave1)"
            animate={{
              d: [
                "M0,160 C300,100 600,220 1200,160 L1200,320 L0,320 Z",
                "M0,140 C300,200 600,120 1200,180 L1200,320 L0,320 Z",
                "M0,160 C300,100 600,220 1200,160 L1200,320 L0,320 Z"
              ]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M0,200 C300,160 600,240 1200,200 L1200,320 L0,320 Z"
            fill="url(#wave2)"
            animate={{
              d: [
                "M0,200 C300,160 600,240 1200,200 L1200,320 L0,320 Z",
                "M0,220 C300,180 600,140 1200,220 L1200,320 L0,320 Z",
                "M0,200 C300,160 600,240 1200,200 L1200,320 L0,320 Z"
              ]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="wave1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(6, 182, 212, 0.3)" />
              <stop offset="100%" stopColor="rgba(16, 185, 129, 0.5)" />
            </linearGradient>
            <linearGradient id="wave2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(34, 197, 94, 0.2)" />
              <stop offset="100%" stopColor="rgba(5, 150, 105, 0.4)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Floating Mangrove Particles */}
      <div className="fixed inset-0 pointer-events-none">
        {mangroveParticles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 10, -10, 0],
              rotate: [0, 180, 360],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
            }}
          >
            <Leaf className="w-4 h-4 text-emerald-400/60" />
          </motion.div>
        ))}
      </div>

      {/* Hero Section */}
      <motion.section 
        className="relative min-h-screen flex items-center justify-center px-6"
        style={{ scale: scaleTransform }}
      >
        <div className="text-center max-w-6xl mx-auto relative z-20">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 text-cyan-300 border border-cyan-500/30 px-6 py-2 text-lg">
              <Waves className="w-5 h-5 mr-2" />
              BlueBlock Registry
            </Badge>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            className="text-6xl md:text-8xl mb-8 bg-gradient-to-r from-cyan-300 via-blue-300 to-emerald-300 bg-clip-text text-transparent"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Blue Carbon
            <br />
            <motion.span
              className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ['0%', '100%', '0%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            >
              Restoration
            </motion.span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-xl md:text-2xl text-slate-300 mb-8 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Transparent, trustworthy, and community-driven coastal ecosystem restoration.
            <br className="hidden md:block" />
            <span className="text-cyan-300">Empowering India's journey to Net Zero 2070</span>
          </motion.p>

          {/* Net Zero 2070 Mission */}
          <motion.div
            className="bg-white/5 backdrop-blur-md rounded-2xl p-8 mb-12 border border-cyan-500/20 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <div className="flex items-center justify-center mb-4">
              <Globe2 className="w-8 h-8 text-emerald-400 mr-3" />
              <h3 className="text-2xl text-white">India's Net Zero 2070 Vision</h3>
            </div>
            <p className="text-slate-300 text-lg mb-6">
              India aims to reach net zero emissions by 2070. BlueBlock Registry makes mangrove restoration 
              <span className="text-emerald-400 font-medium"> measurable, verifiable, and profitable</span> for coastal communities.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl text-cyan-400 mb-2">🌊</div>
                <h4 className="text-white mb-2">Coastal Protection</h4>
                <p className="text-slate-400 text-sm">Mangroves protect coastlines and sequester 5x more carbon than terrestrial forests</p>
              </div>
              <div className="text-center">
                <div className="text-3xl text-emerald-400 mb-2">🌱</div>
                <h4 className="text-white mb-2">Community Empowerment</h4>
                <p className="text-slate-400 text-sm">Direct income for coastal communities through verified carbon credit sales</p>
              </div>
              <div className="text-center">
                <div className="text-3xl text-blue-400 mb-2">⛓️</div>
                <h4 className="text-white mb-2">Blockchain Verification</h4>
                <p className="text-slate-400 text-sm">AI-powered monitoring and immutable blockchain records ensure transparency</p>
              </div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap gap-6 justify-center relative z-30"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={() => {
                  setAuthMode('login');
                  setShowAuth(true);
                }}
                className="bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 border-0 text-white transition-all duration-300 px-8 py-4 text-lg shadow-2xl shadow-cyan-500/25"
                size="lg"
              >
                <LogIn className="w-5 h-5 mr-2" />
                Enter BlueBlock Registry
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={() => {
                  setAuthMode('signup');
                  setShowAuth(true);
                }}
                variant="outline"
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all duration-300 px-8 py-4 text-lg"
                size="lg"
              >
                <UserPlus className="w-5 h-5 mr-2" />
                Join Restoration Community
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* 3D Mangrove Scene */}
        <motion.div
          className="absolute right-10 top-1/2 transform -translate-y-1/2 hidden lg:block"
          style={{ y: parallaxY }}
          animate={{
            rotateY: [0, 10, -10, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div className="relative w-96 h-96">
            {/* Mangrove Silhouette */}
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 to-transparent rounded-full" />
            <TreePine className="absolute bottom-20 left-16 w-24 h-24 text-emerald-500/70" />
            <TreePine className="absolute bottom-16 left-32 w-20 h-20 text-emerald-400/60" />
            <TreePine className="absolute bottom-24 left-48 w-28 h-28 text-emerald-600/80" />
            
            {/* Floating Carbon Credits */}
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-6 h-6 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full shadow-lg"
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${30 + (i % 2) * 20}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.6, 1, 0.6],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.5,
                }}
              >
                <Zap className="w-4 h-4 text-white m-1" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      {/* Mission & Vision Section */}
      <motion.section 
        className="relative py-20 px-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-white mb-6 bg-gradient-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
              Our Mission & Vision
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Transforming coastal restoration into a transparent, profitable, and scientifically verified ecosystem
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <motion.div
              className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-cyan-500/20"
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center mr-4">
                  <Waves className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl text-white">Mission</h3>
              </div>
              <p className="text-slate-300 text-lg leading-relaxed">
                Empower coastal communities with <span className="text-cyan-400">AI-verified mangrove restoration</span> 
                that generates real income through blockchain-backed carbon credits, while protecting India's coastlines 
                and contributing to the <span className="text-emerald-400">Net Zero 2070 goal</span>.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-emerald-500/20"
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mr-4">
                  <Globe2 className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl text-white">Vision</h3>
              </div>
              <p className="text-slate-300 text-lg leading-relaxed">
                Create the world's most <span className="text-emerald-400">transparent and trustworthy</span> blue carbon 
                registry, where every mangrove sapling is AI-monitored, blockchain-verified, and community-owned, 
                making coastal restoration <span className="text-cyan-400">profitable and scalable</span>.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Beneficiaries Section */}
      <motion.section 
        className="relative py-20 px-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-white mb-6">
              Beneficiaries & Stakeholders
            </h2>
            <p className="text-xl text-slate-300">
              A complete ecosystem serving all stakeholders in the blue carbon economy
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Coastal Communities",
                description: "Direct income from mangrove restoration, AI-verified planting, transparent carbon credit sales",
                icon: Users,
                color: "from-emerald-500 to-teal-500",
                benefits: ["Real income", "Skill development", "Coastal protection"]
              },
              {
                title: "NGO Verifiers", 
                description: "AI-assisted verification tools, streamlined certification process, fraud detection",
                icon: Shield,
                color: "from-blue-500 to-cyan-500",
                benefits: ["AI verification", "Streamlined process", "Fraud detection"]
              },
              {
                title: "Government Bodies",
                description: "Real-time monitoring, transparent registry, progress tracking toward Net Zero 2070",
                icon: Award,
                color: "from-purple-500 to-indigo-500",
                benefits: ["Real-time data", "Policy insights", "Net Zero tracking"]
              },
              {
                title: "Corporate Buyers",
                description: "Verified carbon credits, transparent impact reports, blockchain-backed authenticity",
                icon: TrendingUp,
                color: "from-yellow-500 to-orange-500",
                benefits: ["Verified credits", "Impact reports", "ESG compliance"]
              }
            ].map((beneficiary, index) => (
              <motion.div
                key={index}
                className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
                viewport={{ once: true }}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${beneficiary.color} rounded-full flex items-center justify-center mb-4 mx-auto`}>
                  <beneficiary.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl text-white mb-3 text-center">{beneficiary.title}</h3>
                <p className="text-slate-300 text-sm mb-4 text-center">{beneficiary.description}</p>
                
                <div className="space-y-2">
                  {beneficiary.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center text-xs text-slate-400">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2" />
                      {benefit}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* How It Works */}
      <motion.section 
        className="relative py-20 px-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-white mb-6">
              How BlueBlock Works
            </h2>
            <p className="text-xl text-slate-300">
              From mangrove planting to carbon credit sales - a complete AI and blockchain-powered workflow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Community Restoration",
                description: "Communities plant mangroves and upload drone photos, GPS coordinates, and sensor data to BlueBlock Registry",
                icon: TreePine,
                color: "emerald"
              },
              {
                step: "02", 
                title: "AI Verification",
                description: "AI analyzes images to count saplings, predict survival rates, and calculate CO₂ absorption potential",
                icon: Zap,
                color: "blue"
              },
              {
                step: "03",
                title: "Blockchain Credits",
                description: "Verified projects mint carbon credits on blockchain. Communities earn income when credits are sold to corporations",
                icon: Award,
                color: "purple"
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/30 transition-all duration-300 p-8 h-full">
                  <div className="text-center">
                    <div className={`w-20 h-20 bg-${step.color}-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-${step.color}-500/30`}>
                      <step.icon className={`w-10 h-10 text-${step.color}-400`} />
                    </div>
                    
                    <div className={`text-6xl font-bold text-${step.color}-400/30 mb-4`}>
                      {step.step}
                    </div>
                    
                    <h3 className="text-2xl text-white mb-4">{step.title}</h3>
                    <p className="text-slate-300 leading-relaxed">{step.description}</p>
                  </div>
                </Card>
                
                {/* Connecting Arrow */}
                {index < 2 && (
                  <motion.div
                    className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10"
                    animate={{
                      x: [0, 10, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  >
                    <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full flex items-center justify-center">
                      <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-l-white" />
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Authentication Modal */}
      <AnimatePresence>
        {showAuth && (
          <BlueBlockAuthInterface
            onLogin={onLogin}
            onClose={() => setShowAuth(false)}
            initialMode={authMode}
          />
        )}
      </AnimatePresence>
    </div>
  );
}