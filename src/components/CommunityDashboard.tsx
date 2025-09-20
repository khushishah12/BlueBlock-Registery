import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  TreePine, 
  Upload, 
  Coins, 
  MapPin, 
  Camera, 
  Award, 
  Users,
  TrendingUp,
  LogOut,
  Leaf,
  Zap
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CommunityDashboardProps {
  onLogout: () => void;
}

export default function CommunityDashboard({ onLogout }: CommunityDashboardProps) {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedFiles(prev => [...prev, ...files]);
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
          <h1 className="text-3xl text-white mb-2">Community Portal</h1>
          <p className="text-slate-300">Manage your forest restoration projects</p>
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
            Overview
          </TabsTrigger>
          <TabsTrigger value="upload" className="text-white data-[state=active]:bg-white/20">
            Upload Data
          </TabsTrigger>
          <TabsTrigger value="wallet" className="text-white data-[state=active]:bg-white/20">
            DAO Wallet
          </TabsTrigger>
          <TabsTrigger value="map" className="text-white data-[state=active]:bg-white/20">
            Digital Twin
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Project Tiles */}
          <motion.div
            className="grid md:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {[
              {
                title: "Active Projects",
                value: "3",
                icon: TreePine,
                color: "text-emerald-400",
                bgColor: "from-emerald-500/20 to-green-600/20"
              },
              {
                title: "Pending Verification",
                value: "1",
                icon: Award,
                color: "text-yellow-400",
                bgColor: "from-yellow-500/20 to-orange-600/20"
              },
              {
                title: "Credits Earned",
                value: "2,847",
                icon: Coins,
                color: "text-blue-400",
                bgColor: "from-blue-500/20 to-cyan-600/20"
              }
            ].map((tile, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className={`h-20 rounded-lg bg-gradient-to-br ${tile.bgColor} mb-4 flex items-center justify-center`}>
                      <tile.icon className={`w-8 h-8 ${tile.color}`} />
                    </div>
                    <div className="text-2xl text-white mb-1">{tile.value}</div>
                    <div className="text-slate-300">{tile.title}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Progress Rings */}
          <motion.div
            className="grid md:grid-cols-2 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="bg-white/5 backdrop-blur-md border border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <TreePine className="w-5 h-5 mr-2 text-emerald-400" />
                  Forest Growth Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm text-slate-300 mb-2">
                    <span>Trees Planted</span>
                    <span>1,847 / 2,000</span>
                  </div>
                  <Progress value={92} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm text-slate-300 mb-2">
                    <span>Canopy Coverage</span>
                    <span>68%</span>
                  </div>
                  <Progress value={68} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm text-slate-300 mb-2">
                    <span>Drone Verified</span>
                    <span>85%</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 backdrop-blur-md border border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Leaf className="w-5 h-5 mr-2 text-blue-400" />
                  CO₂ Impact
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <motion.div
                    className="text-4xl text-emerald-400 mb-2"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                  >
                    156.3
                  </motion.div>
                  <div className="text-slate-300">Tons CO₂ Sequestered</div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300">Monthly Goal:</span>
                  <span className="text-white">180 tons</span>
                </div>
                <Progress value={87} className="h-2" />
              </CardContent>
            </Card>
          </motion.div>

          {/* Gamification Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card className="bg-white/5 backdrop-blur-md border border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Award className="w-5 h-5 mr-2 text-yellow-400" />
                  Achievements & Leaderboard
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-white mb-4">Recent Badges</h4>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { name: "Tree Planter", color: "bg-emerald-500/20 text-emerald-400" },
                        { name: "Carbon Hero", color: "bg-blue-500/20 text-blue-400" },
                        { name: "Drone Master", color: "bg-purple-500/20 text-purple-400" },
                      ].map((badge, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                        >
                          <Badge className={`${badge.color} border-0`}>
                            <Award className="w-3 h-3 mr-1" />
                            {badge.name}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-white mb-4">Community Ranking</h4>
                    <div className="space-y-2">
                      {[
                        { rank: 1, name: "Forest Guardians", points: "12,847" },
                        { rank: 2, name: "Green Warriors", points: "11,203" },
                        { rank: 3, name: "Your Team", points: "9,847", highlight: true },
                      ].map((team, index) => (
                        <div
                          key={index}
                          className={`flex justify-between items-center p-2 rounded ${
                            team.highlight ? 'bg-emerald-500/20 border border-emerald-500/30' : ''
                          }`}
                        >
                          <div className="flex items-center">
                            <span className="text-slate-300 mr-3">#{team.rank}</span>
                            <span className={team.highlight ? 'text-emerald-400' : 'text-white'}>
                              {team.name}
                            </span>
                          </div>
                          <span className="text-slate-300">{team.points} pts</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Upload Tab */}
        <TabsContent value="upload" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-white/5 backdrop-blur-md border border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Upload className="w-5 h-5 mr-2 text-blue-400" />
                  Upload Project Data
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Drag and Drop Area */}
                <motion.div
                  className="border-2 border-dashed border-white/30 rounded-lg p-8 text-center hover:border-white/50 transition-colors cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <Camera className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                    <p className="text-white mb-2">Drop drone images and field photos here</p>
                    <p className="text-slate-300 text-sm">or click to browse files</p>
                  </label>
                </motion.div>

                {/* Uploaded Files Preview */}
                {uploadedFiles.length > 0 && (
                  <div>
                    <h4 className="text-white mb-4">Uploaded Files ({uploadedFiles.length})</h4>
                    <div className="grid grid-cols-4 gap-4">
                      {uploadedFiles.map((file, index) => (
                        <motion.div
                          key={index}
                          className="bg-white/10 rounded-lg p-2"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <div className="aspect-square bg-slate-700 rounded mb-2 flex items-center justify-center">
                            <Camera className="w-6 h-6 text-slate-400" />
                          </div>
                          <p className="text-xs text-slate-300 truncate">{file.name}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* AI Analysis Preview */}
                <Card className="bg-emerald-500/10 border-emerald-500/30">
                  <CardContent className="p-4">
                    <div className="flex items-center mb-3">
                      <Zap className="w-5 h-5 text-emerald-400 mr-2" />
                      <span className="text-emerald-400">AI Analysis Preview</span>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-slate-300">Saplings Detected: <span className="text-white">247</span></p>
                        <p className="text-slate-300">Canopy Coverage: <span className="text-white">68%</span></p>
                      </div>
                      <div>
                        <p className="text-slate-300">Growth Rate: <span className="text-white">+12% this month</span></p>
                        <p className="text-slate-300">Health Score: <span className="text-white">94/100</span></p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Sync Button */}
                <Button className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white">
                  <Upload className="w-4 h-4 mr-2" />
                  Sync to Blockchain
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* DAO Wallet Tab */}
        <TabsContent value="wallet" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-white/5 backdrop-blur-md border border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Coins className="w-5 h-5 mr-2 text-yellow-400" />
                  DAO Revenue Distribution
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Revenue Split Visualization */}
                <div className="text-center">
                  <motion.div
                    className="w-48 h-48 mx-auto relative"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                  >
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
                      <circle cx="100" cy="100" r="80" fill="none" stroke="rgb(30 41 59)" strokeWidth="20" />
                      <motion.circle
                        cx="100"
                        cy="100"
                        r="80"
                        fill="none"
                        stroke="rgb(16 185 129)"
                        strokeWidth="20"
                        strokeDasharray={`${40 * 5.03} ${60 * 5.03}`}
                        initial={{ strokeDasharray: "0 502" }}
                        animate={{ strokeDasharray: `${40 * 5.03} ${60 * 5.03}` }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                      <motion.circle
                        cx="100"
                        cy="100"
                        r="80"
                        fill="none"
                        stroke="rgb(59 130 246)"
                        strokeWidth="20"
                        strokeDasharray={`${30 * 5.03} ${70 * 5.03}`}
                        strokeDashoffset={`-${40 * 5.03}`}
                        initial={{ strokeDasharray: "0 502" }}
                        animate={{ strokeDasharray: `${30 * 5.03} ${70 * 5.03}` }}
                        transition={{ duration: 1, delay: 0.7 }}
                      />
                      <motion.circle
                        cx="100"
                        cy="100"
                        r="80"
                        fill="none"
                        stroke="rgb(168 85 247)"
                        strokeWidth="20"
                        strokeDasharray={`${30 * 5.03} ${70 * 5.03}`}
                        strokeDashoffset={`-${70 * 5.03}`}
                        initial={{ strokeDasharray: "0 502" }}
                        animate={{ strokeDasharray: `${30 * 5.03} ${70 * 5.03}` }}
                        transition={{ duration: 1, delay: 0.9 }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-2xl text-white">847</div>
                        <div className="text-sm text-slate-300">Tokens</div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Distribution Breakdown */}
                <div className="space-y-3">
                  {[
                    { label: "Women SHG", percentage: 40, amount: "339", color: "bg-emerald-500" },
                    { label: "Youth Group", percentage: 30, amount: "254", color: "bg-blue-500" },
                    { label: "Community Fund", percentage: 30, amount: "254", color: "bg-purple-500" },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center justify-between p-3 bg-white/5 rounded-lg"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.2 + index * 0.1 }}
                    >
                      <div className="flex items-center">
                        <div className={`w-3 h-3 ${item.color} rounded-full mr-3`} />
                        <span className="text-white">{item.label}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-white">{item.amount} tokens</div>
                        <div className="text-slate-300 text-sm">{item.percentage}%</div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Recent Transactions */}
                <div>
                  <h4 className="text-white mb-4">Recent Distributions</h4>
                  <div className="space-y-2">
                    {[
                      { date: "Today", amount: "+127", status: "Completed" },
                      { date: "Yesterday", amount: "+94", status: "Completed" },
                      { date: "2 days ago", amount: "+156", status: "Completed" },
                    ].map((tx, index) => (
                      <div key={index} className="flex justify-between items-center p-2 bg-white/5 rounded">
                        <div>
                          <span className="text-white">{tx.date}</span>
                          <span className="text-emerald-400 ml-2">{tx.amount} tokens</span>
                        </div>
                        <Badge className="bg-emerald-500/20 text-emerald-400 border-0">
                          {tx.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Digital Twin Map Tab */}
        <TabsContent value="map" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-white/5 backdrop-blur-md border border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <MapPin className="w-5 h-5 mr-2 text-green-400" />
                  Project Digital Twin
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Map Placeholder */}
                <div className="h-64 bg-slate-800 rounded-lg overflow-hidden relative">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1714414828900-650eab1251eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBjYW5vcHklMjBhZXJpYWx8ZW58MXx8fHwxNzU4MDE5NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Forest aerial view"
                    className="w-full h-full object-cover opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <p className="text-sm">Forest Restoration Site - Block A</p>
                    <p className="text-xs text-slate-300">Last updated: 2 hours ago</p>
                  </div>
                </div>

                {/* Timeline Slider */}
                <div>
                  <h4 className="text-white mb-4">Growth Timeline</h4>
                  <div className="space-y-4">
                    <input
                      type="range"
                      min="0"
                      max="12"
                      defaultValue="8"
                      className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-sm text-slate-300">
                      <span>Jan 2024</span>
                      <span>Current: Sep 2024</span>
                      <span>Dec 2024</span>
                    </div>
                  </div>
                </div>

                {/* Layer Controls */}
                <div>
                  <h4 className="text-white mb-4">Map Layers</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    {[
                      { name: "Satellite", active: true },
                      { name: "Drone", active: false },
                      { name: "Growth Projection", active: true },
                    ].map((layer, index) => (
                      <Button
                        key={index}
                        variant={layer.active ? "default" : "outline"}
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
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}