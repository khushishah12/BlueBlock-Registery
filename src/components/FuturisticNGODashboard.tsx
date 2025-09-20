import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import HolographicPanel from './shared/HolographicPanel';
import AnimatedCounter from './shared/AnimatedCounter';
import ParticleSystem from './shared/ParticleSystem';
import FloatingActionButton from './shared/FloatingActionButton';
import NotificationSystem from './shared/NotificationSystem';
import { 
  Shield, 
  CheckCircle, 
  XCircle, 
  Flag, 
  FileText, 
  LogOut,
  AlertTriangle,
  Camera,
  Zap,
  Search,
  Award,
  Eye,
  Brain
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface FuturisticNGODashboardProps {
  onLogout: () => void;
}

interface PendingProject {
  id: number;
  name: string;
  community: string;
  location: string;
  treesPlanted: number;
  area: string;
  submittedDate: string;
  aiConfidence: number;
  status: 'pending' | 'urgent' | 'flagged';
  riskScore: number;
  anomalies: string[];
}

export default function FuturisticNGODashboard({ onLogout }: FuturisticNGODashboardProps) {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [verificationNotes, setVerificationNotes] = useState('');
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'warning' as const,
      title: 'Urgent Review Required',
      message: 'Project #247 requires immediate verification - deadline in 2 hours.',
      duration: 0,
      persistent: true
    }
  ]);

  const [verificationStats, setVerificationStats] = useState({
    pendingReview: 12,
    verifiedToday: 8,
    flaggedIssues: 3,
    certificatesIssued: 156
  });

  const pendingProjects: PendingProject[] = [
    {
      id: 1,
      name: "Rainforest Restoration - Block C",
      community: "Green Warriors Collective",
      location: "Kerala, India",
      treesPlanted: 1247,
      area: "15.2 hectares",
      submittedDate: "2024-01-15",
      aiConfidence: 94,
      status: "pending",
      riskScore: 12,
      anomalies: ["Minor tree count variance (2%)"]
    },
    {
      id: 2,
      name: "Mangrove Conservation",
      community: "Coastal Guardians",
      location: "Tamil Nadu, India",
      treesPlanted: 856,
      area: "8.7 hectares", 
      submittedDate: "2024-01-14",
      aiConfidence: 87,
      status: "urgent",
      riskScore: 45,
      anomalies: ["Growth rate below expected", "Missing drone data"]
    },
    {
      id: 3,
      name: "Urban Forest Initiative",
      community: "City Green Alliance",
      location: "Karnataka, India",
      treesPlanted: 2103,
      area: "22.4 hectares",
      submittedDate: "2024-01-13",
      aiConfidence: 96,
      status: "flagged",
      riskScore: 78,
      anomalies: ["Suspicious canopy density patterns", "Data inconsistency detected"]
    }
  ];

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const addNotification = (notification: any) => {
    setNotifications(prev => [...prev, { ...notification, id: Date.now().toString() }]);
  };

  const handleApprove = (projectId: number) => {
    addNotification({
      type: 'success',
      title: 'Project Approved',
      message: `Project #${projectId} has been verified and added to blockchain.`,
      duration: 4000
    });
    setSelectedProject(null);
    setVerificationNotes('');
    
    // Update stats
    setVerificationStats(prev => ({
      ...prev,
      pendingReview: prev.pendingReview - 1,
      verifiedToday: prev.verifiedToday + 1,
      certificatesIssued: prev.certificatesIssued + 1
    }));
  };

  const handleReject = (projectId: number) => {
    addNotification({
      type: 'warning',
      title: 'Project Flagged',
      message: `Project #${projectId} has been flagged for review.`,
      duration: 4000
    });
    setSelectedProject(null);
    setVerificationNotes('');
    
    setVerificationStats(prev => ({
      ...prev,
      pendingReview: prev.pendingReview - 1,
      flaggedIssues: prev.flaggedIssues + 1
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-emerald-900 relative overflow-hidden">
      {/* Particle Systems */}
      <ParticleSystem particleType="blockchain" count={25} intensity="medium" />
      <ParticleSystem particleType="energy" count={15} intensity="low" className="opacity-40" />

      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-emerald-500/5"
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{
            duration: 15,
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
            className="text-4xl text-white mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ['0%', '100%', '0%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            NGO Verification Hub
          </motion.h1>
          <p className="text-slate-300">AI-powered project verification and certification</p>
          
          <div className="flex items-center mt-2">
            <motion.div
              className="w-2 h-2 bg-blue-400 rounded-full mr-2"
              animate={{
                opacity: [1, 0.3, 1],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
            <span className="text-blue-400 text-sm">AI Verification System Online</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Quick Stats Mini Panel */}
          <motion.div
            className="bg-white/5 backdrop-blur-md rounded-lg p-4 border border-blue-500/30"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center gap-4 text-sm">
              <div>
                <p className="text-slate-300">Pending</p>
                <AnimatedCounter value={verificationStats.pendingReview} color="text-yellow-400" />
              </div>
              <div>
                <p className="text-slate-300">Verified</p>
                <AnimatedCounter value={verificationStats.verifiedToday} color="text-emerald-400" />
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
        <Tabs defaultValue="pending" className="space-y-8">
          <TabsList className="bg-white/10 backdrop-blur-md border border-white/20 p-1">
            <TabsTrigger 
              value="pending" 
              className="text-white data-[state=active]:bg-white/20 data-[state=active]:shadow-lg transition-all duration-300"
            >
              <Shield className="w-4 h-4 mr-2" />
              Pending Queue
            </TabsTrigger>
            <TabsTrigger 
              value="verification" 
              className="text-white data-[state=active]:bg-white/20 data-[state=active]:shadow-lg transition-all duration-300"
            >
              <Eye className="w-4 h-4 mr-2" />
              AI Workspace
            </TabsTrigger>
            <TabsTrigger 
              value="certificates" 
              className="text-white data-[state=active]:bg-white/20 data-[state=active]:shadow-lg transition-all duration-300"
            >
              <FileText className="w-4 h-4 mr-2" />
              Certificates
            </TabsTrigger>
            <TabsTrigger 
              value="analytics" 
              className="text-white data-[state=active]:bg-white/20 data-[state=active]:shadow-lg transition-all duration-300"
            >
              <Brain className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Pending Queue Tab */}
          <TabsContent value="pending" className="space-y-8">
            {/* Stats Overview */}
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { title: "Pending Review", value: verificationStats.pendingReview, icon: Shield, color: "yellow" },
                { title: "Verified Today", value: verificationStats.verifiedToday, icon: CheckCircle, color: "emerald" },
                { title: "Flagged Issues", value: verificationStats.flaggedIssues, icon: Flag, color: "red" },
                { title: "Certificates Issued", value: verificationStats.certificatesIssued, icon: FileText, color: "blue" }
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
                          scale: [1, 1.1, 1],
                          rotate: [0, 5, -5, 0],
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
                          color={`text-${stat.color}-400`}
                          particleEffect={true}
                        />
                      </div>
                      
                      <p className="text-slate-300 text-sm">{stat.title}</p>
                    </div>
                  </HolographicPanel>
                </motion.div>
              ))}
            </div>

            {/* Project Queue */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <HolographicPanel title="Verification Queue" glowColor="blue">
                <div className="space-y-4">
                  {pendingProjects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      className={`cursor-pointer p-6 rounded-lg border transition-all duration-300 ${
                        project.status === 'urgent' ? 'bg-red-500/10 border-red-500/30 hover:border-red-500/50' :
                        project.status === 'flagged' ? 'bg-orange-500/10 border-orange-500/30 hover:border-orange-500/50' :
                        'bg-white/5 border-white/10 hover:border-white/30'
                      }`}
                      whileHover={{ scale: 1.01, y: -2 }}
                      transition={{ duration: 0.2 }}
                      onClick={() => setSelectedProject(project.id)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + index * 0.1 }}
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg text-white mb-1">{project.name}</h3>
                          <p className="text-slate-300 text-sm">by {project.community}</p>
                        </div>
                        
                        <div className="flex gap-2">
                          {project.status === 'urgent' && (
                            <Badge className="bg-red-500/20 text-red-400 border-red-500/30 animate-pulse">
                              <AlertTriangle className="w-3 h-3 mr-1" />
                              Urgent
                            </Badge>
                          )}
                          {project.status === 'flagged' && (
                            <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                              <Flag className="w-3 h-3 mr-1" />
                              Flagged
                            </Badge>
                          )}
                          <Badge className={`border-0 ${
                            project.aiConfidence > 90 
                              ? 'bg-emerald-500/20 text-emerald-400' 
                              : project.aiConfidence > 80
                              ? 'bg-yellow-500/20 text-yellow-400'
                              : 'bg-red-500/20 text-red-400'
                          }`}>
                            <Brain className="w-3 h-3 mr-1" />
                            AI: {project.aiConfidence}%
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-4 gap-4 text-sm mb-4">
                        <div>
                          <p className="text-slate-300">Location</p>
                          <p className="text-white">{project.location}</p>
                        </div>
                        <div>
                          <p className="text-slate-300">Trees Planted</p>
                          <p className="text-white">{project.treesPlanted.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-slate-300">Area</p>
                          <p className="text-white">{project.area}</p>
                        </div>
                        <div>
                          <p className="text-slate-300">Risk Score</p>
                          <p className={`${
                            project.riskScore > 60 ? 'text-red-400' :
                            project.riskScore > 30 ? 'text-yellow-400' : 'text-emerald-400'
                          }`}>
                            {project.riskScore}/100
                          </p>
                        </div>
                      </div>

                      {/* Anomalies */}
                      {project.anomalies.length > 0 && (
                        <div className="mt-4">
                          <p className="text-slate-300 text-sm mb-2">Detected Issues:</p>
                          <div className="flex flex-wrap gap-2">
                            {project.anomalies.map((anomaly, i) => (
                              <Badge key={i} className="bg-yellow-500/20 text-yellow-400 border-0 text-xs">
                                {anomaly}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </HolographicPanel>
            </motion.div>
          </TabsContent>

          {/* AI Verification Workspace */}
          <TabsContent value="verification" className="space-y-6">
            {selectedProject ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                {/* Project Header */}
                <HolographicPanel title={`Verifying: ${pendingProjects.find(p => p.id === selectedProject)?.name}`} glowColor="purple">
                  <div className="flex justify-between items-center">
                    <div className="text-slate-300">
                      AI Analysis Status: <span className="text-emerald-400">Complete</span>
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

                {/* Side-by-side comparison */}
                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Community Data */}
                  <HolographicPanel title="Community Submitted Data" glowColor="emerald">
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        {Array.from({ length: 4 }).map((_, index) => (
                          <motion.div 
                            key={index} 
                            className="aspect-square bg-slate-700 rounded-lg overflow-hidden relative group"
                            whileHover={{ scale: 1.05 }}
                          >
                            <ImageWithFallback
                              src="https://images.unsplash.com/photo-1714414828900-650eab1251eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBjYW5vcHklMjBhZXJpYWx8ZW58MXx8fHwxNzU4MDE5NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                              alt={`Community photo ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="absolute bottom-2 left-2 text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              Photo {index + 1}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                      
                      <div className="text-sm text-slate-300 space-y-1">
                        <p>Upload Date: Jan 15, 2024</p>
                        <p>GPS Coordinates: 10.8505° N, 76.2711° E</p>
                        <p>Submitted by: Green Warriors Collective</p>
                      </div>
                    </div>
                  </HolographicPanel>

                  {/* AI Analysis */}
                  <HolographicPanel title="AI Verification Analysis" glowColor="blue">
                    <div className="space-y-4">
                      <motion.div 
                        className="h-48 bg-slate-700 rounded-lg overflow-hidden relative"
                        whileHover={{ scale: 1.02 }}
                      >
                        <ImageWithFallback
                          src="https://images.unsplash.com/photo-1714414828900-650eab1251eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBjYW5vcHklMjBhZXJpYWx8ZW58MXx8fHwxNzU4MDE5NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                          alt="AI analysis overlay"
                          className="w-full h-full object-cover"
                        />
                        
                        {/* AI Overlay Elements */}
                        <div className="absolute inset-0">
                          {/* Tree detection markers */}
                          {Array.from({ length: 8 }).map((_, i) => (
                            <motion.div
                              key={i}
                              className="absolute w-3 h-3 border-2 border-emerald-400 rounded-full"
                              style={{
                                left: `${20 + Math.random() * 60}%`,
                                top: `${20 + Math.random() * 60}%`,
                              }}
                              animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.8, 1, 0.8],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: i * 0.2,
                              }}
                            />
                          ))}
                          
                          {/* Scan lines */}
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/30 to-transparent h-1"
                            animate={{ y: [0, 192, 0] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                          />
                        </div>
                        
                        <div className="absolute bottom-2 left-2 text-white text-xs">
                          <p>Trees Detected: 1,247</p>
                          <p>Confidence: 94%</p>
                        </div>
                      </motion.div>
                      
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-300">Canopy Coverage:</span>
                          <span className="text-emerald-400">72.3%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Tree Count Match:</span>
                          <span className="text-emerald-400">98.7%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Growth Rate:</span>
                          <span className="text-emerald-400">+15.2% monthly</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-300">Anomalies:</span>
                          <span className="text-yellow-400">2 minor detected</span>
                        </div>
                      </div>
                    </div>
                  </HolographicPanel>
                </div>

                {/* Verification Actions */}
                <HolographicPanel title="Verification Decision" glowColor="purple">
                  <div className="space-y-6">
                    <div>
                      <label className="text-white mb-2 block">Verification Notes</label>
                      <Textarea
                        value={verificationNotes}
                        onChange={(e) => setVerificationNotes(e.target.value)}
                        placeholder="Add your verification notes and observations..."
                        className="bg-white/10 border-white/20 text-white placeholder:text-slate-400 min-h-[100px]"
                      />
                    </div>

                    <div className="flex gap-4">
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          onClick={() => handleApprove(selectedProject)}
                          className="bg-emerald-500 hover:bg-emerald-600 text-white px-8"
                          size="lg"
                        >
                          <CheckCircle className="w-5 h-5 mr-2" />
                          Approve & Certify
                        </Button>
                      </motion.div>
                      
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          onClick={() => handleReject(selectedProject)}
                          variant="destructive"
                          className="bg-red-500 hover:bg-red-600 px-8"
                          size="lg"
                        >
                          <XCircle className="w-5 h-5 mr-2" />
                          Reject & Flag
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </HolographicPanel>
              </motion.div>
            ) : (
              <motion.div
                className="text-center py-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <Shield className="w-20 h-20 text-slate-500 mx-auto mb-6" />
                <h3 className="text-2xl text-white mb-4">AI Verification Workspace</h3>
                <p className="text-slate-400 mb-8">Select a project from the pending queue to begin AI-assisted verification</p>
                <Button
                  onClick={() => setSelectedProject(pendingProjects[0]?.id || 1)}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Start Verification
                </Button>
              </motion.div>
            )}
          </TabsContent>

          {/* Certificates Tab */}
          <TabsContent value="certificates" className="space-y-6">
            <HolographicPanel title="Digital Certificate Generation" glowColor="green">
              <div className="space-y-6">
                {/* Certificate Preview */}
                <motion.div
                  className="bg-gradient-to-br from-white via-gray-50 to-gray-100 rounded-lg p-8 text-black shadow-2xl"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                  whileHover={{ scale: 1.02, rotateY: 5 }}
                >
                  <div className="text-center mb-6">
                    <h2 className="text-3xl mb-2 bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                      Carbon Offset Certificate
                    </h2>
                    <p className="text-slate-600">Blockchain Verified Forest Restoration</p>
                  </div>
                  
                  <div className="border-2 border-emerald-500 rounded-lg p-6 bg-gradient-to-br from-emerald-50 to-blue-50">
                    <div className="grid md:grid-cols-2 gap-6 text-sm">
                      <div>
                        <p><strong>Project:</strong> Rainforest Restoration - Block C</p>
                        <p><strong>Community:</strong> Green Warriors Collective</p>
                        <p><strong>Location:</strong> Kerala, India</p>
                        <p><strong>Verification Date:</strong> {new Date().toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p><strong>Trees Planted:</strong> 1,247</p>
                        <p><strong>Area Restored:</strong> 15.2 hectares</p>
                        <p><strong>CO₂ Sequestered:</strong> 156.3 tons</p>
                        <p><strong>Certificate ID:</strong> CRB-2024-001247</p>
                      </div>
                    </div>
                    
                    <div className="mt-6 pt-4 border-t border-slate-200">
                      <p className="text-xs text-slate-500 font-mono">
                        Blockchain Hash: 0x7a8f9c2d4e6b1a3c5e7f9b2d4e6a8c0f2e4b6d8a0c2e4f6b8d0a2c4e6f8b0d2a4c6e8
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Recent Certificates */}
                <div>
                  <h4 className="text-white mb-4">Recently Issued Certificates</h4>
                  <div className="space-y-3">
                    {[
                      { project: "Urban Forest Initiative", date: "2024-01-14", tokens: "2,103", hash: "0x9b2c...5f1a" },
                      { project: "Coastal Mangrove Restoration", date: "2024-01-13", tokens: "856", hash: "0x4d7e...8c3b" },
                      { project: "Mountain Reforestation", date: "2024-01-12", tokens: "1,574", hash: "0x6f1a...9e5d" },
                    ].map((cert, index) => (
                      <motion.div
                        key={index}
                        className="flex justify-between items-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-emerald-500/20"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ x: 5 }}
                      >
                        <div>
                          <p className="text-white">{cert.project}</p>
                          <p className="text-slate-300 text-sm">
                            Issued: {cert.date} • Hash: {cert.hash}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-emerald-400">{cert.tokens} credits</p>
                          <Badge className="bg-emerald-500/20 text-emerald-400 border-0">
                            <FileText className="w-3 h-3 mr-1" />
                            Verified
                          </Badge>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </HolographicPanel>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <HolographicPanel title="Verification Performance" glowColor="blue">
                <div className="space-y-4">
                  <div className="h-40 bg-slate-800/50 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <Brain className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                      <p className="text-slate-400">AI Performance Analytics</p>
                      <p className="text-slate-500 text-sm">Real-time verification metrics</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-slate-300">Accuracy Rate</p>
                      <p className="text-emerald-400 text-xl">97.8%</p>
                    </div>
                    <div>
                      <p className="text-slate-300">Avg. Review Time</p>
                      <p className="text-blue-400 text-xl">12 min</p>
                    </div>
                  </div>
                </div>
              </HolographicPanel>

              <HolographicPanel title="Risk Detection" glowColor="red">
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="bg-red-500/10 rounded-lg p-3">
                      <p className="text-2xl text-red-400">3</p>
                      <p className="text-red-300 text-sm">High Risk</p>
                    </div>
                    <div className="bg-yellow-500/10 rounded-lg p-3">
                      <p className="text-2xl text-yellow-400">12</p>
                      <p className="text-yellow-300 text-sm">Medium Risk</p>
                    </div>
                    <div className="bg-emerald-500/10 rounded-lg p-3">
                      <p className="text-2xl text-emerald-400">156</p>
                      <p className="text-emerald-300 text-sm">Low Risk</p>
                    </div>
                  </div>
                  
                  <div className="text-sm">
                    <p className="text-slate-300 mb-2">Most Common Issues:</p>
                    <ul className="space-y-1 text-slate-400">
                      <li>• Tree count variance (23%)</li>
                      <li>• Missing metadata (18%)</li>
                      <li>• Growth rate anomalies (12%)</li>
                    </ul>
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
          icon={Search}
          onClick={() => addNotification({
            type: 'info',
            title: 'AI Scan Initiated',
            message: 'Scanning all pending projects for anomalies...',
            duration: 3000
          })}
          tooltip="AI Anomaly Scan"
          color="from-purple-500 to-pink-500"
        />
        
        <FloatingActionButton
          icon={Camera}
          onClick={() => addNotification({
            type: 'blockchain',
            title: 'Batch Verification',
            message: 'Processing 5 projects simultaneously...',
            duration: 4000
          })}
          tooltip="Batch Process"
          color="from-blue-500 to-cyan-500"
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