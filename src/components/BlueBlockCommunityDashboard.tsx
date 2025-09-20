import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import HolographicPanel from './shared/HolographicPanel';
import AnimatedCounter from './shared/AnimatedCounter';
import ParticleSystem from './shared/ParticleSystem';
import FloatingActionButton from './shared/FloatingActionButton';
import NotificationSystem from './shared/NotificationSystem';
import { 
  Upload, 
  Camera, 
  MapPin, 
  Clock, 
  Coins, 
  Award, 
  LogOut,
  Waves,
  TreePine,
  Smartphone,
  Zap,
  CheckCircle,
  AlertCircle,
  Eye,
  Wallet,
  TrendingUp,
  Users,
  Leaf
} from 'lucide-react';

interface BlueBlockCommunityDashboardProps {
  onLogout: () => void;
}

interface ProjectUpload {
  id: number;
  name: string;
  location: string;
  coordinates: string;
  timestamp: string;
  images: string[];
  saplings: number;
  status: 'uploaded' | 'ai_verification' | 'ngo_review' | 'approved' | 'minted';
  aiConfidence?: number;
  creditsPredicted?: number;
  creditsEarned?: number;
}

export default function BlueBlockCommunityDashboard({ onLogout }: BlueBlockCommunityDashboardProps) {
  const [uploadStep, setUploadStep] = useState(1);
  const [uploadData, setUploadData] = useState({
    projectName: '',
    location: '',
    coordinates: '',
    timestamp: '',
    images: [] as File[],
    notes: ''
  });
  
  const [userProjects, setUserProjects] = useState<ProjectUpload[]>([
    {
      id: 1,
      name: "Sundarbans Mangrove Restoration - Phase 1",
      location: "West Bengal Coastal Area",
      coordinates: "21.9497° N, 88.2431° E",
      timestamp: "2024-01-15T10:30:00Z",
      images: ["drone1.jpg", "drone2.jpg", "drone3.jpg"],
      saplings: 1247,
      status: "approved",
      aiConfidence: 94,
      creditsPredicted: 187,
      creditsEarned: 156
    },
    {
      id: 2,
      name: "Kerala Backwater Protection",
      location: "Kollam District",
      coordinates: "8.8932° N, 76.6141° E", 
      timestamp: "2024-01-12T14:20:00Z",
      images: ["drone4.jpg", "drone5.jpg"],
      saplings: 856,
      status: "ngo_review",
      aiConfidence: 87,
      creditsPredicted: 134
    },
    {
      id: 3,
      name: "Gujarat Coast Restoration",
      location: "Kutch District",
      coordinates: "23.2156° N, 68.7371° E",
      timestamp: "2024-01-10T09:15:00Z", 
      images: ["drone6.jpg"],
      saplings: 567,
      status: "ai_verification",
      aiConfidence: 89,
      creditsPredicted: 89
    }
  ]);

  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'success' as const,
      title: 'Credits Minted!',
      message: 'Your Sundarbans project earned 156 carbon credits on blockchain.',
      duration: 0,
      persistent: true
    }
  ]);

  const [walletStats, setWalletStats] = useState({
    totalCredits: 156,
    totalEarnings: 23400, // in INR
    activeProjects: 3,
    co2Sequestered: 234.5
  });

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const addNotification = (notification: any) => {
    setNotifications(prev => [...prev, { ...notification, id: Date.now().toString() }]);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'uploaded': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'ai_verification': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'ngo_review': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'approved': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'minted': return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'uploaded': return 'Data Submitted';
      case 'ai_verification': return 'Under AI Verification';
      case 'ngo_review': return 'Pending NGO Approval';
      case 'approved': return 'Approved';
      case 'minted': return 'Credits Minted';
      default: return status;
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setUploadData(prev => ({ ...prev, images: files }));
  };

  const handleSubmitProject = () => {
    // Simulate project submission
    const newProject: ProjectUpload = {
      id: Date.now(),
      name: uploadData.projectName,
      location: uploadData.location,
      coordinates: uploadData.coordinates,
      timestamp: uploadData.timestamp || new Date().toISOString(),
      images: uploadData.images.map(f => f.name),
      saplings: Math.floor(Math.random() * 1000) + 500,
      status: 'uploaded',
      aiConfidence: 92 + Math.floor(Math.random() * 8),
      creditsPredicted: Math.floor(Math.random() * 200) + 50
    };

    setUserProjects(prev => [newProject, ...prev]);
    
    addNotification({
      type: 'success',
      title: 'Project Submitted!',
      message: 'Your mangrove restoration data has been uploaded successfully.',
      duration: 4000
    });

    // Reset form
    setUploadData({
      projectName: '',
      location: '',
      coordinates: '',
      timestamp: '',
      images: [],
      notes: ''
    });
    setUploadStep(1);

    // Simulate AI verification after 3 seconds
    setTimeout(() => {
      setUserProjects(prev => prev.map(p => 
        p.id === newProject.id ? { ...p, status: 'ai_verification' } : p
      ));
      addNotification({
        type: 'info',
        title: 'AI Analysis Started',
        message: 'AI is analyzing your drone images and calculating carbon potential.',
        duration: 3000
      });
    }, 3000);
  };

  const uploadSteps = [
    { 
      number: 1, 
      title: "Project Details", 
      description: "Enter basic information about your mangrove restoration site",
      icon: TreePine
    },
    { 
      number: 2, 
      title: "Upload Images", 
      description: "Upload clear drone photos showing planted mangrove saplings",
      icon: Camera
    },
    { 
      number: 3, 
      title: "Location & Time", 
      description: "Provide GPS coordinates and timestamp for verification",
      icon: MapPin
    },
    { 
      number: 4, 
      title: "Review & Submit", 
      description: "Review all data before submitting for AI verification",
      icon: CheckCircle
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-emerald-900 relative overflow-hidden">
      {/* Particle Systems */}
      <ParticleSystem particleType="carbon" count={20} intensity="medium" />
      <ParticleSystem particleType="leaf" count={15} intensity="low" className="opacity-60" />
      
      {/* Animated Background Waves */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-emerald-500/5"
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Header */}
      <motion.div
        className="relative z-10 flex justify-between items-center p-6 mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div>
          <motion.h1 
            className="text-4xl text-white mb-2 bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ['0%', '100%', '0%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            Community Portal
          </motion.h1>
          <p className="text-slate-300">BlueBlock Registry - Mangrove Restoration Dashboard</p>
          
          <div className="flex items-center mt-2">
            <motion.div
              className="w-2 h-2 bg-cyan-400 rounded-full mr-2"
              animate={{
                opacity: [1, 0.3, 1],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
            <span className="text-cyan-400 text-sm">Blockchain Connected</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Wallet Mini Panel */}
          <motion.div
            className="bg-white/5 backdrop-blur-md rounded-lg p-4 border border-cyan-500/30"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center gap-4 text-sm">
              <div>
                <p className="text-slate-300">Credits</p>
                <AnimatedCounter value={walletStats.totalCredits} color="text-cyan-400" />
              </div>
              <div>
                <p className="text-slate-300">Earnings</p>
                <AnimatedCounter value={walletStats.totalEarnings} color="text-emerald-400" prefix="₹" />
              </div>
            </div>
          </motion.div>
          
          <Button
            onClick={onLogout}
            variant="outline"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 px-6">
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="bg-white/10 backdrop-blur-md border border-white/20 p-1">
            <TabsTrigger 
              value="overview" 
              className="text-white data-[state=active]:bg-white/20 data-[state=active]:shadow-lg transition-all duration-300"
            >
              <Waves className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger 
              value="upload" 
              className="text-white data-[state=active]:bg-white/20 data-[state=active]:shadow-lg transition-all duration-300"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Project
            </TabsTrigger>
            <TabsTrigger 
              value="projects" 
              className="text-white data-[state=active]:bg-white/20 data-[state=active]:shadow-lg transition-all duration-300"
            >
              <Eye className="w-4 h-4 mr-2" />
              My Projects
            </TabsTrigger>
            <TabsTrigger 
              value="wallet" 
              className="text-white data-[state=active]:bg-white/20 data-[state=active]:shadow-lg transition-all duration-300"
            >
              <Wallet className="w-4 h-4 mr-2" />
              Wallet & Earnings
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            {/* Stats Grid */}
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  title: "Active Projects",
                  value: walletStats.activeProjects,
                  icon: TreePine,
                  color: "cyan",
                  suffix: "",
                  change: "+1 this month"
                },
                {
                  title: "Carbon Credits",
                  value: walletStats.totalCredits,
                  icon: Coins,
                  color: "emerald",
                  suffix: "",
                  change: "+23 this week"
                },
                {
                  title: "Total Earnings",
                  value: walletStats.totalEarnings,
                  icon: TrendingUp,
                  color: "blue",
                  prefix: "₹",
                  change: "+₹4,200 this month"
                },
                {
                  title: "CO₂ Sequestered",
                  value: walletStats.co2Sequestered,
                  icon: Leaf,
                  color: "purple",
                  suffix: " tons",
                  change: "+34.5 tons"
                }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                >
                  <HolographicPanel glowColor={stat.color} className="h-full">
                    <div className="text-center">
                      <motion.div
                        className="flex justify-center mb-4"
                        animate={{
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.05, 1],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: index * 0.5,
                        }}
                      >
                        <stat.icon className={`w-8 h-8 text-${stat.color}-400`} />
                      </motion.div>
                      
                      <div className="text-3xl mb-2">
                        <AnimatedCounter 
                          value={stat.value} 
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                          color={`text-${stat.color}-400`}
                          particleEffect={true}
                        />
                      </div>
                      
                      <p className="text-slate-300 text-sm mb-2">{stat.title}</p>
                      
                      <Badge className={`bg-${stat.color}-500/20 text-${stat.color}-400 border-0 text-xs`}>
                        {stat.change}
                      </Badge>
                    </div>
                  </HolographicPanel>
                </motion.div>
              ))}
            </div>

            {/* Recent Activity & Impact */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Recent Activity */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <HolographicPanel title="Recent Activity" glowColor="cyan">
                  <div className="space-y-4">
                    {[
                      { time: "2 hours ago", action: "AI verification completed", project: "Kerala Backwater Protection", status: "success" },
                      { time: "1 day ago", action: "Credits minted to wallet", project: "Sundarbans Restoration", status: "success" },
                      { time: "3 days ago", action: "Project submitted", project: "Gujarat Coast Restoration", status: "info" },
                      { time: "1 week ago", action: "Payment received", project: "Sundarbans Restoration", status: "success" },
                    ].map((activity, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center justify-between p-3 bg-white/5 rounded-lg backdrop-blur-sm"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 + index * 0.1 }}
                      >
                        <div className="flex items-center">
                          <motion.div
                            className={`w-2 h-2 rounded-full mr-3 ${
                              activity.status === 'success' ? 'bg-emerald-400' : 'bg-blue-400'
                            }`}
                            animate={{
                              opacity: [1, 0.3, 1],
                              scale: [1, 1.2, 1],
                            }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                              delay: index * 0.3,
                            }}
                          />
                          <div>
                            <p className="text-white text-sm">{activity.action}</p>
                            <p className="text-slate-400 text-xs">{activity.project} • {activity.time}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </HolographicPanel>
              </motion.div>

              {/* Environmental Impact */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <HolographicPanel title="Environmental Impact" glowColor="emerald">
                  <div className="space-y-6">
                    <div className="text-center">
                      <motion.div
                        className="w-32 h-32 mx-auto relative mb-4"
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-full" />
                        <TreePine className="absolute inset-0 m-auto w-16 h-16 text-emerald-400" />
                      </motion.div>
                      <h4 className="text-white text-lg mb-2">Mangroves Planted</h4>
                      <AnimatedCounter value={2670} color="text-emerald-400" className="text-3xl" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="bg-cyan-500/10 rounded-lg p-4">
                        <Waves className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                        <p className="text-cyan-400 text-xl">15.2</p>
                        <p className="text-slate-300 text-sm">Hectares Restored</p>
                      </div>
                      <div className="bg-emerald-500/10 rounded-lg p-4">
                        <Users className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                        <p className="text-emerald-400 text-xl">47</p>
                        <p className="text-slate-300 text-sm">Families Involved</p>
                      </div>
                    </div>
                  </div>
                </HolographicPanel>
              </motion.div>
            </div>
          </TabsContent>

          {/* Upload Project Tab */}
          <TabsContent value="upload" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <HolographicPanel title="Upload New Restoration Project" glowColor="blue">
                {/* Progress Steps */}
                <div className="mb-8">
                  <div className="flex justify-between items-center">
                    {uploadSteps.map((step, index) => (
                      <div key={step.number} className="flex flex-col items-center">
                        <motion.div
                          className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                            uploadStep >= step.number 
                              ? 'bg-cyan-500 border-cyan-500 text-white' 
                              : 'bg-white/10 border-white/30 text-slate-400'
                          }`}
                          animate={uploadStep === step.number ? {
                            scale: [1, 1.1, 1],
                            boxShadow: [
                              '0 0 0 0 rgba(6, 182, 212, 0.7)',
                              '0 0 0 10px rgba(6, 182, 212, 0)',
                              '0 0 0 0 rgba(6, 182, 212, 0)'
                            ]
                          } : {}}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <step.icon className="w-5 h-5" />
                        </motion.div>
                        <p className={`text-xs mt-2 text-center ${
                          uploadStep >= step.number ? 'text-cyan-400' : 'text-slate-400'
                        }`}>
                          {step.title}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step Content */}
                <AnimatePresence mode="wait">
                  {uploadStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <label className="text-white mb-2 block">Project Name</label>
                        <Input
                          value={uploadData.projectName}
                          onChange={(e) => setUploadData(prev => ({ ...prev, projectName: e.target.value }))}
                          placeholder="e.g., Mangrove Restoration - Sundarbans Phase 2"
                          className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                        />
                        <p className="text-slate-400 text-sm mt-1">Provide a descriptive name for your restoration project</p>
                      </div>

                      <div>
                        <label className="text-white mb-2 block">Location</label>
                        <Input
                          value={uploadData.location}
                          onChange={(e) => setUploadData(prev => ({ ...prev, location: e.target.value }))}
                          placeholder="e.g., West Bengal Coastal Area, District Kolkata"
                          className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                        />
                        <p className="text-slate-400 text-sm mt-1">Specify the coastal area where mangroves were planted</p>
                      </div>

                      <div>
                        <label className="text-white mb-2 block">Additional Notes</label>
                        <Textarea
                          value={uploadData.notes}
                          onChange={(e) => setUploadData(prev => ({ ...prev, notes: e.target.value }))}
                          placeholder="Any additional information about the project, planting methods, local conditions..."
                          className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                        />
                      </div>

                      <Button
                        onClick={() => setUploadStep(2)}
                        disabled={!uploadData.projectName || !uploadData.location}
                        className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
                      >
                        Next: Upload Images
                      </Button>
                    </motion.div>
                  )}

                  {uploadStep === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                        <h4 className="text-blue-400 mb-2 flex items-center">
                          <Camera className="w-4 h-4 mr-2" />
                          Image Upload Guidelines
                        </h4>
                        <ul className="text-slate-300 text-sm space-y-1">
                          <li>• Upload clear drone photos showing planted mangrove saplings</li>
                          <li>• Ensure good lighting and visibility of individual plants</li>
                          <li>• Include overview shots and close-up shots</li>
                          <li>• Minimum 3 images required for AI verification</li>
                        </ul>
                      </div>

                      <div>
                        <label className="text-white mb-2 block">Drone Images</label>
                        <div className="border-2 border-dashed border-white/30 rounded-lg p-8 text-center hover:border-cyan-400/50 transition-colors">
                          <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                            id="image-upload"
                          />
                          <label htmlFor="image-upload" className="cursor-pointer">
                            <Camera className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                            <p className="text-white mb-2">Click to upload drone images</p>
                            <p className="text-slate-400 text-sm">Or drag and drop your files here</p>
                          </label>
                        </div>
                        
                        {uploadData.images.length > 0 && (
                          <div className="mt-4">
                            <p className="text-white mb-2">Selected Images:</p>
                            <div className="grid grid-cols-3 gap-2">
                              {uploadData.images.map((file, index) => (
                                <div key={index} className="bg-white/10 rounded p-2 text-slate-300 text-sm">
                                  {file.name}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-4">
                        <Button
                          onClick={() => setUploadStep(1)}
                          variant="outline"
                          className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20"
                        >
                          Previous
                        </Button>
                        <Button
                          onClick={() => setUploadStep(3)}
                          disabled={uploadData.images.length === 0}
                          className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
                        >
                          Next: Location & Time
                        </Button>
                      </div>
                    </motion.div>
                  )}

                  {uploadStep === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div>
                        <label className="text-white mb-2 block">GPS Coordinates</label>
                        <Input
                          value={uploadData.coordinates}
                          onChange={(e) => setUploadData(prev => ({ ...prev, coordinates: e.target.value }))}
                          placeholder="e.g., 21.9497° N, 88.2431° E"
                          className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                        />
                        <p className="text-slate-400 text-sm mt-1">Exact GPS coordinates of the planting site</p>
                      </div>

                      <div>
                        <label className="text-white mb-2 block">Planting Timestamp</label>
                        <Input
                          type="datetime-local"
                          value={uploadData.timestamp}
                          onChange={(e) => setUploadData(prev => ({ ...prev, timestamp: e.target.value }))}
                          className="bg-white/10 border-white/20 text-white"
                        />
                        <p className="text-slate-400 text-sm mt-1">When were the mangroves planted?</p>
                      </div>

                      <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                        <h4 className="text-yellow-400 mb-2 flex items-center">
                          <AlertCircle className="w-4 h-4 mr-2" />
                          Duplicate Detection
                        </h4>
                        <p className="text-slate-300 text-sm">
                          Our system automatically checks for duplicate uploads using image hashes, GPS coordinates, and timestamps to prevent fraud.
                        </p>
                      </div>

                      <div className="flex gap-4">
                        <Button
                          onClick={() => setUploadStep(2)}
                          variant="outline"
                          className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20"
                        >
                          Previous
                        </Button>
                        <Button
                          onClick={() => setUploadStep(4)}
                          disabled={!uploadData.coordinates || !uploadData.timestamp}
                          className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
                        >
                          Next: Review
                        </Button>
                      </div>
                    </motion.div>
                  )}

                  {uploadStep === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <h4 className="text-white text-lg mb-4">Review Your Submission</h4>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div>
                            <label className="text-slate-300 text-sm">Project Name</label>
                            <p className="text-white">{uploadData.projectName}</p>
                          </div>
                          <div>
                            <label className="text-slate-300 text-sm">Location</label>
                            <p className="text-white">{uploadData.location}</p>
                          </div>
                          <div>
                            <label className="text-slate-300 text-sm">GPS Coordinates</label>
                            <p className="text-white">{uploadData.coordinates}</p>
                          </div>
                          <div>
                            <label className="text-slate-300 text-sm">Timestamp</label>
                            <p className="text-white">{new Date(uploadData.timestamp).toLocaleString()}</p>
                          </div>
                        </div>
                        
                        <div>
                          <label className="text-slate-300 text-sm mb-2 block">Uploaded Images ({uploadData.images.length})</label>
                          <div className="grid grid-cols-2 gap-2">
                            {uploadData.images.slice(0, 4).map((file, index) => (
                              <div key={index} className="bg-white/10 rounded p-2 text-slate-300 text-xs">
                                {file.name}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4">
                        <h4 className="text-emerald-400 mb-2">What happens next?</h4>
                        <ol className="text-slate-300 text-sm space-y-1">
                          <li>1. AI analyzes your images to count saplings and predict survival rate</li>
                          <li>2. System calculates potential CO₂ absorption and carbon credits</li>
                          <li>3. NGO verifiers review and approve the project</li>
                          <li>4. Carbon credits are minted to your blockchain wallet</li>
                          <li>5. You earn income when credits are sold to corporations</li>
                        </ol>
                      </div>

                      <div className="flex gap-4">
                        <Button
                          onClick={() => setUploadStep(3)}
                          variant="outline"
                          className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20"
                        >
                          Previous
                        </Button>
                        <Button
                          onClick={handleSubmitProject}
                          className="flex-1 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Submit Project
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </HolographicPanel>
            </motion.div>
          </TabsContent>

          {/* My Projects Tab */}
          <TabsContent value="projects" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <HolographicPanel title="My Restoration Projects" glowColor="emerald">
                <div className="space-y-6">
                  {userProjects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      className="bg-white/5 rounded-lg p-6 border border-white/10 hover:border-white/30 transition-all duration-300"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.01, y: -2 }}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h4 className="text-white text-lg mb-1">{project.name}</h4>
                          <p className="text-slate-300 text-sm">{project.location}</p>
                          <p className="text-slate-400 text-xs">{project.coordinates}</p>
                        </div>
                        <Badge className={getStatusColor(project.status)}>
                          {getStatusText(project.status)}
                        </Badge>
                      </div>

                      <div className="grid md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-slate-300 text-sm">Saplings</p>
                          <p className="text-white text-lg">{project.saplings.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-slate-300 text-sm">AI Confidence</p>
                          <p className="text-white text-lg">{project.aiConfidence}%</p>
                        </div>
                        <div>
                          <p className="text-slate-300 text-sm">Predicted Credits</p>
                          <p className="text-cyan-400 text-lg">{project.creditsPredicted || 0}</p>
                        </div>
                        <div>
                          <p className="text-slate-300 text-sm">Credits Earned</p>
                          <p className="text-emerald-400 text-lg">{project.creditsEarned || 0}</p>
                        </div>
                      </div>

                      {/* Project Timeline */}
                      <div className="border-t border-white/10 pt-4">
                        <p className="text-slate-300 text-sm mb-3">Project Timeline:</p>
                        <div className="flex items-center space-x-4">
                          {[
                            { key: 'uploaded', label: 'Submitted', completed: true },
                            { key: 'ai_verification', label: 'AI Analysis', completed: project.status !== 'uploaded' },
                            { key: 'ngo_review', label: 'NGO Review', completed: ['approved', 'minted'].includes(project.status) },
                            { key: 'approved', label: 'Approved', completed: ['approved', 'minted'].includes(project.status) },
                            { key: 'minted', label: 'Credits Minted', completed: project.status === 'minted' }
                          ].map((step, stepIndex) => (
                            <div key={step.key} className="flex items-center">
                              <div className={`w-4 h-4 rounded-full ${
                                step.completed ? 'bg-emerald-500' : 
                                project.status === step.key ? 'bg-yellow-500 animate-pulse' : 'bg-slate-600'
                              }`} />
                              <p className={`text-xs ml-2 ${
                                step.completed ? 'text-emerald-400' : 
                                project.status === step.key ? 'text-yellow-400' : 'text-slate-400'
                              }`}>
                                {step.label}
                              </p>
                              {stepIndex < 4 && <div className="w-8 h-px bg-slate-600 mx-2" />}
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </HolographicPanel>
            </motion.div>
          </TabsContent>

          {/* Wallet Tab */}
          <TabsContent value="wallet" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Wallet Overview */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <HolographicPanel title="Blockchain Wallet" glowColor="purple">
                  <div className="text-center space-y-6">
                    <motion.div
                      className="w-32 h-32 mx-auto relative"
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-cyan-500/20 to-emerald-500/20 rounded-full" />
                      <Wallet className="absolute inset-0 m-auto w-16 h-16 text-purple-400" />
                    </motion.div>

                    <div>
                      <p className="text-slate-300 mb-2">Total Carbon Credits</p>
                      <AnimatedCounter 
                        value={walletStats.totalCredits} 
                        color="text-purple-400" 
                        className="text-4xl"
                        particleEffect={true}
                      />
                    </div>

                    <div>
                      <p className="text-slate-300 mb-2">Total Earnings</p>
                      <AnimatedCounter 
                        value={walletStats.totalEarnings} 
                        prefix="₹"
                        color="text-emerald-400" 
                        className="text-3xl"
                        particleEffect={true}
                      />
                    </div>

                    <div className="bg-purple-500/10 rounded-lg p-4">
                      <p className="text-purple-400 text-sm mb-2">Wallet Address</p>
                      <p className="text-white text-xs font-mono">0x7a8f9c2d4e6b1a3c5e7f9b2d4e6a8c0f2e4b6d8a</p>
                    </div>
                  </div>
                </HolographicPanel>
              </motion.div>

              {/* Earnings Breakdown */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <HolographicPanel title="Earnings Breakdown" glowColor="emerald">
                  <div className="space-y-6">
                    <div className="space-y-4">
                      {[
                        { project: "Sundarbans Restoration - Phase 1", credits: 156, earnings: 23400, date: "Jan 15, 2024" },
                        { project: "Kerala Backwater Protection", credits: 0, earnings: 0, date: "Pending approval" },
                        { project: "Gujarat Coast Restoration", credits: 0, earnings: 0, date: "Under AI verification" }
                      ].map((earning, index) => (
                        <motion.div
                          key={index}
                          className="flex justify-between items-center p-4 bg-white/5 rounded-lg"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <div>
                            <p className="text-white text-sm">{earning.project}</p>
                            <p className="text-slate-400 text-xs">{earning.date}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-emerald-400">₹{earning.earnings.toLocaleString()}</p>
                            <p className="text-slate-300 text-xs">{earning.credits} credits</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="border-t border-white/10 pt-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-300">Credit Rate</span>
                        <span className="text-white">₹150 per credit</span>
                      </div>
                      <div className="flex justify-between text-sm mt-1">
                        <span className="text-slate-300">Platform Fee</span>
                        <span className="text-white">5%</span>
                      </div>
                    </div>
                  </div>
                </HolographicPanel>
              </motion.div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-4">
        <FloatingActionButton
          icon={Camera}
          onClick={() => addNotification({
            type: 'info',
            title: 'Quick Upload',
            message: 'Camera feature available in mobile app.',
            duration: 3000
          })}
          tooltip="Quick Photo Upload"
          color="from-cyan-500 to-blue-500"
        />
        
        <FloatingActionButton
          icon={Smartphone}
          onClick={() => addNotification({
            type: 'info',
            title: 'Mobile App',
            message: 'Download BlueBlock mobile app for GPS tracking.',
            duration: 3000
          })}
          tooltip="Mobile Features"
          color="from-emerald-500 to-cyan-500"
        />
      </div>

      {/* Notification System */}
      <NotificationSystem
        notifications={notifications}
        onDismiss={dismissNotification}
        position="top-right"
      />
    </div>
  );
}