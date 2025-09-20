import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'motion/react';

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  decimals?: number;
  separator?: string;
  color?: string;
  particleEffect?: boolean;
}

export default function AnimatedCounter({
  value,
  duration = 2,
  prefix = '',
  suffix = '',
  className = '',
  decimals = 0,
  separator = ',',
  color = 'text-emerald-400',
  particleEffect = false
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [particles, setParticles] = useState<Array<{id: number, x: number, y: number}>>([]);

  const spring = useSpring(0, { duration: duration * 1000 });
  
  useEffect(() => {
    spring.set(value);
    
    if (particleEffect && value > displayValue) {
      // Create particles when value increases
      const newParticles = Array.from({ length: 5 }, (_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100
      }));
      setParticles(newParticles);
      
      // Remove particles after animation
      setTimeout(() => setParticles([]), 2000);
    }
  }, [value, spring, particleEffect, displayValue]);

  useEffect(() => {
    const unsubscribe = spring.onChange((latest) => {
      setDisplayValue(latest);
    });
    return unsubscribe;
  }, [spring]);

  const formatNumber = (num: number) => {
    const formatted = num.toFixed(decimals);
    const parts = formatted.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, separator);
    return parts.join('.');
  };

  return (
    <div className={`relative inline-block ${className}`}>
      {/* Particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={`absolute w-1 h-1 rounded-full ${color.replace('text-', 'bg-')} pointer-events-none`}
          initial={{ 
            x: `${particle.x}%`, 
            y: `${particle.y}%`, 
            opacity: 1, 
            scale: 0 
          }}
          animate={{ 
            y: `${particle.y - 50}%`, 
            opacity: 0, 
            scale: 1 
          }}
          transition={{ duration: 2, ease: "easeOut" }}
        />
      ))}
      
      {/* Counter */}
      <motion.span
        className={`${color} tabular-nums`}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {prefix}
        <motion.span
          key={value}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {formatNumber(displayValue)}
        </motion.span>
        {suffix}
      </motion.span>
      
      {/* Glow effect */}
      <motion.div
        className={`absolute inset-0 ${color.replace('text-', 'bg-')}/20 blur-lg -z-10`}
        animate={{
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}