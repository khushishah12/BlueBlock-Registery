import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Waves, 
  Shield, 
  Crown, 
  Building2, 
  Mail, 
  Lock, 
  User,
  Phone,
  MapPin,
  Sparkles,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Zap,
  Leaf,
  Users,
  FileText,
  Globe2,
  TreePine
} from 'lucide-react';
import { UserRole } from '../App';

interface BlueBlockAuthInterfaceProps {
  onLogin: (role: UserRole) => void;
  onClose: () => void;
  initialMode?: 'login' | 'signup';
}

interface RoleConfig {
  role: UserRole;
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bgGradient: string;
  features: string[];
  requirements: string[];
}

const roleConfigs: RoleConfig[] = [
  {
    role: 'community',
    name: 'Community & NGO',
    description: 'Communities, NGOs, coastal panchayats, and verification organizations working together in mangrove restoration',
    icon: Waves,
    color: 'text-emerald-400',
    bgGradient: 'from-emerald-500/20 to-teal-600/20',
    features: [
      'Upload and verify restoration data',
      'AI-powered verification tools',
      'Earn verified carbon credits',
      'Issue certificates and track progress'
    ],
    requirements: [
      'Community or NGO registration',
      'Coastal project location verification',
      'Environmental expertise (for verifiers)'
    ]
  },
  {
    role: 'admin',
    name: 'NCCR Admin',
    description: 'National Carbon Credit Registry administrators and government authorities',
    icon: Crown,
    color: 'text-purple-400',
    bgGradient: 'from-purple-500/20 to-indigo-600/20',
    features: [
      'National system oversight',
      'AI analysis monitoring',
      'Blockchain transaction tracking',
      'Project approval and rejection'
    ],
    requirements: [
      'Government authorization',
      'Administrative clearance',
      'National registry access'
    ]
  },
  {
    role: 'trader',
    name: 'Corporate Buyer',
    description: 'Industries and companies purchasing verified carbon credits for ESG compliance',
    icon: Building2,
    color: 'text-indigo-400',
    bgGradient: 'from-indigo-500/20 to-purple-600/20',
    features: [
      'Browse verified carbon marketplace',
      'Purchase blockchain-backed credits',
      'ESG impact reports and analytics',
      'Portfolio tracking and credit retirement'
    ],
    requirements: [
      'Corporate registration',
      'ESG compliance framework',
      'KYC verification'
    ]
  }
];

interface UserDetails {
  // Common fields
  email: string;
  password: string;
  fullName: string;
  phone: string;
  
  // Community specific
  organizationName?: string;
  organizationType?: string;
  location?: string;
  coordinates?: string;
  registrationNumber?: string;
  bankDetails?: string;
  
  // NGO specific
  certificationBody?: string;
  experienceYears?: string;
  previousProjects?: string;
  
  // Admin specific
  governmentId?: string;
  department?: string;
  clearanceLevel?: string;
  
  // Corporate specific
  companyName?: string;
  industry?: string;
  companySize?: string;
  esgTargets?: string;
  annualEmissions?: string;
}

