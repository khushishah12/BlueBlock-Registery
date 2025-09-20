import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Textarea } from './ui/textarea';
import { 
  Shield, 
  CheckCircle, 
  XCircle, 
  Flag, 
  FileText, 
  LogOut,
  AlertTriangle,
  MapPin,
  Camera,
  Zap,
  Calendar
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface NGODashboardProps {
  onLogout: () => void;
}

export default function NGODashboard({ onLogout }: NGODashboardProps) {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [verificationNotes, setVerificationNotes] = useState('');

  const pendingProjects = [
    {
      id: 1,
      name: "Rainforest Restoration - Block C",
      community: "Green Warriors Collective",
      location: "Kerala, India",
      treesPlanted: 1247,
      area: "15.2 hectares",
      submittedDate: "2024-01-15",
      aiConfidence: 94,
      status: "pending"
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
      status: "urgent"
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
      status: "pending"
    }
  ];

  const handleApprove = (projectId: number) => {
    console.log(`Approved project ${projectId}`);
    setSelectedProject(null);
  };

  const handleReject = (projectId: number) => {
    console.log(`Rejected project ${projectId}`);
    setSelectedProject(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-emerald-900 p-6">
      {/* Header */}
      <motion.div
        className="flex justify-between items-center mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <h1 className="text-3xl text-white mb-2">NGO Verifier Portal</h1>
          <p className="text-slate-300">Review and verify community forest projects</p>
        </div>
        <Button
          onClick={onLogout}
          variant="outline"
          className="bg-white/10 border-white/20 text-white hover:bg-white/20"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </motion.div>

      <Tabs defaultValue="pending" className="space-y-6">
        <TabsList className="bg-white/10 backdrop-blur-md border-white/20">
          <TabsTrigger value="pending" className="text-white data-[state=active]:bg-white/20">
            Pending Verifications
          </TabsTrigger>
          <TabsTrigger value="workspace" className="text-white data-[state=active]:bg-white/20">
            Verification Workspace
          </TabsTrigger>
          <TabsTrigger value="certificates" className="text-white data-[state=active]:bg-white/20">
            Certificates
          </TabsTrigger>
        </TabsList>

        {/* Pending Verifications Tab */}
        <TabsContent value="pending" className="space-y-6">
          {/* Stats Overview */}
          <motion.div
            className="grid md:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {[
              { title: "Pending Review", value: "12", icon: Shield, color: "text-yellow-400" },
              { title: "Verified Today", value: "8", icon: CheckCircle, color: "text-emerald-400" },
              { title: "Flagged Issues", value: "3", icon: Flag, color: "text-red-400" },
              { title: "Certificates Issued", value: "156", icon: FileText, color: "text-blue-400" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
                    <div className="text-2xl text-white mb-1">{stat.value}</div>
                    <div className="text-slate-300 text-sm">{stat.title}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Project Cards */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-xl text-white mb-4">Projects Awaiting Verification</h3>
            {pendingProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="cursor-pointer"
                whileHover={{ scale: 1.01, y: -2 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedProject(project.id)}
              >
                <Card className={`bg-white/5 backdrop-blur-md border hover:border-white/30 transition-all duration-300 ${
                  project.status === 'urgent' ? 'border-red-400/50' : 'border-white/10'
                }`}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-lg text-white mb-1">{project.name}</h4>
                        <p className="text-slate-300">by {project.community}</p>
                      </div>
                      <div className="flex gap-2">
                        {project.status === 'urgent' && (
                          <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                            <AlertTriangle className="w-3 h-3 mr-1" />
                            Urgent
                          </Badge>
                        )}
                        <Badge className={`border-0 ${
                          project.aiConfidence > 90 
                            ? 'bg-emerald-500/20 text-emerald-400' 
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          AI: {project.aiConfidence}%
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-4 gap-4 text-sm">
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
                        <p className="text-slate-300">Submitted</p>
                        <p className="text-white">{project.submittedDate}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </TabsContent>

        {/* Verification Workspace Tab */}
        <TabsContent value="workspace" className="space-y-6">
          {selectedProject ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Project Header */}
              <Card className="bg-white/5 backdrop-blur-md border border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Shield className="w-5 h-5 mr-2 text-blue-400" />
                    Verifying: {pendingProjects.find(p => p.id === selectedProject)?.name}
                  </CardTitle>
                </CardHeader>
              </Card>

              {/* Side-by-side comparison */}
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Community Photos */}
                <Card className="bg-white/5 backdrop-blur-md border border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Camera className="w-5 h-5 mr-2 text-emerald-400" />
                      Community Submitted Photos
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      {Array.from({ length: 4 }).map((_, index) => (
                        <div key={index} className="aspect-square bg-slate-700 rounded-lg overflow-hidden">
                          <ImageWithFallback
                            src="https://images.unsplash.com/photo-1714414828900-650eab1251eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBjYW5vcHklMjBhZXJpYWx8ZW58MXx8fHwxNzU4MDE5NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                            alt={`Community photo ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="text-sm text-slate-300">
                      <p>Photos taken: Jan 15, 2024</p>
                      <p>Uploaded by: Green Warriors Collective</p>
                    </div>
                  </CardContent>
                </Card>

                {/* AI Analysis */}
                <Card className="bg-white/5 backdrop-blur-md border border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center">
                      <Zap className="w-5 h-5 mr-2 text-purple-400" />
                      AI Drone Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="h-48 bg-slate-700 rounded-lg overflow-hidden relative">
                      <ImageWithFallback
                        src="https://images.unsplash.com/photo-1714414828900-650eab1251eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBjYW5vcHklMjBhZXJpYWx8ZW58MXx8fHwxNzU4MDE5NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                        alt="AI analysis overlay"
                        className="w-full h-full object-cover"
                      />
                      {/* Overlay for AI annotations */}
                      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent" />
                      <div className="absolute bottom-2 left-2 text-xs text-white">
                        <p>Trees detected: 1,247</p>
                        <p>Confidence: 94%</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-300">Canopy Coverage:</span>
                        <span className="text-emerald-400">72%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Tree Count Match:</span>
                        <span className="text-emerald-400">98.7%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Growth Rate:</span>
                        <span className="text-emerald-400">+15% monthly</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Anomalies Detected:</span>
                        <span className="text-yellow-400">2 minor</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Verification Form */}
              <Card className="bg-white/5 backdrop-blur-md border border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Verification Assessment</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <label className="text-white mb-2 block">Verification Notes</label>
                    <Textarea
                      value={verificationNotes}
                      onChange={(e) => setVerificationNotes(e.target.value)}
                      placeholder="Add your verification notes and any observations..."
                      className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                      rows={4}
                    />
                  </div>

                  {/* Flagged Anomalies */}
                  <div>
                    <h4 className="text-white mb-3">Flagged Issues</h4>
                    <div className="space-y-2">
                      <motion.div
                        className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                      >
                        <div className="flex items-center">
                          <Flag className="w-4 h-4 text-yellow-400 mr-2" />
                          <span className="text-yellow-400">Minor discrepancy in tree count (2% variance)</span>
                        </div>
                      </motion.div>
                      <motion.div
                        className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-3"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <div className="flex items-center">
                          <Flag className="w-4 h-4 text-orange-400 mr-2" />
                          <span className="text-orange-400">Some areas show lower canopy density than expected</span>
                        </div>
                      </motion.div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        onClick={() => handleApprove(selectedProject)}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve Verification
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        onClick={() => handleReject(selectedProject)}
                        variant="destructive"
                        className="bg-red-500 hover:bg-red-600"
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject & Flag
                      </Button>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <Shield className="w-16 h-16 text-slate-500 mx-auto mb-4" />
              <p className="text-slate-400">Select a project from the Pending Verifications tab to begin review</p>
            </motion.div>
          )}
        </TabsContent>

        {/* Certificates Tab */}
        <TabsContent value="certificates" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-white/5 backdrop-blur-md border border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-green-400" />
                  Certificate Generation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Certificate Preview */}
                <div className="bg-white/10 rounded-lg p-6 border border-white/20">
                  <motion.div
                    className="bg-white rounded-lg p-8 text-black"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                  >
                    <div className="text-center mb-6">
                      <h2 className="text-2xl mb-2">Carbon Offset Certificate</h2>
                      <p className="text-slate-600">Blockchain Verified Forest Restoration</p>
                    </div>
                    
                    <div className="border-2 border-emerald-500 rounded-lg p-6">
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p><strong>Project:</strong> Rainforest Restoration - Block C</p>
                          <p><strong>Community:</strong> Green Warriors Collective</p>
                          <p><strong>Location:</strong> Kerala, India</p>
                        </div>
                        <div>
                          <p><strong>Trees Planted:</strong> 1,247</p>
                          <p><strong>CO₂ Sequestered:</strong> 156.3 tons</p>
                          <p><strong>Verification Date:</strong> {new Date().toLocaleDateString()}</p>
                        </div>
                      </div>
                      
                      <div className="mt-4 pt-4 border-t border-slate-200">
                        <p className="text-xs text-slate-500">
                          Digital Signature: 0x7a8f9c2d4e6b1a3c5e7f9b2d4e6a8c0f2e4b6d8a0c2e4f6b8d0a2c4e6f8b0d2a4c6e8
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Recent Certificates */}
                <div>
                  <h4 className="text-white mb-4">Recently Issued Certificates</h4>
                  <div className="space-y-3">
                    {[
                      { project: "Urban Forest Initiative", date: "2024-01-14", tokens: "2,103" },
                      { project: "Coastal Mangrove Restoration", date: "2024-01-13", tokens: "856" },
                      { project: "Mountain Reforestation", date: "2024-01-12", tokens: "1,574" },
                    ].map((cert, index) => (
                      <motion.div
                        key={index}
                        className="flex justify-between items-center p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div>
                          <p className="text-white">{cert.project}</p>
                          <p className="text-slate-300 text-sm">Issued: {cert.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-emerald-400">{cert.tokens} tokens</p>
                          <Badge className="bg-emerald-500/20 text-emerald-400 border-0">
                            <FileText className="w-3 h-3 mr-1" />
                            Verified
                          </Badge>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}