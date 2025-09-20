import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Switch } from './ui/switch';
import { Progress } from './ui/progress';
import { 
  Globe2, 
  Users, 
  AlertTriangle, 
  TrendingUp, 
  Shield, 
  MapPin, 
  LogOut,
  Settings,
  Activity,
  DollarSign,
  TreePine,
  Zap
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AdminDashboardProps {
  onLogout: () => void;
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const systemStats = [
    { title: "Total Projects", value: "1,247", change: "+12%", icon: TreePine, color: "text-emerald-400" },
    { title: "Active Users", value: "89,543", change: "+8%", icon: Users, color: "text-blue-400" },
    { title: "Tokens Minted", value: "12.5M", change: "+15%", icon: DollarSign, color: "text-yellow-400" },
    { title: "CO₂ Offset", value: "2.8M tons", change: "+18%", icon: Activity, color: "text-purple-400" }
  ];

  const riskProjects = [
    { 
      id: 1, 
      name: "Desert Reforestation - Phase 2", 
      location: "Rajasthan, India", 
      riskScore: 85, 
      issue: "Unusual mortality rate detected",
      severity: "high"
    },
    { 
      id: 2, 
      name: "Coastal Protection - Bay Area", 
      location: "Gujarat, India", 
      riskScore: 72, 
      issue: "Inconsistent growth patterns",
      severity: "medium"
    },
    { 
      id: 3, 
      name: "Mountain Forest Restoration", 
      location: "Himachal Pradesh, India", 
      riskScore: 68, 
      issue: "Weather impact assessment needed",
      severity: "medium"
    }
  ];

  const userRoles = [
    { name: "Evergreen Collective", type: "Community", status: "active", projects: 12 },
    { name: "Forest Guardians NGO", type: "NGO", status: "active", verifications: 156 },
    { name: "GreenTech Solutions", type: "Trader", status: "pending", credits: 0 },
    { name: "Ocean Protectors", type: "Community", status: "active", projects: 8 }
  ];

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
          <h1 className="text-3xl text-white mb-2">NCCR Admin Dashboard</h1>
          <p className="text-slate-300">National Carbon Credit Registry - System Overview</p>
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

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-white/10 backdrop-blur-md border-white/20">
          <TabsTrigger value="overview" className="text-white data-[state=active]:bg-white/20">
            System Overview
          </TabsTrigger>
          <TabsTrigger value="users" className="text-white data-[state=active]:bg-white/20">
            User Management
          </TabsTrigger>
          <TabsTrigger value="marketplace" className="text-white data-[state=active]:bg-white/20">
            Marketplace
          </TabsTrigger>
          <TabsTrigger value="map" className="text-white data-[state=active]:bg-white/20">
            National Digital Twin
          </TabsTrigger>
        </TabsList>

        {/* System Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* System Stats */}
          <motion.div
            className="grid md:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {systemStats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <stat.icon className={`w-8 h-8 ${stat.color}`} />
                      <Badge className="bg-emerald-500/20 text-emerald-400 border-0">
                        {stat.change}
                      </Badge>
                    </div>
                    <div className="text-2xl text-white mb-1">{stat.value}</div>
                    <div className="text-slate-300 text-sm">{stat.title}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Risk Assessment Heatmap */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="bg-white/5 backdrop-blur-md border border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2 text-red-400" />
                  Risk Assessment & Monitoring
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Risk Overview */}
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 text-center">
                    <div className="text-2xl text-red-400 mb-1">3</div>
                    <div className="text-red-300 text-sm">High Risk</div>
                  </div>
                  <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 text-center">
                    <div className="text-2xl text-yellow-400 mb-1">12</div>
                    <div className="text-yellow-300 text-sm">Medium Risk</div>
                  </div>
                  <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4 text-center">
                    <div className="text-2xl text-emerald-400 mb-1">1,232</div>
                    <div className="text-emerald-300 text-sm">Low Risk</div>
                  </div>
                </div>

                {/* Risk Projects List */}
                <div>
                  <h4 className="text-white mb-4">High Priority Alerts</h4>
                  <div className="space-y-3">
                    {riskProjects.map((project, index) => (
                      <motion.div
                        key={project.id}
                        className={`p-4 rounded-lg border ${
                          project.severity === 'high' 
                            ? 'bg-red-500/10 border-red-500/30' 
                            : 'bg-yellow-500/10 border-yellow-500/30'
                        }`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.01 }}
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h5 className="text-white mb-1">{project.name}</h5>
                            <p className="text-slate-300 text-sm mb-2">{project.location}</p>
                            <p className={`text-sm ${
                              project.severity === 'high' ? 'text-red-400' : 'text-yellow-400'
                            }`}>
                              {project.issue}
                            </p>
                          </div>
                          <div className="text-right">
                            <div className={`text-lg ${
                              project.severity === 'high' ? 'text-red-400' : 'text-yellow-400'
                            }`}>
                              {project.riskScore}
                            </div>
                            <div className="text-slate-300 text-xs">Risk Score</div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Live Activity Feed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="bg-white/5 backdrop-blur-md border border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Activity className="w-5 h-5 mr-2 text-green-400" />
                  Live System Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { time: "2 min ago", action: "New project verified", user: "Forest Guardians NGO", type: "verification" },
                    { time: "5 min ago", action: "Credits traded", user: "EcoTech Corp", type: "trade" },
                    { time: "8 min ago", action: "Project uploaded", user: "Green Warriors", type: "upload" },
                    { time: "12 min ago", action: "User registered", user: "Coastal Protectors", type: "registration" },
                  ].map((activity, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center p-3 bg-white/5 rounded-lg"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div className={`w-2 h-2 rounded-full mr-3 ${
                        activity.type === 'verification' ? 'bg-emerald-400' :
                        activity.type === 'trade' ? 'bg-blue-400' :
                        activity.type === 'upload' ? 'bg-yellow-400' : 'bg-purple-400'
                      }`} />
                      <div className="flex-1">
                        <span className="text-white">{activity.action}</span>
                        <span className="text-slate-300"> by {activity.user}</span>
                      </div>
                      <span className="text-slate-400 text-sm">{activity.time}</span>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* User Management Tab */}
        <TabsContent value="users" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-white/5 backdrop-blur-md border border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Users className="w-5 h-5 mr-2 text-blue-400" />
                  User & Role Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* User Stats */}
                <div className="grid md:grid-cols-4 gap-4">
                  {[
                    { label: "Communities", count: 1247, color: "text-emerald-400" },
                    { label: "NGO Verifiers", count: 89, color: "text-blue-400" },
                    { label: "Traders", count: 234, color: "text-yellow-400" },
                    { label: "Pending Approval", count: 12, color: "text-red-400" }
                  ].map((stat, index) => (
                    <div key={index} className="bg-white/5 rounded-lg p-4 text-center">
                      <div className={`text-2xl mb-1 ${stat.color}`}>{stat.count}</div>
                      <div className="text-slate-300 text-sm">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* User List */}
                <div>
                  <h4 className="text-white mb-4">Recent Registrations & Role Requests</h4>
                  <div className="space-y-3">
                    {userRoles.map((user, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full flex items-center justify-center mr-4">
                            <span className="text-white text-sm font-medium">
                              {user.name.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <h5 className="text-white">{user.name}</h5>
                            <p className="text-slate-300 text-sm">{user.type}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <div className="text-right text-sm">
                            {user.type === 'Community' && (
                              <p className="text-slate-300">{user.projects} projects</p>
                            )}
                            {user.type === 'NGO' && (
                              <p className="text-slate-300">{user.verifications} verifications</p>
                            )}
                            {user.type === 'Trader' && (
                              <p className="text-slate-300">{user.credits} credits</p>
                            )}
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <Badge className={`border-0 ${
                              user.status === 'active' 
                                ? 'bg-emerald-500/20 text-emerald-400' 
                                : 'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {user.status}
                            </Badge>
                            
                            <Switch 
                              checked={user.status === 'active'} 
                              className="data-[state=checked]:bg-emerald-500"
                            />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Marketplace Tab */}
        <TabsContent value="marketplace" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-white/5 backdrop-blur-md border border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-green-400" />
                  Marketplace Monitoring
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Trading Stats */}
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="text-2xl text-green-400 mb-1">$2.4M</div>
                    <div className="text-slate-300 text-sm">Total Volume (24h)</div>
                    <div className="text-emerald-400 text-xs">+18% from yesterday</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="text-2xl text-blue-400 mb-1">$18.50</div>
                    <div className="text-slate-300 text-sm">Avg. Price per Credit</div>
                    <div className="text-blue-400 text-xs">+2.3% this week</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="text-2xl text-yellow-400 mb-1">847</div>
                    <div className="text-slate-300 text-sm">Active Listings</div>
                    <div className="text-yellow-400 text-xs">12 new today</div>
                  </div>
                </div>

                {/* Price Chart Placeholder */}
                <div className="h-64 bg-slate-800/50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <TrendingUp className="w-12 h-12 text-slate-500 mx-auto mb-4" />
                    <p className="text-slate-400">Carbon Credit Price Chart</p>
                    <p className="text-slate-500 text-sm">Real-time trading data visualization</p>
                  </div>
                </div>

                {/* Fraud Alerts */}
                <div>
                  <h4 className="text-white mb-4">Fraud Detection Alerts</h4>
                  <div className="space-y-3">
                    <motion.div
                      className="bg-red-500/10 border border-red-500/30 rounded-lg p-4"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      <div className="flex items-start">
                        <AlertTriangle className="w-5 h-5 text-red-400 mr-3 mt-0.5" />
                        <div>
                          <h5 className="text-red-400 mb-1">Suspicious Trading Pattern Detected</h5>
                          <p className="text-slate-300 text-sm">
                            User "EcoTrader_X" attempted to sell credits from unverified projects
                          </p>
                          <p className="text-slate-400 text-xs mt-2">Detected 15 minutes ago</p>
                        </div>
                      </div>
                    </motion.div>
                    
                    <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4">
                      <div className="flex items-start">
                        <Shield className="w-5 h-5 text-emerald-400 mr-3 mt-0.5" />
                        <div>
                          <h5 className="text-emerald-400 mb-1">All Clear</h5>
                          <p className="text-slate-300 text-sm">
                            No fraudulent activity detected in the last 24 hours
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* National Digital Twin Tab */}
        <TabsContent value="map" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-white/5 backdrop-blur-md border border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Globe2 className="w-5 h-5 mr-2 text-purple-400" />
                  National Digital Twin
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Map Container */}
                <div className="h-96 bg-slate-800 rounded-lg overflow-hidden relative">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1714414828900-650eab1251eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBjYW5vcHklMjBhZXJpYWx8ZW58MXx8fHwxNzU4MDE5NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="National forest overview"
                    className="w-full h-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent" />
                  
                  {/* Project Markers */}
                  {Array.from({ length: 8 }).map((_, index) => (
                    <motion.div
                      key={index}
                      className="absolute w-4 h-4 bg-emerald-400 rounded-full border-2 border-white shadow-lg cursor-pointer"
                      style={{
                        left: `${20 + Math.random() * 60}%`,
                        top: `${20 + Math.random() * 60}%`,
                      }}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.5 }}
                      onClick={() => setSelectedRegion(`Region ${index + 1}`)}
                    />
                  ))}
                  
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-sm">India - Forest Restoration Projects</p>
                    <p className="text-xs text-slate-300">Click markers to view project details</p>
                  </div>
                </div>

                {/* Map Controls */}
                <div className="flex gap-4">
                  {[
                    { name: "Satellite View", active: true },
                    { name: "Drone Layer", active: false },
                    { name: "Risk Overlay", active: true },
                    { name: "Growth Projection", active: false },
                  ].map((layer, index) => (
                    <Button
                      key={index}
                      variant={layer.active ? "default" : "outline"}
                      size="sm"
                      className={
                        layer.active
                          ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                          : "bg-white/10 border-white/20 text-white hover:bg-white/20"
                      }
                    >
                      {layer.name}
                    </Button>
                  ))}
                </div>

                {/* Regional Stats */}
                {selectedRegion && (
                  <motion.div
                    className="bg-white/10 rounded-lg p-4 border border-white/20"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <h4 className="text-white mb-3">{selectedRegion} - Project Details</h4>
                    <div className="grid md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-slate-300">Projects Active</p>
                        <p className="text-white text-lg">47</p>
                      </div>
                      <div>
                        <p className="text-slate-300">Trees Planted</p>
                        <p className="text-white text-lg">89,432</p>
                      </div>
                      <div>
                        <p className="text-slate-300">CO₂ Sequestered</p>
                        <p className="text-white text-lg">156.8 tons</p>
                      </div>
                      <div>
                        <p className="text-slate-300">Verification Rate</p>
                        <p className="text-white text-lg">94%</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}