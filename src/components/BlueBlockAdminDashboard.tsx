import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Textarea } from './ui/textarea';
import HolographicPanel from './shared/HolographicPanel';
import AnimatedCounter from './shared/AnimatedCounter';
import ParticleSystem from './shared/ParticleSystem';
import FloatingActionButton from './shared/FloatingActionButton';
import NotificationSystem from './shared/NotificationSystem';
import { 
  Shield, 
  LogOut,
  Eye,
  Brain,
  Zap,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Activity,
  Database,
  Users,
  TrendingUp,
  Coins,
  TreePine,
  Globe2,
  FileText,
  BarChart3,
  Map,
  Settings
} from 'lucide-react';

interface BlueBlockAdminDashboardProps {
  onLogout: () => void;
}

interface PendingProject {
  id: number;
  name: string;
  community: string;
  location: string;
  saplings: number;
  uploadDate: string;
  aiAnalysis: {
    saplingsDetected: number;
    survivalRate: number;
    co2Absorption: number;
    growthYears: number;
    confidenceScore: number;
    riskFactors: string[];
  };
  status: 'pending_review' | 'approved' | 'rejected';
}

export default function BlueBlockAdminDashboard({ onLogout }: BlueBlockAdminDashboardProps) {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [reviewNotes, setReviewNotes] = useState('');
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'warning' as const,
      title: 'High Priority Review',
      message: '3 projects require immediate review - deadline in 4 hours.',
      duration: 0,
      persistent: true
    }
  ]);

  const [systemStats, setSystemStats] = useState({
    totalProjects: 847,
    pendingReview: 23,
    approvedToday: 15,
    totalCredits: 45670,
    activeUsers: 1247,
    totalCO2: 6789.4
  });

  const pendingProjects: PendingProject[] = [
    {
      id: 1,
      name: "Sundarbans Mangrove Restoration - Block A",
      community: "Coastal Guardians Collective",
      location: "West Bengal, India",
      saplings: 1247,
      uploadDate: "2024-01-15T10:30:00Z",
      aiAnalysis: {
        saplingsDetected: 1219,
        survivalRate: 0.89,
        co2Absorption: 2.3,
        growthYears: 15,
        confidenceScore: 94,
        riskFactors: ["Minor tree count variance (2.2%)"]
      },
      status: "pending_review"
    },
    {
      id: 2,
      name: "Kerala Backwater Mangrove Protection",
      community: "Fisher Women's SHG",
      location: "Kerala, India", 
      saplings: 856,
      uploadDate: "2024-01-14T14:20:00Z",
      aiAnalysis: {
        saplingsDetected: 834,
        survivalRate: 0.85,
        co2Absorption: 2.1,
        growthYears: 12,
        confidenceScore: 87,
        riskFactors: ["Growth rate below expected", "Soil salinity concerns"]
      },
      status: "pending_review"
    },
    {
      id: 3,
      name: "Gujarat Coastal Restoration",
      community: "Mangrove Warriors",
      location: "Gujarat, India",
      saplings: 2103,
      uploadDate: "2024-01-13T09:15:00Z",
      aiAnalysis: {
        saplingsDetected: 1987,
        survivalRate: 0.76,
        co2Absorption: 1.9,
        growthYears: 18,
        confidenceScore: 78,
        riskFactors: ["Significant tree count variance (5.5%)", "Suspicious planting patterns", "Low survival prediction"]
      },
      status: "pending_review"
    }
  ];

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const addNotification = (notification: any) => {
    setNotifications(prev => [...prev, { ...notification, id: Date.now().toString() }]);
  };

  const calculateCarbonCredits = (project: PendingProject) => {
    const { saplingsDetected, survivalRate, co2Absorption, growthYears } = project.aiAnalysis;
    return Math.round(saplingsDetected * survivalRate * co2Absorption * growthYears);
  };

  const handleApproveProject = (projectId: number) => {
    const project = pendingProjects.find(p => p.id === projectId);
    if (!project) return;

    const credits = calculateCarbonCredits(project);
    
    addNotification({
      type: 'success',
      title: 'Project Approved',
      message: `${project.name} approved. ${credits} carbon credits will be minted.`,
      duration: 5000
    });

    addNotification({
      type: 'blockchain',
      title: 'Blockchain Minting',
      message: `Smart contract executed. Credits minted to community wallet.`,
      duration: 6000
    });

    setSelectedProject(null);
    setReviewNotes('');
    
    setSystemStats(prev => ({
      ...prev,
      pendingReview: prev.pendingReview - 1,
      approvedToday: prev.approvedToday + 1,
      totalCredits: prev.totalCredits + credits
    }));
  };

  const handleRejectProject = (projectId: number) => {
    const project = pendingProjects.find(p => p.id === projectId);
    if (!project) return;

    addNotification({
      type: 'warning',
      title: 'Project Rejected',
      message: `${project.name} has been rejected. Community notified.`,
      duration: 4000
    });

    setSelectedProject(null);
    setReviewNotes('');
    
    setSystemStats(prev => ({
      ...prev,
      pendingReview: prev.pendingReview - 1
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-blue-900 relative overflow-hidden">
      {/* Particle Systems */}
      <ParticleSystem particleType="blockchain" count={30} intensity="medium" />
      <ParticleSystem particleType="energy" count={20} intensity="low" className="opacity-50" />

      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-blue-500/5 to-emerald-500/5"
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{
            duration: 20,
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
            className="text-4xl text-white mb-2 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ['0%', '100%', '0%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            NCCR Admin Portal
          </motion.h1>
          <p className="text-slate-300">BlueBlock Registry - National System Oversight</p>
          
          <div className="flex items-center mt-2">
            <motion.div
              className="w-2 h-2 bg-purple-400 rounded-full mr-2"
              animate={{
                opacity: [1, 0.3, 1],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
            <span className="text-purple-400 text-sm">National Carbon Registry System Online</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {/* System Status Mini Panel */}
          <motion.div
            className="bg-white/5 backdrop-blur-md rounded-lg p-4 border border-purple-500/30"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center gap-4 text-sm">
              <div>
                <p className="text-slate-300">Pending</p>
                <AnimatedCounter value={systemStats.pendingReview} color="text-yellow-400" />
              </div>
              <div>
                <p className="text-slate-300">Approved</p>
                <AnimatedCounter value={systemStats.approvedToday} color="text-emerald-400" />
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
              <Activity className="w-4 h-4 mr-2" />
              System Overview
            </TabsTrigger>
            <TabsTrigger 
              value="review" 
              className="text-white data-[state=active]:bg-white/20 data-[state=active]:shadow-lg transition-all duration-300"
            >
              <Eye className="w-4 h-4 mr-2" />
              Project Review
            </TabsTrigger>
            <TabsTrigger 
              value="blockchain" 
              className="text-white data-[state=active]:bg-white/20 data-[state=active]:shadow-lg transition-all duration-300"
            >
              <Zap className="w-4 h-4 mr-2" />
              Blockchain Monitor
            </TabsTrigger>
            <TabsTrigger 
              value="analytics" 
              className="text-white data-[state=active]:bg-white/20 data-[state=active]:shadow-lg transition-all duration-300"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              National Analytics
            </TabsTrigger>
          </TabsList>

          {/* System Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            {/* National Stats Grid */}
            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
              {[
                { title: "Total Projects", value: systemStats.totalProjects, icon: TreePine, color: "emerald" },
                { title: "Pending Review", value: systemStats.pendingReview, icon: AlertTriangle, color: "yellow" },
                { title: "Approved Today", value: systemStats.approvedToday, icon: CheckCircle, color: "blue" },
                { title: "Total Credits", value: systemStats.totalCredits, icon: Coins, color: "purple" },
                { title: "Active Users", value: systemStats.activeUsers, icon: Users, color: "cyan" },
                { title: "CO₂ Sequestered", value: systemStats.totalCO2, icon: Globe2, color: "green", suffix: " tons" }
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
                        className="flex justify-center mb-3"
                        animate={{
                          scale: [1, 1.1, 1],
                          rotate: [0, 5, -5, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: index * 0.5,
                        }}
                      >
                        <stat.icon className={`w-6 h-6 text-${stat.color}-400`} />
                      </motion.div>
                      
                      <div className="text-2xl mb-1">
                        <AnimatedCounter 
                          value={stat.value} 
                          suffix={stat.suffix}
                          color={`text-${stat.color}-400`}
                          particleEffect={true}
                        />
                      </div>
                      
                      <p className="text-slate-300 text-xs">{stat.title}</p>
                    </div>
                  </HolographicPanel>
                </motion.div>
              ))}
            </div>

            {/* System Monitoring Dashboard */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Real-time Activity */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                <HolographicPanel title="Real-time System Activity" glowColor="purple">
                  <div className="space-y-4">
                    {[
                      { time: "1 min ago", action: "AI analysis completed", project: "Project #1247", type: "success" },
                      { time: "3 min ago", action: "New project submitted", project: "Project #1248", type: "info" },
                      { time: "5 min ago", action: "Credits minted", project: "Project #1245", type: "blockchain" },
                      { time: "8 min ago", action: "Project approved", project: "Project #1246", type: "success" },
                      { time: "12 min ago", action: "Risk flag detected", project: "Project #1244", type: "warning" },
                    ].map((activity, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center justify-between p-3 bg-white/5 rounded-lg backdrop-blur-sm border border-white/10"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.0 + index * 0.1 }}
                      >
                        <div className="flex items-center">
                          <motion.div
                            className={`w-2 h-2 rounded-full mr-3 ${
                              activity.type === 'success' ? 'bg-emerald-400' :
                              activity.type === 'warning' ? 'bg-yellow-400' :
                              activity.type === 'blockchain' ? 'bg-purple-400' : 'bg-blue-400'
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

              {/* AI Performance Monitoring */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 }}
              >
                <HolographicPanel title="AI System Performance" glowColor="blue">
                  <div className="space-y-6">
                    <div className="text-center">
                      <motion.div
                        className="w-32 h-32 mx-auto relative mb-4"
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full" />
                        <Brain className="absolute inset-0 m-auto w-16 h-16 text-blue-400" />
                      </motion.div>
                      
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-slate-300">Accuracy Rate</p>
                          <p className="text-blue-400 text-xl">97.8%</p>
                        </div>
                        <div>
                          <p className="text-slate-300">Processing Speed</p>
                          <p className="text-purple-400 text-xl">2.3s</p>
                        </div>
                        <div>
                          <p className="text-slate-300">Models Active</p>
                          <p className="text-emerald-400 text-xl">7</p>
                        </div>
                        <div>
                          <p className="text-slate-300">Queue Length</p>
                          <p className="text-yellow-400 text-xl">12</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-blue-500/10 rounded-lg p-4">
                      <h5 className="text-blue-400 mb-2">AI Model Status</h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-300">Sapling Detection (YOLOv8)</span>
                          <span className="text-emerald-400">●&nbsp;Online</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Survival Prediction (RF)</span>
                          <span className="text-emerald-400">●&nbsp;Online</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">CO₂ Calculator (Regression)</span>
                          <span className="text-emerald-400">●&nbsp;Online</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Fraud Detection</span>
                          <span className="text-emerald-400">●&nbsp;Online</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </HolographicPanel>
              </motion.div>
            </div>
          </TabsContent>

          {/* Project Review Tab */}
          <TabsContent value="review" className="space-y-6">
            {selectedProject ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                {(() => {
                  const project = pendingProjects.find(p => p.id === selectedProject);
                  if (!project) return null;
                  const credits = calculateCarbonCredits(project);

                  return (
                    <>
                      {/* Project Header */}
                      <HolographicPanel title={`Reviewing: ${project.name}`} glowColor="yellow">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-slate-300">Community: <span className="text-white">{project.community}</span></p>
                            <p className="text-slate-300">Location: <span className="text-white">{project.location}</span></p>
                            <p className="text-slate-300">Upload Date: <span className="text-white">{new Date(project.uploadDate).toLocaleDateString()}</span></p>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedProject(null)}
                            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                          >
                            ← Back to Queue
                          </Button>
                        </div>
                      </HolographicPanel>

                      {/* AI Analysis Results */}
                      <div className="grid lg:grid-cols-2 gap-6">
                        <HolographicPanel title="AI Analysis Results" glowColor="blue">
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="bg-blue-500/10 rounded-lg p-4 text-center">
                                <p className="text-slate-300 text-sm">Saplings Reported</p>
                                <p className="text-white text-2xl">{project.saplings.toLocaleString()}</p>
                              </div>
                              <div className="bg-emerald-500/10 rounded-lg p-4 text-center">
                                <p className="text-slate-300 text-sm">AI Detected</p>
                                <p className="text-emerald-400 text-2xl">{project.aiAnalysis.saplingsDetected.toLocaleString()}</p>
                              </div>
                            </div>

                            <div className="space-y-3">
                              <div className="flex justify-between">
                                <span className="text-slate-300">AI Confidence Score</span>
                                <span className={`${
                                  project.aiAnalysis.confidenceScore > 90 ? 'text-emerald-400' :
                                  project.aiAnalysis.confidenceScore > 80 ? 'text-yellow-400' : 'text-red-400'
                                }`}>
                                  {project.aiAnalysis.confidenceScore}%
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-300">Predicted Survival Rate</span>
                                <span className="text-blue-400">{(project.aiAnalysis.survivalRate * 100).toFixed(1)}%</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-300">CO₂ Absorption/Year</span>
                                <span className="text-purple-400">{project.aiAnalysis.co2Absorption} tons/sapling</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-300">Growth Period</span>
                                <span className="text-cyan-400">{project.aiAnalysis.growthYears} years</span>
                              </div>
                            </div>

                            {/* Risk Factors */}
                            {project.aiAnalysis.riskFactors.length > 0 && (
                              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                                <h5 className="text-yellow-400 mb-2 flex items-center">
                                  <AlertTriangle className="w-4 h-4 mr-2" />
                                  Risk Factors Detected
                                </h5>
                                <ul className="space-y-1">
                                  {project.aiAnalysis.riskFactors.map((risk, index) => (
                                    <li key={index} className="text-slate-300 text-sm">• {risk}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </HolographicPanel>

                        <HolographicPanel title="Carbon Credit Calculation" glowColor="emerald">
                          <div className="space-y-6">
                            <div className="text-center">
                              <motion.div
                                className="w-24 h-24 mx-auto bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-full flex items-center justify-center mb-4"
                                animate={{
                                  rotate: [0, 360],
                                  scale: [1, 1.05, 1],
                                }}
                                transition={{
                                  duration: 3,
                                  repeat: Infinity,
                                }}
                              >
                                <Coins className="w-12 h-12 text-emerald-400" />
                              </motion.div>
                              
                              <p className="text-slate-300 mb-2">Calculated Carbon Credits</p>
                              <AnimatedCounter 
                                value={credits} 
                                color="text-emerald-400" 
                                className="text-4xl"
                                particleEffect={true}
                              />
                            </div>

                            <div className="bg-emerald-500/10 rounded-lg p-4">
                              <h5 className="text-emerald-400 mb-3">Formula Breakdown</h5>
                              <div className="space-y-2 text-sm font-mono">
                                <p className="text-slate-300">Credits = Saplings × Survival × CO₂ × Years</p>
                                <p className="text-white">
                                  {credits} = {project.aiAnalysis.saplingsDetected} × {project.aiAnalysis.survivalRate} × {project.aiAnalysis.co2Absorption} × {project.aiAnalysis.growthYears}
                                </p>
                              </div>
                            </div>

                            <div className="text-sm text-slate-300">
                              <p className="mb-2">Credit Distribution:</p>
                              <div className="space-y-1">
                                <div className="flex justify-between">
                                  <span>Community (80%)</span>
                                  <span className="text-emerald-400">{Math.round(credits * 0.8)} credits</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Platform Fee (5%)</span>
                                  <span className="text-blue-400">{Math.round(credits * 0.05)} credits</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Conservation Fund (15%)</span>
                                  <span className="text-purple-400">{Math.round(credits * 0.15)} credits</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </HolographicPanel>
                      </div>

                      {/* Review Decision */}
                      <HolographicPanel title="NCCR Review Decision" glowColor="purple">
                        <div className="space-y-6">
                          <div>
                            <label className="text-white mb-2 block">Review Notes & Observations</label>
                            <Textarea
                              value={reviewNotes}
                              onChange={(e) => setReviewNotes(e.target.value)}
                              placeholder="Enter your review comments, any additional observations, or reasons for approval/rejection..."
                              className="bg-white/10 border-white/20 text-white placeholder:text-slate-400 min-h-[100px]"
                            />
                          </div>

                          <div className="flex gap-4">
                            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                              <Button
                                onClick={() => handleApproveProject(selectedProject)}
                                className="bg-emerald-500 hover:bg-emerald-600 text-white px-8"
                                size="lg"
                              >
                                <CheckCircle className="w-5 h-5 mr-2" />
                                Approve & Mint Credits
                              </Button>
                            </motion.div>
                            
                            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                              <Button
                                onClick={() => handleRejectProject(selectedProject)}
                                variant="destructive"
                                className="bg-red-500 hover:bg-red-600 px-8"
                                size="lg"
                              >
                                <XCircle className="w-5 h-5 mr-2" />
                                Reject Project
                              </Button>
                            </motion.div>
                          </div>
                        </div>
                      </HolographicPanel>
                    </>
                  );
                })()}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <HolographicPanel title="Projects Pending NCCR Review" glowColor="yellow">
                  <div className="space-y-6">
                    {pendingProjects.map((project, index) => (
                      <motion.div
                        key={project.id}
                        className={`cursor-pointer p-6 rounded-lg border transition-all duration-300 ${
                          project.aiAnalysis.riskFactors.length > 2 
                            ? 'bg-red-500/10 border-red-500/30 hover:border-red-500/50' :
                          project.aiAnalysis.confidenceScore < 85
                            ? 'bg-yellow-500/10 border-yellow-500/30 hover:border-yellow-500/50' :
                            'bg-white/5 border-white/10 hover:border-white/30'
                        }`}
                        whileHover={{ scale: 1.01, y: -2 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => setSelectedProject(project.id)}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex-1">
                            <h3 className="text-lg text-white mb-1">{project.name}</h3>
                            <p className="text-slate-300 text-sm">by {project.community}</p>
                            <p className="text-slate-400 text-xs">{project.location}</p>
                          </div>
                          
                          <div className="flex gap-2">
                            {project.aiAnalysis.riskFactors.length > 2 && (
                              <Badge className="bg-red-500/20 text-red-400 border-red-500/30 animate-pulse">
                                <AlertTriangle className="w-3 h-3 mr-1" />
                                High Risk
                              </Badge>
                            )}
                            <Badge className={`border-0 ${
                              project.aiAnalysis.confidenceScore > 90 
                                ? 'bg-emerald-500/20 text-emerald-400' 
                                : project.aiAnalysis.confidenceScore > 80
                                ? 'bg-yellow-500/20 text-yellow-400'
                                : 'bg-red-500/20 text-red-400'
                            }`}>
                              <Brain className="w-3 h-3 mr-1" />
                              AI: {project.aiAnalysis.confidenceScore}%
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="grid md:grid-cols-4 gap-4 text-sm mb-4">
                          <div>
                            <p className="text-slate-300">Saplings Reported</p>
                            <p className="text-white">{project.saplings.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-slate-300">AI Detected</p>
                            <p className="text-white">{project.aiAnalysis.saplingsDetected.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-slate-300">Predicted Credits</p>
                            <p className="text-emerald-400">{calculateCarbonCredits(project)}</p>
                          </div>
                          <div>
                            <p className="text-slate-300">Upload Date</p>
                            <p className="text-white">{new Date(project.uploadDate).toLocaleDateString()}</p>
                          </div>
                        </div>

                        {/* Risk Summary */}
                        {project.aiAnalysis.riskFactors.length > 0 && (
                          <div className="mt-4">
                            <p className="text-slate-300 text-sm mb-2">Risk Factors:</p>
                            <div className="flex flex-wrap gap-2">
                              {project.aiAnalysis.riskFactors.slice(0, 2).map((risk, i) => (
                                <Badge key={i} className="bg-yellow-500/20 text-yellow-400 border-0 text-xs">
                                  {risk}
                                </Badge>
                              ))}
                              {project.aiAnalysis.riskFactors.length > 2 && (
                                <Badge className="bg-red-500/20 text-red-400 border-0 text-xs">
                                  +{project.aiAnalysis.riskFactors.length - 2} more
                                </Badge>
                              )}
                            </div>
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </HolographicPanel>
              </motion.div>
            )}
          </TabsContent>

          {/* Blockchain Monitor Tab */}
          <TabsContent value="blockchain" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-8">
              <HolographicPanel title="Blockchain Network Status" glowColor="purple">
                <div className="space-y-6">
                  <div className="text-center">
                    <motion.div
                      className="w-32 h-32 mx-auto relative mb-4"
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full" />
                      <Zap className="absolute inset-0 m-auto w-16 h-16 text-purple-400" />
                    </motion.div>
                    
                    <p className="text-emerald-400 text-lg mb-2">Network Healthy</p>
                    <p className="text-slate-300 text-sm">All smart contracts operational</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="bg-purple-500/10 rounded-lg p-3 text-center">
                      <p className="text-slate-300">Total Minted</p>
                      <p className="text-purple-400 text-xl">{systemStats.totalCredits.toLocaleString()}</p>
                    </div>
                    <div className="bg-blue-500/10 rounded-lg p-3 text-center">
                      <p className="text-slate-300">Total Supply</p>
                      <p className="text-blue-400 text-xl">∞</p>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Network</span>
                      <span className="text-emerald-400">Polygon Mainnet</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Block Height</span>
                      <span className="text-white">52,847,293</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Gas Price</span>
                      <span className="text-white">25 gwei</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Last Mint</span>
                      <span className="text-white">2 min ago</span>
                    </div>
                  </div>
                </div>
              </HolographicPanel>

              <HolographicPanel title="Recent Blockchain Transactions" glowColor="blue">
                <div className="space-y-4">
                  {[
                    { type: "mint", project: "Sundarbans Restoration", credits: 156, hash: "0x7a8f...2d4e", time: "2 min ago" },
                    { type: "transfer", project: "Kerala Backwater", credits: 89, hash: "0x9b2c...5f1a", time: "1 hour ago" },
                    { type: "retire", project: "Corporate Offset", credits: 200, hash: "0x4d7e...8c3b", time: "3 hours ago" },
                    { type: "mint", project: "Gujarat Coast", credits: 134, hash: "0x6f1a...9e5d", time: "6 hours ago" },
                  ].map((tx, index) => (
                    <motion.div
                      key={index}
                      className="p-4 bg-white/5 rounded-lg border border-blue-500/20 hover:border-blue-500/40 transition-colors"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-white text-sm font-mono">{tx.hash}</p>
                          <p className="text-slate-400 text-xs">{tx.project} • {tx.time}</p>
                        </div>
                        <div className="text-right">
                          <Badge className={`border-0 ${
                            tx.type === 'mint' ? 'bg-emerald-500/20 text-emerald-400' :
                            tx.type === 'transfer' ? 'bg-blue-500/20 text-blue-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {tx.type.toUpperCase()}
                          </Badge>
                          <p className="text-white text-sm mt-1">{tx.credits} credits</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center mt-2">
                        <motion.div
                          className="w-1 h-1 bg-emerald-400 rounded-full mr-2"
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
                        <span className="text-emerald-400 text-xs">Confirmed on blockchain</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </HolographicPanel>
            </div>
          </TabsContent>

          {/* National Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-8">
              <HolographicPanel title="National Impact" glowColor="green">
                <div className="space-y-4">
                  <div className="text-center">
                    <Globe2 className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
                    <h4 className="text-white mb-2">Net Zero Progress</h4>
                    <p className="text-emerald-400 text-3xl">2.3%</p>
                    <p className="text-slate-300 text-sm">of 2070 target</p>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Total CO₂ Sequestered</span>
                      <span className="text-emerald-400">{systemStats.totalCO2.toLocaleString()} tons</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Coastal Area Restored</span>
                      <span className="text-blue-400">1,247 hectares</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Communities Involved</span>
                      <span className="text-purple-400">156 villages</span>
                    </div>
                  </div>
                </div>
              </HolographicPanel>

              <HolographicPanel title="Regional Performance" glowColor="blue">
                <div className="space-y-4">
                  {[
                    { state: "West Bengal", projects: 247, credits: 15670, progress: 89 },
                    { state: "Kerala", projects: 189, credits: 12340, progress: 76 },
                    { state: "Gujarat", projects: 156, credits: 9890, progress: 68 },
                    { state: "Tamil Nadu", projects: 134, credits: 7890, progress: 58 },
                  ].map((region, index) => (
                    <motion.div
                      key={index}
                      className="p-3 bg-blue-500/10 rounded-lg"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <h5 className="text-white text-sm">{region.state}</h5>
                        <Badge className="bg-blue-500/20 text-blue-400 border-0 text-xs">
                          {region.progress}% target
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <p className="text-slate-300">Projects</p>
                          <p className="text-white">{region.projects}</p>
                        </div>
                        <div>
                          <p className="text-slate-300">Credits</p>
                          <p className="text-blue-400">{region.credits.toLocaleString()}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </HolographicPanel>

              <HolographicPanel title="Market Analytics" glowColor="purple">
                <div className="space-y-4">
                  <div className="text-center">
                    <TrendingUp className="w-16 h-16 text-purple-400 mx-auto mb-4" />
                    <h4 className="text-white mb-2">Credit Price</h4>
                    <p className="text-purple-400 text-3xl">₹150</p>
                    <p className="text-slate-300 text-sm">per credit</p>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Total Market Value</span>
                      <span className="text-purple-400">₹6.85 Cr</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Credits Traded</span>
                      <span className="text-blue-400">23,456</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Active Buyers</span>
                      <span className="text-emerald-400">89 companies</span>
                    </div>
                  </div>

                  <div className="bg-purple-500/10 rounded-lg p-3">
                    <p className="text-purple-400 text-xs mb-1">Price Trend (7 days)</p>
                    <p className="text-emerald-400 text-sm">+8.5% ↗</p>
                  </div>
                </div>
              </HolographicPanel>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-4">
        <FloatingActionButton
          icon={Database}
          onClick={() => addNotification({
            type: 'info',
            title: 'System Backup',
            message: 'Daily backup completed successfully.',
            duration: 3000
          })}
          tooltip="System Backup"
          color="from-purple-500 to-blue-500"
        />
        
        <FloatingActionButton
          icon={Settings}
          onClick={() => addNotification({
            type: 'info',
            title: 'System Settings',
            message: 'Access admin configuration panel.',
            duration: 3000
          })}
          tooltip="System Settings"
          color="from-blue-500 to-purple-500"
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