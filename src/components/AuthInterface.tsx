import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { 
  TreePine, 
  Shield, 
  Globe2, 
  TrendingUp, 
  Mail, 
  Lock, 
  User,
  Sparkles,
  CheckCircle,
  ArrowRight,
  Zap,
  Leaf
} from 'lucide-react';
import { UserRole } from '../App';

interface AuthInterfaceProps {
  onLogin: (role: UserRole) => void;
  onClose: () => void;
}

interface RoleConfig {
  role: UserRole;
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bgGradient: string;
  avatar: React.ElementType;
  features: string[];
}

const roleConfigs: RoleConfig[] = [
  {
    role: 'community',
    name: 'Community User',
    description: 'Plant trees, earn credits, track impact',
    icon: TreePine,
    color: 'text-emerald-400',
    bgGradient: 'from-emerald-500/20 to-green-600/20',
    avatar: TreePine,
    features: ['Upload project data', 'Earn carbon credits', 'Track forest growth', 'DAO participation']
  },
  {
    role: 'ngo',
    name: 'NGO Verifier',
    description: 'Verify projects, issue certificates',
    icon: Shield,
    color: 'text-blue-400',
    bgGradient: 'from-blue-500/20 to-cyan-600/20',
    avatar: Shield,
    features: ['Verify submissions', 'Issue certificates', 'AI-assisted review', 'Fraud detection']
  },
  {
    role: 'admin',
    name: 'System Admin',
    description: 'Manage registry, monitor system',
    icon: Globe2,
    color: 'text-purple-400',
    bgGradient: 'from-purple-500/20 to-indigo-600/20',
    avatar: Globe2,
    features: ['System oversight', 'User management', 'Risk monitoring', 'National digital twin']
  },
  {
    role: 'trader',
    name: 'Carbon Trader',
    description: 'Buy, sell, retire carbon credits',
    icon: TrendingUp,
    color: 'text-yellow-400',
    bgGradient: 'from-yellow-500/20 to-orange-600/20',
    avatar: TrendingUp,
    features: ['Browse marketplace', 'Trade credits', 'Portfolio tracking', 'Impact reports']
  }
];

