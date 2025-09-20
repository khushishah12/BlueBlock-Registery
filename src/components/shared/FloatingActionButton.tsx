import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface FloatingActionButtonProps {
  icon: LucideIcon;
  onClick: () => void;
  className?: string;
  color?: string;
  size?: 'sm' | 'md' | 'lg';
  tooltip?: string;
}

export default function FloatingActionButton({ 
  icon: Icon, 
  onClick, 
  className = '', 
  color = 'from-emerald-500 to-blue-500',
  size = 'md',
  tooltip 
}: FloatingActionButtonProps) {
  const sizes = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16', 
    lg: 'w-20 h-20'
  };

  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  };

  return (
    <motion.button
      onClick={onClick}
      className={`${sizes[size]} relative group ${className}`}
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", duration: 0.6 }}
    >
      {/* Glow effect */}
      <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${color} opacity-20 group-hover:opacity-40 transition-opacity duration-300 blur-lg`} />
      
      {/* Button background */}
      <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${color} shadow-lg backdrop-blur-sm`} />
      
      {/* Pulse animation */}
      <motion.div
        className={`absolute inset-0 rounded-full bg-gradient-to-r ${color} opacity-30`}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0, 0.3],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Icon */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <Icon className={`${iconSizes[size]} text-white drop-shadow-lg`} />
      </div>
      
      {/* Tooltip */}
      {tooltip && (
        <motion.div
          className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black/80 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          initial={{ opacity: 0, y: 10 }}
          whileHover={{ opacity: 1, y: 0 }}
        >
          {tooltip}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/80" />
        </motion.div>
      )}
    </motion.button>
  );
}