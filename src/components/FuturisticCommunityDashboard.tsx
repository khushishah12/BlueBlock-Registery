import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import HolographicPanel from './shared/HolographicPanel';
import AnimatedCounter from './shared/AnimatedCounter';
import ParticleSystem from './shared/ParticleSystem';
import DigitalTwinMap from './shared/DigitalTwinMap';
import FloatingActionButton from './shared/FloatingActionButton';
import NotificationSystem from './shared/NotificationSystem';
import { 
  TreePine, 
  Upload, 
  Coins, 
  Award, 
  LogOut,
  Leaf,
  Zap,
  Users,
  Camera,
  Smartphone,
  Globe2,
  TrendingUp,
  Sparkles
} from 'lucide-react';

interface FuturisticCommunityDashboardProps {
  onLogout: () => void;
}

export default function FuturisticCommunityDashboard({ onLogout }: FuturisticCommunityDashboardProps) {
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'success' as const,
      title: 'Project Verified!',
      message: 'Your rainforest restoration project has been blockchain-verified.',
      duration: 5000
    },
    {
      id: '2', 
      type: 'blockchain' as const,
      title: 'Token Distribution',
      message: '127 carbon credits have been minted to your DAO wallet.',
      duration: 6000
    }
  ]);

  const [activeStats, setActiveStats] = useState({
    projects: 3,
    credits: 2847,
    trees: 12847,
    co2Offset: 156.3
  });

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const addNotification = (notification: any) => {
    setNotifications(prev => [...prev, { ...notification, id: Date.now().toString() }]);
  };

  useEffect(() => {
    // Simulate real-time data updates
    const interval = setInterval(() => {
      setActiveStats(prev => ({
        ...prev,
        credits: prev.credits + Math.floor(Math.random() * 10),
        trees: prev.trees + Math.floor(Math.random() * 5),
        co2Offset: prev.co2Offset + Math.random() * 0.5
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-emerald-900 relative overflow-hidden">
      {/* Particle Systems */}
      <ParticleSystem particleType="carbon" count={30} intensity="medium" />
      <ParticleSystem particleType="energy" count={20} intensity="low" className="opacity-60" />
      
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-blue-500/5 to-purple-500/5"
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Holographic Globe */}
      <motion.div
        className="fixed top-20 right-20 w-32 h-32 opacity-20 pointer-events-none"
        animate={{
          rotateY: [0, 360],
          rotateX: [0, 15, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <Globe2 className="w-full h-full text-emerald-400" />
      </motion.div>

      {/* Header */}
      <motion.div
        className="relative z-10 flex justify-between items-center p-6 mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div>
          <motion.h1 
            className="text-4xl text-white mb-2 bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent"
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
          <p className="text-slate-300">Managing your forest restoration ecosystem</p>
          
          {/* Live status indicator */}
          <div className="flex items-center mt-2">
            <motion.div
              className="w-2 h-2 bg-emerald-400 rounded-full mr-2"
              animate={{
                opacity: [1, 0.3, 1],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
            <span className="text-emerald-400 text-sm">Live - Blockchain Connected</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Holographic mini dashboard */}
          <motion.div
            className="bg-white/5 backdrop-blur-md rounded-lg p-4 border border-emerald-500/30"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center gap-4 text-sm">
              <div>
                <p className="text-slate-300">Credits</p>
                <AnimatedCounter value={activeStats.credits} color="text-emerald-400" />
              </div>
              <div>
                <p className="text-slate-300">Trees</p>
                <AnimatedCounter value={activeStats.trees} color="text-blue-400" />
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
              <TreePine className="w-4 h-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger 
              value="projects" 
              className="text-white data-[state=active]:bg-white/20 data-[state=active]:shadow-lg transition-all duration-300"
            >
              <Globe2 className="w-4 h-4 mr-2" />
              Digital Twin
            </TabsTrigger>
            <TabsTrigger 
              value="wallet" 
              className="text-white data-[state=active]:bg-white/20 data-[state=active]:shadow-lg transition-all duration-300"
            >
              <Coins className="w-4 h-4 mr-2" />
              DAO Wallet
            </TabsTrigger>
            <TabsTrigger 
              value="achievements" 
              className="text-white data-[state=active]:bg-white/20 data-[state=active]:shadow-lg transition-all duration-300"
            >
              <Award className="w-4 h-4 mr-2" />
              Achievements
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            {/* Stats Grid */}
            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  title: "Active Projects",
                  value: activeStats.projects,
                  icon: TreePine,
                  color: "emerald",
                  suffix: "",
                  change: "+2 this month"
                },
                {
                  title: "Carbon Credits",
                  value: activeStats.credits,
                  icon: Coins,
                  color: "blue",
                  suffix: "",
                  change: "+12% this week"
                },
                {
                  title: "Trees Planted",
                  value: activeStats.trees,
                  icon: Leaf,
                  color: "purple",
                  suffix: "",
                  change: "+847 this month"
                },
                {
                  title: "CO₂ Offset",
                  value: activeStats.co2Offset,
                  icon: Zap,
                  color: "yellow",
                  suffix: " tons",
                  change: "+18.3 tons"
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

            {/* Real-time Activity Feed */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <HolographicPanel title="Live Carbon Flow" glowColor="emerald">
                <div className="space-y-4">
                  {[
                    { time: "2 min ago", action: "15 trees planted", location: "Block A-7", credits: "+12" },
                    { time: "8 min ago", action: "Drone verification completed", location: "Block B-3", credits: "+45" },
                    { time: "15 min ago", action: "AI growth analysis updated", location: "Block C-1", credits: "+8" },
                    { time: "23 min ago", action: "Carbon sequestration recorded", location: "Block A-5", credits: "+23" },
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
                          className="w-2 h-2 bg-emerald-400 rounded-full mr-3"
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
                          <p className="text-slate-400 text-xs">{activity.location} • {activity.time}</p>
                        </div>
                      </div>
                      <Badge className="bg-emerald-500/20 text-emerald-400 border-0">
                        {activity.credits} credits
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </HolographicPanel>
            </motion.div>
          </TabsContent>

          {/* Digital Twin Tab */}
          <TabsContent value="projects">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <DigitalTwinMap className="mb-6" />
            </motion.div>
          </TabsContent>

          {/* DAO Wallet Tab */}
          <TabsContent value="wallet" className="space-y-6">
            <motion.div
              className="grid md:grid-cols-2 gap-8"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Token Distribution Wheel */}
              <HolographicPanel title="Token Distribution" glowColor="blue">
                <div className="text-center">
                  <motion.div
                    className="w-48 h-48 mx-auto relative mb-6"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  >
                    <svg className="w-full h-full" viewBox="0 0 200 200">
                      <circle cx="100" cy="100" r="80" fill="none" stroke="rgb(30 41 59)" strokeWidth="20" />
                      <motion.circle
                        cx="100"
                        cy="100"
                        r="80"
                        fill="none"
                        stroke="rgb(16 185 129)"
                        strokeWidth="20"
                        strokeDasharray="201 502"
                        strokeDashoffset="0"
                        initial={{ strokeDasharray: "0 502" }}
                        animate={{ strokeDasharray: "201 502" }}
                        transition={{ duration: 2, delay: 0.5 }}
                      />
                      <motion.circle
                        cx="100"
                        cy="100"
                        r="80"
                        fill="none"
                        stroke="rgb(59 130 246)"
                        strokeWidth="20"
                        strokeDasharray="151 502"
                        strokeDashoffset="-201"
                        initial={{ strokeDasharray: "0 502" }}
                        animate={{ strokeDasharray: "151 502" }}
                        transition={{ duration: 2, delay: 0.8 }}
                      />
                      <motion.circle
                        cx="100"
                        cy="100"
                        r="80"
                        fill="none"
                        stroke="rgb(168 85 247)"
                        strokeWidth="20"
                        strokeDasharray="150 502"
                        strokeDashoffset="-352"
                        initial={{ strokeDasharray: "0 502" }}
                        animate={{ strokeDasharray: "150 502" }}
                        transition={{ duration: 2, delay: 1.1 }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <AnimatedCounter value={activeStats.credits} color="text-white" className="text-2xl" />
                        <p className="text-slate-300 text-sm">Total Credits</p>
                      </div>
                    </div>
                  </motion.div>

                  <div className="space-y-3">
                    {[
                      { label: "Women SHG (40%)", amount: Math.floor(activeStats.credits * 0.4), color: "emerald" },
                      { label: "Youth Group (30%)", amount: Math.floor(activeStats.credits * 0.3), color: "blue" },
                      { label: "Community Fund (30%)", amount: Math.floor(activeStats.credits * 0.3), color: "purple" },
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        className="flex justify-between items-center p-3 bg-white/5 rounded-lg"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.5 + index * 0.1 }}
                      >
                        <div className="flex items-center">
                          <div className={`w-3 h-3 bg-${item.color}-500 rounded-full mr-3`} />
                          <span className="text-white">{item.label}</span>
                        </div>
                        <AnimatedCounter value={item.amount} color={`text-${item.color}-400`} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </HolographicPanel>

              {/* Blockchain Transactions */}
              <HolographicPanel title="Recent Transactions" glowColor="purple">
                <div className="space-y-4">
                  {[
                    { hash: "0x7a8f...2d4e", amount: "+127", time: "2 min ago", type: "Mint" },
                    { hash: "0x9b2c...5f1a", amount: "+89", time: "1 hour ago", type: "Verification" },
                    { hash: "0x4d7e...8c3b", amount: "+45", time: "3 hours ago", type: "Growth Bonus" },
                    { hash: "0x6f1a...9e5d", amount: "+156", time: "1 day ago", type: "Project Complete" },
                  ].map((tx, index) => (
                    <motion.div
                      key={index}
                      className="p-4 bg-white/5 rounded-lg border border-purple-500/20 hover:border-purple-500/40 transition-colors"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-white text-sm font-mono">{tx.hash}</p>
                          <p className="text-slate-400 text-xs">{tx.type} • {tx.time}</p>
                        </div>
                        <Badge className="bg-emerald-500/20 text-emerald-400 border-0">
                          {tx.amount}
                        </Badge>
                      </div>
                      
                      {/* Blockchain verification indicator */}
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
                        <span className="text-emerald-400 text-xs">Verified on blockchain</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </HolographicPanel>
            </motion.div>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <HolographicPanel title="Your Achievements" glowColor="yellow">
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    { name: "Forest Pioneer", description: "Planted your first 1000 trees", earned: true, rarity: "Common" },
                    { name: "Carbon Warrior", description: "Offset 100+ tons of CO₂", earned: true, rarity: "Rare" },
                    { name: "Blockchain Guardian", description: "100% verification rate", earned: true, rarity: "Epic" },
                    { name: "Ecosystem Builder", description: "Complete 10 projects", earned: false, rarity: "Legendary" },
                    { name: "Community Leader", description: "Top 1% contributor", earned: false, rarity: "Mythic" },
                    { name: "Green Innovator", description: "Use AI verification 50 times", earned: false, rarity: "Rare" },
                  ].map((achievement, index) => (
                    <motion.div
                      key={index}
                      className={`p-4 rounded-lg border ${
                        achievement.earned 
                          ? 'bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-500/30' 
                          : 'bg-white/5 border-white/10'
                      } relative overflow-hidden`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02, y: -2 }}
                    >
                      {achievement.earned && (
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/20 to-transparent"
                          animate={{ x: ['-100%', '100%'] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        />
                      )}
                      
                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className={`${achievement.earned ? 'text-yellow-400' : 'text-slate-400'} font-medium`}>
                            {achievement.name}
                          </h4>
                          {achievement.earned && (
                            <motion.div
                              animate={{
                                rotate: [0, 360],
                                scale: [1, 1.2, 1],
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                              }}
                            >
                              <Award className="w-5 h-5 text-yellow-400" />
                            </motion.div>
                          )}
                        </div>
                        
                        <p className="text-slate-300 text-sm mb-3">{achievement.description}</p>
                        
                        <Badge className={`text-xs ${
                          achievement.rarity === 'Mythic' ? 'bg-fuchsia-500/20 text-fuchsia-400' :
                          achievement.rarity === 'Legendary' ? 'bg-orange-500/20 text-orange-400' :
                          achievement.rarity === 'Epic' ? 'bg-purple-500/20 text-purple-400' :
                          achievement.rarity === 'Rare' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-emerald-500/20 text-emerald-400'
                        } border-0`}>
                          {achievement.rarity}
                        </Badge>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </HolographicPanel>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-4">
        <FloatingActionButton
          icon={Camera}
          onClick={() => addNotification({
            type: 'info',
            title: 'Upload Started',
            message: 'Drone images are being processed...',
            duration: 3000
          })}
          tooltip="Upload Drone Images"
          color="from-blue-500 to-cyan-500"
        />
        
        <FloatingActionButton
          icon={Smartphone}
          onClick={() => addNotification({
            type: 'blockchain',
            title: 'AI Analysis Complete',
            message: 'Growth patterns verified and recorded on blockchain.',
            duration: 4000
          })}
          tooltip="AI Field Analysis"
          color="from-purple-500 to-pink-500"
        />
        
        <FloatingActionButton
          icon={Sparkles}
          onClick={() => addNotification({
            type: 'success',
            title: 'Milestone Achieved!',
            message: 'You\'ve earned the "Carbon Warrior" badge!',
            duration: 5000
          })}
          tooltip="Quick Actions"
          color="from-emerald-500 to-blue-500"
          size="lg"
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