export default function AuthInterface({ onLogin, onClose }: AuthInterfaceProps) {
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showRoleDetails, setShowRoleDetails] = useState(false);

  // Floating particle effect
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2
  }));

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setShowRoleDetails(true);
  };

  const handleAuth = async () => {
    if (!selectedRole) return;
    
    setIsLoading(true);
    
    // Simulate authentication process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    setShowSuccess(true);
    
    // Show success animation then proceed
    setTimeout(() => {
      onLogin(selectedRole);
    }, 1500);
  };

  const handleGoogleLogin = async () => {
    if (!selectedRole) return;
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setShowSuccess(true);
    
    setTimeout(() => {
      onLogin(selectedRole);
    }, 1500);
  };

  if (showSuccess) {
    return (
      <motion.div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="bg-white/10 backdrop-blur-md rounded-2xl p-12 text-center border border-white/20"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", duration: 0.8 }}
          >
            <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto mb-6" />
          </motion.div>
          <motion.h3
            className="text-2xl text-white mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Welcome to the Registry!
          </motion.h3>
          <motion.p
            className="text-slate-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            Authentication successful. Redirecting to your dashboard...
          </motion.p>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-emerald-400/40 rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.4, 0.8, 0.4],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + Math.random(),
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </div>

      <motion.div
        className="relative max-w-4xl w-full"
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", duration: 0.6 }}
      >
        <Card className="bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-blue-500/5 to-purple-500/5" />
          
          <CardContent className="p-0 relative">
            <AnimatePresence mode="wait">
              {!selectedRole ? (
                // Role Selection Screen
                <motion.div
                  key="role-selection"
                  className="p-8"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="text-center mb-8">
                    <motion.h2
                      className="text-3xl text-white mb-4"
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      Choose Your Role
                    </motion.h2>
                    <motion.p
                      className="text-slate-300"
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      Select your role to access the Carbon Footprint Registry
                    </motion.p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {roleConfigs.map((config, index) => (
                      <motion.div
                        key={config.role}
                        className="cursor-pointer group"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                        whileHover={{ 
                          scale: 1.02, 
                          y: -5,
                          rotateY: 5,
                        }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleRoleSelect(config.role)}
                      >
                        <Card className="bg-white/5 border border-white/10 hover:border-white/30 transition-all duration-300 overflow-hidden">
                          <div className={`h-2 bg-gradient-to-r ${config.bgGradient}`} />
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex-1">
                                <div className="flex items-center mb-2">
                                  <config.icon className={`w-6 h-6 ${config.color} mr-3`} />
                                  <h3 className="text-lg text-white">{config.name}</h3>
                                </div>
                                <p className="text-slate-300 text-sm mb-4">{config.description}</p>
                              </div>
                              
                              {/* Animated Avatar */}
                              <motion.div
                                className={`w-12 h-12 rounded-full bg-gradient-to-br ${config.bgGradient} flex items-center justify-center`}
                                animate={{
                                  rotate: [0, 10, -10, 0],
                                  scale: [1, 1.05, 1],
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  repeatType: "reverse",
                                }}
                              >
                                <config.avatar className={`w-6 h-6 ${config.color}`} />
                              </motion.div>
                            </div>

                            <div className="space-y-2">
                              {config.features.slice(0, 2).map((feature, featureIndex) => (
                                <div key={featureIndex} className="flex items-center text-xs text-slate-400">
                                  <Sparkles className="w-3 h-3 mr-2 text-emerald-400" />
                                  {feature}
                                </div>
                              ))}
                            </div>

                            {/* Hover Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                // Authentication Form
                <motion.div
                  key="auth-form"
                  className="grid lg:grid-cols-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Role Info Panel */}
                  <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-8 flex flex-col justify-center">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <div className="flex items-center mb-6">
                        <motion.div
                          className={`w-16 h-16 rounded-full bg-gradient-to-br ${roleConfigs.find(r => r.role === selectedRole)?.bgGradient} flex items-center justify-center mr-4`}
                          animate={{
                            rotate: [0, 360],
                            scale: [1, 1.1, 1],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        >
                          {React.createElement(roleConfigs.find(r => r.role === selectedRole)?.avatar || TreePine, {
                            className: `w-8 h-8 ${roleConfigs.find(r => r.role === selectedRole)?.color}`
                          })}
                        </motion.div>
                        <div>
                          <h3 className="text-2xl text-white mb-1">
                            {roleConfigs.find(r => r.role === selectedRole)?.name}
                          </h3>
                          <p className="text-slate-300">
                            {roleConfigs.find(r => r.role === selectedRole)?.description}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-white mb-3">What you can do:</h4>
                        {roleConfigs.find(r => r.role === selectedRole)?.features.map((feature, index) => (
                          <motion.div
                            key={index}
                            className="flex items-center text-slate-300"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + index * 0.1 }}
                          >
                            <CheckCircle className="w-4 h-4 text-emerald-400 mr-3" />
                            {feature}
                          </motion.div>
                        ))}
                      </div>

                      {/* Gamification Preview */}
                      <motion.div
                        className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8 }}
                      >
                        <div className="flex items-center mb-2">
                          <Sparkles className="w-4 h-4 text-emerald-400 mr-2" />
                          <span className="text-emerald-400 text-sm">Welcome Bonus</span>
                        </div>
                        <p className="text-slate-300 text-xs">
                          Complete your first action to earn a "Forest Pioneer" badge and 50 bonus credits!
                        </p>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Login Form */}
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <motion.h2
                        className="text-2xl text-white"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        Welcome Back
                      </motion.h2>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedRole(null)}
                        className="text-slate-400 hover:text-white"
                      >
                        Change Role
                      </Button>
                    </div>

                    <Tabs value={authTab} onValueChange={(value) => setAuthTab(value as 'login' | 'signup')} className="mb-6">
                      <TabsList className="grid w-full grid-cols-2 bg-white/5 border border-white/10">
                        <TabsTrigger value="login" className="text-white data-[state=active]:bg-white/10">
                          Login
                        </TabsTrigger>
                        <TabsTrigger value="signup" className="text-white data-[state=active]:bg-white/10">
                          Sign Up
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="login" className="space-y-4">
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                        >
                          <div className="relative">
                            <Input
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors pl-10"
                              placeholder="Enter your email"
                            />
                            <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                            {email && (
                              <motion.div
                                className="absolute right-3 top-1/2 transform -translate-y-1/2"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                              >
                                <CheckCircle className="w-4 h-4 text-emerald-400" />
                              </motion.div>
                            )}
                          </div>
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                        >
                          <div className="relative">
                            <Input
                              type="password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors pl-10"
                              placeholder="Enter your password"
                            />
                            <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                          </div>
                        </motion.div>
                      </TabsContent>

                      <TabsContent value="signup" className="space-y-4">
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                        >
                          <div className="relative">
                            <Input
                              type="text"
                              className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors pl-10"
                              placeholder="Full name"
                            />
                            <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                          </div>
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 }}
                        >
                          <div className="relative">
                            <Input
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors pl-10"
                              placeholder="Email address"
                            />
                            <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                          </div>
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 }}
                        >
                          <div className="relative">
                            <Input
                              type="password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors pl-10"
                              placeholder="Create password"
                            />
                            <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                          </div>
                        </motion.div>
                      </TabsContent>
                    </Tabs>

                    {/* OAuth Button */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <Button
                        onClick={handleGoogleLogin}
                        disabled={isLoading}
                        className="w-full mb-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all duration-300"
                        size="lg"
                      >
                        {isLoading ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          >
                            <Zap className="w-4 h-4 mr-2" />
                          </motion.div>
                        ) : (
                          <Mail className="w-4 h-4 mr-2" />
                        )}
                        Continue with Google
                      </Button>
                    </motion.div>

                    {/* Primary Auth Button */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Button
                        onClick={handleAuth}
                        disabled={isLoading || !email || !password}
                        className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white disabled:opacity-50 transition-all duration-300"
                        size="lg"
                      >
                        {isLoading ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="flex items-center"
                          >
                            <Leaf className="w-4 h-4 mr-2" />
                            Authenticating...
                          </motion.div>
                        ) : (
                          <>
                            {authTab === 'login' ? 'Sign In' : 'Create Account'}
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </>
                        )}
                      </Button>
                    </motion.div>

                    {/* Blockchain Confirmation Visual */}
                    {isLoading && (
                      <motion.div
                        className="mt-6 text-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <div className="flex items-center justify-center mb-2">
                          {Array.from({ length: 3 }).map((_, i) => (
                            <motion.div
                              key={i}
                              className="w-3 h-3 bg-emerald-400 rounded-sm mr-2"
                              animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.5, 1, 0.5],
                              }}
                              transition={{
                                duration: 0.8,
                                repeat: Infinity,
                                delay: i * 0.2,
                              }}
                            />
                          ))}
                        </div>
                        <p className="text-slate-400 text-sm">Securing your session on blockchain...</p>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}