export default function BlueBlockAuthInterface({ onLogin, onClose, initialMode = 'signup' }: BlueBlockAuthInterfaceProps) {
  const [currentStep, setCurrentStep] = useState<'role' | 'auth' | 'details'>('role');
  const [authTab, setAuthTab] = useState<'login' | 'signup'>(initialMode);
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [userDetails, setUserDetails] = useState<UserDetails>({
    email: '',
    password: '',
    fullName: '',
    phone: ''
  });

  // Floating particle effect
  const particles = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 3
  }));

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setCurrentStep('auth');
  };

  const handleAuthSubmit = () => {
    if (authTab === 'login') {
      // For login, skip details collection
      handleFinalSubmit();
    } else {
      // For signup, move to details collection
      setCurrentStep('details');
    }
  };

  const handleFinalSubmit = async () => {
    setIsLoading(true);
    
    // Simulate authentication/registration process
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsLoading(false);
    setShowSuccess(true);
    
    // Show success animation then proceed
    setTimeout(() => {
      onLogin(selectedRole);
    }, 2000);
  };

  const updateUserDetails = (field: keyof UserDetails, value: string) => {
    setUserDetails(prev => ({ ...prev, [field]: value }));
  };

  const getCurrentRoleConfig = () => roleConfigs.find(r => r.role === selectedRole);

  const isFormValid = () => {
    const { email, password, fullName, phone } = userDetails;
    const hasBasicInfo = email && password && fullName && phone;
    
    if (!hasBasicInfo) return false;
    
    // Role-specific validation
    switch (selectedRole) {
      case 'community':
        return userDetails.organizationName && userDetails.location && userDetails.organizationType;
      case 'admin':
        return userDetails.governmentId && userDetails.department;
      case 'trader':
        return userDetails.companyName && userDetails.industry && userDetails.companySize;
      default:
        return false;
    }
  };

  if (showSuccess) {
    const roleConfig = getCurrentRoleConfig();
    return (
      <motion.div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="bg-white/10 backdrop-blur-md rounded-2xl p-12 text-center border border-white/20 max-w-md"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 0.6 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", duration: 0.8 }}
          >
            <div className={`w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r ${roleConfig?.bgGradient} flex items-center justify-center`}>
              {roleConfig && React.createElement(roleConfig.icon, {
                className: `w-10 h-10 ${roleConfig.color}`
              })}
            </div>
          </motion.div>
          <motion.h3
            className="text-2xl text-white mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Welcome to BlueBlock Registry!
          </motion.h3>
          <motion.p
            className="text-slate-300 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            Your {roleConfig?.name} account has been created successfully.
          </motion.p>
          <motion.div
            className="text-emerald-400 text-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            Redirecting to your dashboard...
          </motion.div>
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
            className="absolute w-1 h-1 bg-gradient-to-r from-emerald-400/40 to-cyan-400/40 rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.4, 0.8, 0.4],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + Math.random(),
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </div>

      <motion.div
        className="relative max-w-5xl w-full max-h-[90vh]"
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", duration: 0.6 }}
      >
        <Card className="bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-blue-500/5 to-purple-500/5" />
          
          <CardContent className="p-0 relative max-h-[90vh] overflow-y-auto">
            <AnimatePresence mode="wait">
              {currentStep === 'role' && (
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
                      className="text-4xl text-white mb-4 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      {initialMode === 'login' ? 'Access BlueBlock Registry' : 'Join BlueBlock Registry'}
                    </motion.h2>
                    <motion.p
                      className="text-slate-300 text-lg"
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      {initialMode === 'login' 
                        ? 'Select your role to access your BlueBlock Registry dashboard' 
                        : 'Select your role to join India\'s premier mangrove restoration and carbon credit platform'
                      }
                    </motion.p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {roleConfigs.map((config, index) => (
                      <motion.div
                        key={config.role}
                        className="cursor-pointer group"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                        whileHover={{ 
                          scale: 1.02, 
                          y: -8,
                          rotateY: 2,
                        }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleRoleSelect(config.role)}
                      >
                        <Card className="bg-white/5 border border-white/10 hover:border-white/30 transition-all duration-300 overflow-hidden h-full">
                          <div className={`h-3 bg-gradient-to-r ${config.bgGradient}`} />
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex-1">
                                <div className="flex items-center mb-3">
                                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${config.bgGradient} flex items-center justify-center mr-3`}>
                                    <config.icon className={`w-6 h-6 ${config.color}`} />
                                  </div>
                                  <div>
                                    <h3 className="text-xl text-white">{config.name}</h3>
                                    <Badge className={`bg-${config.color.split('-')[1]}-500/20 text-${config.color.split('-')[1]}-400 border-0 text-xs mt-1`}>
                                      {config.role.toUpperCase()}
                                    </Badge>
                                  </div>
                                </div>
                                <p className="text-slate-300 text-sm mb-4 leading-relaxed">{config.description}</p>
                              </div>
                            </div>

                            <div className="space-y-3 mb-4">
                              <h5 className="text-white text-sm">Key Features:</h5>
                              {config.features.slice(0, 3).map((feature, featureIndex) => (
                                <div key={featureIndex} className="flex items-center text-xs text-slate-400">
                                  <CheckCircle className="w-3 h-3 mr-2 text-emerald-400" />
                                  {feature}
                                </div>
                              ))}
                            </div>

                            <div className="pt-3 border-t border-white/10">
                              <Button 
                                className={`w-full bg-gradient-to-r ${config.bgGradient} hover:opacity-90 text-white border-0`}
                                size="sm"
                              >
                                {initialMode === 'login' ? 'Login as' : 'Register as'} {config.name}
                                <ArrowRight className="w-4 h-4 ml-2" />
                              </Button>
                            </div>

                            {/* Hover Glow Effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {currentStep === 'auth' && (
                // Basic Authentication
                <motion.div
                  key="auth-step"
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
                          className={`w-16 h-16 rounded-full bg-gradient-to-br ${getCurrentRoleConfig()?.bgGradient} flex items-center justify-center mr-4`}
                          animate={{
                            rotate: [0, 360],
                            scale: [1, 1.1, 1],
                          }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        >
                          {getCurrentRoleConfig() && React.createElement(getCurrentRoleConfig().icon, {
                            className: `w-8 h-8 ${getCurrentRoleConfig()?.color}`
                          })}
                        </motion.div>
                        <div>
                          <h3 className="text-2xl text-white mb-1">
                            {getCurrentRoleConfig()?.name}
                          </h3>
                          <p className="text-slate-300 text-sm">
                            BlueBlock Registry Access
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3 mb-6">
                        <h4 className="text-white">Platform Access:</h4>
                        {getCurrentRoleConfig()?.features.map((feature, index) => (
                          <motion.div
                            key={index}
                            className="flex items-center text-slate-300 text-sm"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + index * 0.1 }}
                          >
                            <Sparkles className="w-4 h-4 text-emerald-400 mr-3" />
                            {feature}
                          </motion.div>
                        ))}
                      </div>

                      <motion.div
                        className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-lg"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8 }}
                      >
                        <div className="flex items-center mb-2">
                          <TreePine className="w-4 h-4 text-emerald-400 mr-2" />
                          <span className="text-emerald-400 text-sm">Net Zero 2070 Contributor</span>
                        </div>
                        <p className="text-slate-300 text-xs">
                          Join India's mission to achieve carbon neutrality through transparent mangrove restoration.
                        </p>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Authentication Form */}
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <motion.h2
                        className="text-2xl text-white"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        {authTab === 'login' ? 'Welcome Back' : 'Create Your Account'}
                      </motion.h2>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setCurrentStep('role')}
                        className="text-slate-400 hover:text-white"
                      >
                        <ArrowLeft className="w-4 h-4 mr-1" />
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
                        <div className="relative">
                          <Input
                            type="email"
                            value={userDetails.email}
                            onChange={(e) => updateUserDetails('email', e.target.value)}
                            className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors pl-10"
                            placeholder="Enter your email"
                          />
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        </div>

                        <div className="relative">
                          <Input
                            type="password"
                            value={userDetails.password}
                            onChange={(e) => updateUserDetails('password', e.target.value)}
                            className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors pl-10"
                            placeholder="Enter your password"
                          />
                          <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        </div>
                      </TabsContent>

                      <TabsContent value="signup" className="space-y-4">
                        <div className="relative">
                          <Input
                            type="text"
                            value={userDetails.fullName}
                            onChange={(e) => updateUserDetails('fullName', e.target.value)}
                            className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors pl-10"
                            placeholder="Full name"
                          />
                          <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        </div>

                        <div className="relative">
                          <Input
                            type="email"
                            value={userDetails.email}
                            onChange={(e) => updateUserDetails('email', e.target.value)}
                            className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors pl-10"
                            placeholder="Email address"
                          />
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        </div>

                        <div className="relative">
                          <Input
                            type="password"
                            value={userDetails.password}
                            onChange={(e) => updateUserDetails('password', e.target.value)}
                            className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors pl-10"
                            placeholder="Create password"
                          />
                          <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        </div>
                      </TabsContent>
                    </Tabs>

                    <Button
                      onClick={handleAuthSubmit}
                      disabled={!userDetails.email || !userDetails.password || (authTab === 'signup' && !userDetails.fullName)}
                      className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white disabled:opacity-50 transition-all duration-300"
                      size="lg"
                    >
                      {authTab === 'login' ? 'Sign In' : 'Continue Setup'}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </motion.div>
              )}

              {currentStep === 'details' && (
                // Role-specific Details Collection
                <motion.div
                  key="details-step"
                  className="p-8"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h2 className="text-3xl text-white mb-2">Complete Your Profile</h2>
                      <p className="text-slate-300">Please provide the required information for {getCurrentRoleConfig()?.name} access</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setCurrentStep('auth')}
                      className="text-slate-400 hover:text-white"
                    >
                      <ArrowLeft className="w-4 h-4 mr-1" />
                      Back
                    </Button>
                  </div>

                  <div className="grid lg:grid-cols-2 gap-8">
                    {/* Basic Information */}
                    <div>
                      <h3 className="text-white text-lg mb-4">Basic Information</h3>
                      <div className="space-y-4">
                        <div className="relative">
                          <Input
                            type="tel"
                            value={userDetails.phone}
                            onChange={(e) => updateUserDetails('phone', e.target.value)}
                            className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors pl-10"
                            placeholder="Phone number"
                          />
                          <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        </div>

                        {/* Role-specific fields */}
                        {selectedRole === 'community' && (
                          <>
                            <Input
                              value={userDetails.organizationName || ''}
                              onChange={(e) => updateUserDetails('organizationName', e.target.value)}
                              className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors"
                              placeholder="Organization Name"
                            />
                            
                            <Select onValueChange={(value) => updateUserDetails('organizationType', value)}>
                              <SelectTrigger className="bg-white/5 border-white/20 text-white">
                                <SelectValue placeholder="Organization Type" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="community-ngo">Community NGO</SelectItem>
                                <SelectItem value="verification-ngo">Verification NGO</SelectItem>
                                <SelectItem value="cooperative">Cooperative</SelectItem>
                                <SelectItem value="panchayat">Panchayat</SelectItem>
                                <SelectItem value="shg">Self Help Group</SelectItem>
                                <SelectItem value="community-group">Community Group</SelectItem>
                              </SelectContent>
                            </Select>

                            <div className="relative">
                              <Input
                                value={userDetails.location || ''}
                                onChange={(e) => updateUserDetails('location', e.target.value)}
                                className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors pl-10"
                                placeholder="Coastal location (e.g., West Bengal, Kolkata District)"
                              />
                              <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                            </div>

                            <Input
                              value={userDetails.coordinates || ''}
                              onChange={(e) => updateUserDetails('coordinates', e.target.value)}
                              className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors"
                              placeholder="GPS Coordinates (optional)"
                            />

                            <Input
                              value={userDetails.registrationNumber || ''}
                              onChange={(e) => updateUserDetails('registrationNumber', e.target.value)}
                              className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors"
                              placeholder="Registration Number"
                            />

                            {/* Additional fields for verification NGOs */}
                            <Select onValueChange={(value) => updateUserDetails('certificationBody', value)}>
                              <SelectTrigger className="bg-white/5 border-white/20 text-white">
                                <SelectValue placeholder="Certification Body (for verifiers)" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="none">Not a verifier</SelectItem>
                                <SelectItem value="verra">Verra VCS</SelectItem>
                                <SelectItem value="gold-standard">Gold Standard</SelectItem>
                                <SelectItem value="car">Climate Action Reserve</SelectItem>
                                <SelectItem value="unfccc">UNFCCC CDM</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>

                            <Select onValueChange={(value) => updateUserDetails('experienceYears', value)}>
                              <SelectTrigger className="bg-white/5 border-white/20 text-white">
                                <SelectValue placeholder="Years of Experience (optional)" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="new">New to restoration</SelectItem>
                                <SelectItem value="1-3">1-3 years</SelectItem>
                                <SelectItem value="3-5">3-5 years</SelectItem>
                                <SelectItem value="5-10">5-10 years</SelectItem>
                                <SelectItem value="10+">10+ years</SelectItem>
                              </SelectContent>
                            </Select>
                          </>
                        )}

                        {selectedRole === 'admin' && (
                          <>
                            <Input
                              value={userDetails.governmentId || ''}
                              onChange={(e) => updateUserDetails('governmentId', e.target.value)}
                              className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors"
                              placeholder="Government Employee ID"
                            />
                            
                            <Input
                              value={userDetails.department || ''}
                              onChange={(e) => updateUserDetails('department', e.target.value)}
                              className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors"
                              placeholder="Department/Ministry"
                            />

                            <Select onValueChange={(value) => updateUserDetails('clearanceLevel', value)}>
                              <SelectTrigger className="bg-white/5 border-white/20 text-white">
                                <SelectValue placeholder="Clearance Level" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="state">State Level</SelectItem>
                                <SelectItem value="national">National Level</SelectItem>
                                <SelectItem value="ministry">Ministry Level</SelectItem>
                              </SelectContent>
                            </Select>
                          </>
                        )}

                        {selectedRole === 'trader' && (
                          <>
                            <Input
                              value={userDetails.companyName || ''}
                              onChange={(e) => updateUserDetails('companyName', e.target.value)}
                              className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors"
                              placeholder="Company Name"
                            />
                            
                            <Select onValueChange={(value) => updateUserDetails('industry', value)}>
                              <SelectTrigger className="bg-white/5 border-white/20 text-white">
                                <SelectValue placeholder="Industry Sector" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="manufacturing">Manufacturing</SelectItem>
                                <SelectItem value="technology">Technology</SelectItem>
                                <SelectItem value="energy">Energy</SelectItem>
                                <SelectItem value="finance">Finance</SelectItem>
                                <SelectItem value="retail">Retail</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>

                            <Select onValueChange={(value) => updateUserDetails('companySize', value)}>
                              <SelectTrigger className="bg-white/5 border-white/20 text-white">
                                <SelectValue placeholder="Company Size" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="startup">Startup (1-50 employees)</SelectItem>
                                <SelectItem value="sme">SME (51-500 employees)</SelectItem>
                                <SelectItem value="large">Large (500+ employees)</SelectItem>
                                <SelectItem value="enterprise">Enterprise (5000+ employees)</SelectItem>
                              </SelectContent>
                            </Select>

                            <Input
                              value={userDetails.annualEmissions || ''}
                              onChange={(e) => updateUserDetails('annualEmissions', e.target.value)}
                              className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors"
                              placeholder="Annual CO₂ Emissions (tons)"
                            />
                          </>
                        )}
                      </div>
                    </div>

                    {/* Requirements & Information */}
                    <div>
                      <h3 className="text-white text-lg mb-4">Requirements & Information</h3>
                      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-6">
                        <h4 className="text-blue-400 mb-3 flex items-center">
                          <FileText className="w-4 h-4 mr-2" />
                          Required for {getCurrentRoleConfig()?.name}
                        </h4>
                        <ul className="space-y-2">
                          {getCurrentRoleConfig()?.requirements.map((req, index) => (
                            <li key={index} className="text-slate-300 text-sm flex items-center">
                              <CheckCircle className="w-3 h-3 text-emerald-400 mr-2" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {selectedRole === 'community' && (
                        <div>
                          <label className="text-white mb-2 block">Bank Details & Additional Info</label>
                          <Textarea
                            value={userDetails.bankDetails || ''}
                            onChange={(e) => updateUserDetails('bankDetails', e.target.value)}
                            className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors min-h-[100px]"
                            placeholder="Bank account details for credit payments, verification experience, project history..."
                          />
                        </div>
                      )}

                      {selectedRole === 'trader' && (
                        <div>
                          <label className="text-white mb-2 block">ESG & Net Zero Targets</label>
                          <Textarea
                            value={userDetails.esgTargets || ''}
                            onChange={(e) => updateUserDetails('esgTargets', e.target.value)}
                            className="bg-white/5 border-white/20 text-white placeholder:text-slate-400 focus:border-emerald-400 transition-colors min-h-[100px]"
                            placeholder="Describe your company's ESG commitments and net zero targets..."
                          />
                        </div>
                      )}

                      <div className="mt-6">
                        <Button
                          onClick={handleFinalSubmit}
                          disabled={!isFormValid() || isLoading}
                          className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white disabled:opacity-50 transition-all duration-300"
                          size="lg"
                        >
                          {isLoading ? (
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="flex items-center"
                            >
                              <TreePine className="w-4 h-4 mr-2" />
                              Creating Account...
                            </motion.div>
                          ) : (
                            <>
                              Join BlueBlock Registry
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </>
                          )}
                        </Button>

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
                            <p className="text-slate-400 text-sm">Verifying credentials and setting up blockchain wallet...</p>
                          </motion.div>
                        )}
                      </div>
                    </div>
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