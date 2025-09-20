import React, { useMemo } from 'react';
import { motion } from 'motion/react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  color: string;
}

interface ParticleSystemProps {
  count?: number;
  className?: string;
  particleType?: 'carbon' | 'leaf' | 'energy' | 'blockchain';
  intensity?: 'low' | 'medium' | 'high';
}

export default function ParticleSystem({ 
  count = 30, 
  className = '', 
  particleType = 'carbon',
  intensity = 'medium'
}: ParticleSystemProps) {
  const particles = useMemo(() => {
    const intensityMultiplier = {
      low: 0.5,
      medium: 1,
      high: 2
    };
    
    const actualCount = Math.floor(count * intensityMultiplier[intensity]);
    
    return Array.from({ length: actualCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 4,
      color: getParticleColor(particleType)
    }));
  }, [count, particleType, intensity]);

  function getParticleColor(type: string) {
    switch (type) {
      case 'carbon':
        return ['bg-emerald-400/40', 'bg-green-400/40', 'bg-teal-400/40'][Math.floor(Math.random() * 3)];
      case 'leaf':
        return ['bg-green-400/60', 'bg-emerald-500/60', 'bg-lime-400/60'][Math.floor(Math.random() * 3)];
      case 'energy':
        return ['bg-blue-400/50', 'bg-cyan-400/50', 'bg-indigo-400/50'][Math.floor(Math.random() * 3)];
      case 'blockchain':
        return ['bg-purple-400/50', 'bg-violet-400/50', 'bg-fuchsia-400/50'][Math.floor(Math.random() * 3)];
      default:
        return 'bg-emerald-400/40';
    }
  }

  const getParticleAnimation = (particle: Particle) => {
    switch (particleType) {
      case 'carbon':
        return {
          y: [particle.y, particle.y - 30, particle.y],
          x: [particle.x, particle.x + 10, particle.x - 10, particle.x],
          opacity: [0.4, 0.8, 0.4],
          scale: [1, 1.2, 1],
        };
      case 'leaf':
        return {
          y: [particle.y, particle.y + 20],
          x: [particle.x, particle.x + 15, particle.x - 15, particle.x],
          rotate: [0, 180, 360],
          opacity: [0.6, 1, 0.6],
        };
      case 'energy':
        return {
          y: [particle.y, particle.y - 50, particle.y + 20, particle.y],
          opacity: [0.5, 1, 0.5],
          scale: [0.5, 1.5, 0.5],
        };
      case 'blockchain':
        return {
          y: [particle.y, particle.y - 10, particle.y + 10, particle.y],
          x: [particle.x, particle.x + 5, particle.x - 5, particle.x],
          opacity: [0.5, 1, 0.5],
          rotate: [0, 90, 180, 270, 360],
        };
      default:
        return {
          y: [particle.y, particle.y - 20, particle.y],
          opacity: [0.4, 0.8, 0.4],
        };
    }
  };

  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={`absolute rounded-full ${particle.color}`}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
          }}
          animate={getParticleAnimation(particle)}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}
      
      {/* Ambient glow effect */}
      {particleType === 'energy' && (
        <motion.div
          className="absolute inset-0 bg-gradient-radial from-blue-500/5 via-cyan-500/3 to-transparent"
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}
    </div>
  );
}