import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, AlertTriangle, Info, X, Zap } from 'lucide-react';

interface Notification {
  id: string;
  type: 'success' | 'warning' | 'info' | 'blockchain';
  title: string;
  message: string;
  duration?: number;
  persistent?: boolean;
}

interface NotificationSystemProps {
  notifications: Notification[];
  onDismiss: (id: string) => void;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
}

export default function NotificationSystem({ 
  notifications, 
  onDismiss, 
  position = 'top-right' 
}: NotificationSystemProps) {
  useEffect(() => {
    notifications.forEach((notification) => {
      if (!notification.persistent && notification.duration !== 0) {
        const timeout = setTimeout(() => {
          onDismiss(notification.id);
        }, notification.duration || 5000);

        return () => clearTimeout(timeout);
      }
    });
  }, [notifications, onDismiss]);

  const positionClasses = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success': return CheckCircle;
      case 'warning': return AlertTriangle;
      case 'info': return Info;
      case 'blockchain': return Zap;
      default: return Info;
    }
  };

  const getNotificationStyles = (type: string) => {
    switch (type) {
      case 'success':
        return {
          bg: 'bg-emerald-500/20',
          border: 'border-emerald-500/50',
          icon: 'text-emerald-400',
          glow: 'shadow-emerald-500/25'
        };
      case 'warning':
        return {
          bg: 'bg-yellow-500/20',
          border: 'border-yellow-500/50',
          icon: 'text-yellow-400',
          glow: 'shadow-yellow-500/25'
        };
      case 'info':
        return {
          bg: 'bg-blue-500/20',
          border: 'border-blue-500/50',
          icon: 'text-blue-400',
          glow: 'shadow-blue-500/25'
        };
      case 'blockchain':
        return {
          bg: 'bg-purple-500/20',
          border: 'border-purple-500/50',
          icon: 'text-purple-400',
          glow: 'shadow-purple-500/25'
        };
      default:
        return {
          bg: 'bg-gray-500/20',
          border: 'border-gray-500/50',
          icon: 'text-gray-400',
          glow: 'shadow-gray-500/25'
        };
    }
  };

  return (
    <div className={`fixed z-50 ${positionClasses[position]} space-y-3 max-w-sm pointer-events-none`}>
      <AnimatePresence>
        {notifications.map((notification, index) => {
          const Icon = getNotificationIcon(notification.type);
          const styles = getNotificationStyles(notification.type);
          
          return (
            <motion.div
              key={notification.id}
              className={`
                ${styles.bg} ${styles.border} ${styles.glow}
                backdrop-blur-md border rounded-xl p-4 shadow-2xl pointer-events-auto
                relative overflow-hidden
              `}
              initial={{ opacity: 0, x: position.includes('right') ? 300 : -300, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: position.includes('right') ? 300 : -300, scale: 0.8 }}
              transition={{ type: "spring", duration: 0.6, delay: index * 0.1 }}
              layout
            >
              {/* Holographic scan line */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Content */}
              <div className="relative z-10 flex items-start">
                <div className="flex-shrink-0 mr-3">
                  <motion.div
                    animate={notification.type === 'blockchain' ? {
                      rotate: [0, 360],
                      scale: [1, 1.2, 1],
                    } : {
                      scale: [1, 1.1, 1],
                    }}
                    transition={{ 
                      duration: notification.type === 'blockchain' ? 2 : 1.5,
                      repeat: Infinity 
                    }}
                  >
                    <Icon className={`w-5 h-5 ${styles.icon}`} />
                  </motion.div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <h4 className="text-white text-sm font-medium mb-1">
                    {notification.title}
                  </h4>
                  <p className="text-slate-300 text-xs">
                    {notification.message}
                  </p>
                  
                  {/* Blockchain hash for blockchain notifications */}
                  {notification.type === 'blockchain' && (
                    <div className="mt-2 text-xs font-mono text-slate-400 truncate">
                      Hash: 0x{Math.random().toString(16).substring(2, 10)}...
                    </div>
                  )}
                </div>
                
                <button
                  onClick={() => onDismiss(notification.id)}
                  className="flex-shrink-0 ml-2 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              {/* Progress bar for timed notifications */}
              {!notification.persistent && notification.duration !== 0 && (
                <motion.div
                  className={`absolute bottom-0 left-0 h-1 ${styles.icon.replace('text-', 'bg-')}`}
                  initial={{ width: '100%' }}
                  animate={{ width: '0%' }}
                  transition={{ duration: (notification.duration || 5000) / 1000, ease: "linear" }}
                />
              )}
              
              {/* Particle effects for special notifications */}
              {(notification.type === 'success' || notification.type === 'blockchain') && (
                <div className="absolute inset-0 pointer-events-none">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className={`absolute w-1 h-1 rounded-full ${styles.icon.replace('text-', 'bg-')}`}
                      style={{
                        left: `${20 + i * 15}%`,
                        top: `${30 + (i % 2) * 20}%`,
                      }}
                      animate={{
                        y: [0, -10, 0],
                        opacity: [0.8, 0.3, 0.8],
                        scale: [1, 1.5, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}