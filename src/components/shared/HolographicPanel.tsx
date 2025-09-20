import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

interface HolographicPanelProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
  gradient?: string;
  glowColor?: string;
  depth?: number;
}

export default function HolographicPanel({ 
  children, 
  title, 
  className = '', 
  gradient = 'from-emerald-500/10 to-blue-500/10',
  glowColor = 'emerald',
  depth = 5
}: HolographicPanelProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [`${depth}deg`, `-${depth}deg`]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [`-${depth}deg`, `${depth}deg`]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const glowColors = {
    emerald: 'shadow-emerald-500/20 border-emerald-500/30',
    blue: 'shadow-blue-500/20 border-blue-500/30',
    purple: 'shadow-purple-500/20 border-purple-500/30',
    yellow: 'shadow-yellow-500/20 border-yellow-500/30',
    red: 'shadow-red-500/20 border-red-500/30',
  };

  return (
    <motion.div
      ref={ref}
      className={`relative group cursor-pointer perspective-1000 ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
    >
      {/* Holographic glow */}
      <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl ${glowColors[glowColor as keyof typeof glowColors]?.split(' ')[0] || 'shadow-emerald-500/20'}`} />
      
      {/* Main panel */}
      <Card className={`relative bg-white/5 backdrop-blur-md border ${glowColors[glowColor as keyof typeof glowColors] || 'border-emerald-500/30'} hover:border-opacity-50 transition-all duration-500 shadow-2xl overflow-hidden`}>
        {/* Animated border effect */}
        <div className="absolute inset-0 rounded-xl">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
        </div>
        
        {/* Scan line effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent h-1"
          animate={{
            y: [0, 300, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        
        {title && (
          <CardHeader className="relative z-10">
            <CardTitle className="text-white flex items-center">
              {title}
              <motion.div
                className="w-2 h-2 bg-emerald-400 rounded-full ml-2"
                animate={{
                  opacity: [1, 0.3, 1],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </CardTitle>
          </CardHeader>
        )}
        
        <CardContent className="relative z-10">
          {children}
        </CardContent>
        
        {/* Corner accents */}
        <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-cyan-400/50" />
        <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-cyan-400/50" />
        <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-cyan-400/50" />
        <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-cyan-400/50" />
      </Card>
    </motion.div>
  );
}