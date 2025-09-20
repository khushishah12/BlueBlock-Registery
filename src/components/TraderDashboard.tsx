import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Slider } from './ui/slider';
import { 
  ShoppingCart, 
  TrendingUp, 
  Wallet, 
  FileText, 
  LogOut,
  Filter,
  MapPin,
  Leaf,
  Award,
  DollarSign,
  BarChart3,
  Download
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TraderDashboardProps {
  onLogout: () => void;
}

export default function TraderDashboard({ onLogout }: TraderDashboardProps) {
  const [creditsToPurchase, setCreditsToPurchase] = useState([100]);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const availableProjects = [
    {
      id: 1,
      name: "Amazon Rainforest Restoration",
      location: "Kerala, India",
      price: 18.50,
      creditsAvailable: 2847,
      verificationScore: 96,
      projectType: "Forest Restoration",
      co2PerCredit: 1.2,
      image: "https://images.unsplash.com/photo-1714414828900-650eab1251eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBjYW5vcHklMjBhZXJpYWx8ZW58MXx8fHwxNzU4MDE5NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 2,
      name: "Coastal Mangrove Protection",
      location: "Tamil Nadu, India",
      price: 22.75,
      creditsAvailable: 1563,
      verificationScore: 94,
      projectType: "Coastal Restoration",
      co2PerCredit: 1.8,
      image: "https://images.unsplash.com/photo-1669338301909-ef7424917c38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMGNvYXN0YWwlMjBlY29zeXN0ZW18ZW58MXx8fHwxNzU4MDE5NzE3fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 3,
      name: "Mountain Reforestation Initiative",
      location: "Himachal Pradesh, India",
      price: 16.25,
      creditsAvailable: 3921,
      verificationScore: 92,
      projectType: "Mountain Forest",
      co2PerCredit: 1.0,
      image: "https://images.unsplash.com/photo-1714414828900-650eab1251eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBjYW5vcHklMjBhZXJpYWx8ZW58MXx8fHwxNzU4MDE5NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 4,
      name: "Urban Green Corridors",
      location: "Karnataka, India",
      price: 24.00,
      creditsAvailable: 987,
      verificationScore: 98,
      projectType: "Urban Forest",
      co2PerCredit: 1.5,
      image: "https://images.unsplash.com/photo-1714414828900-650eab1251eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBjYW5vcHklMjBhZXJpYWx8ZW58MXx8fHwxNzU4MDE5NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  const portfolioData = [
    { project: "Amazon Restoration", credits: 500, retired: 200, value: "$9,250" },
    { project: "Mangrove Protection", credits: 250, retired: 0, value: "$5,688" },
    { project: "Mountain Forest", credits: 750, retired: 300, value: "$12,188" },
  ];

  const handlePurchase = (projectId: number) => {
    console.log(`Purchasing ${creditsToPurchase[0]} credits from project ${projectId}`);
    // Simulate blockchain transaction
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
          <h1 className="text-3xl text-white mb-2">Carbon Credit Marketplace</h1>
          <p className="text-slate-300">Trade verified carbon credits from forest restoration projects</p>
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

      <Tabs defaultValue="marketplace" className="space-y-6">
        <TabsList className="bg-white/10 backdrop-blur-md border-white/20">
          <TabsTrigger value="marketplace" className="text-white data-[state=active]:bg-white/20">
            Marketplace
          </TabsTrigger>
          <TabsTrigger value="portfolio" className="text-white data-[state=active]:bg-white/20">
            Portfolio
          </TabsTrigger>
          <TabsTrigger value="reports" className="text-white data-[state=active]:bg-white/20">
            Impact Reports
          </TabsTrigger>
        </TabsList>

        {/* Marketplace Tab */}
        <TabsContent value="marketplace" className="space-y-6">
          {/* Market Stats */}
          <motion.div
            className="grid md:grid-cols-4 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {[
              { title: "Credits Available", value: "127,543", icon: Leaf, color: "text-emerald-400" },
              { title: "Avg. Price", value: "$19.75", icon: DollarSign, color: "text-yellow-400" },
              { title: "Active Projects", value: "89", icon: MapPin, color: "text-blue-400" },
              { title: "24h Volume", value: "$2.4M", icon: TrendingUp, color: "text-purple-400" }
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

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="bg-white/5 backdrop-blur-md border border-white/10">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-slate-400" />
                    <span className="text-white">Filters:</span>
                  </div>
                  
                  <div className="flex gap-2">
                    {["All Types", "Forest", "Coastal", "Urban"].map((filter, index) => (
                      <Button
                        key={index}
                        variant={index === 0 ? "default" : "outline"}
                        size="sm"
                        className={
                          index === 0
                            ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                            : "bg-white/10 border-white/20 text-white hover:bg-white/20"
                        }
                      >
                        {filter}
                      </Button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-slate-300 text-sm">Price Range:</span>
                    <Input
                      type="number"
                      placeholder="Min"
                      className="w-20 bg-white/10 border-white/20 text-white"
                    />
                    <span className="text-slate-300">-</span>
                    <Input
                      type="number"
                      placeholder="Max"
                      className="w-20 bg-white/10 border-white/20 text-white"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Project Cards */}
          <motion.div
            className="grid lg:grid-cols-2 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {availableProjects.map((project, index) => (
              <motion.div
                key={project.id}
                whileHover={{ scale: 1.01, y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="bg-white/5 backdrop-blur-md border border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden">
                  <div className="relative h-48">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
                        <Award className="w-3 h-3 mr-1" />
                        {project.verificationScore}% Verified
                      </Badge>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <h3 className="text-lg text-white mb-1">{project.name}</h3>
                      <p className="text-slate-300 text-sm flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        {project.location}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                      <div>
                        <p className="text-slate-300">Price per Credit</p>
                        <p className="text-yellow-400 text-lg">${project.price}</p>
                      </div>
                      <div>
                        <p className="text-slate-300">Available</p>
                        <p className="text-white text-lg">{project.creditsAvailable.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-slate-300">CO₂ per Credit</p>
                        <p className="text-emerald-400">{project.co2PerCredit} tons</p>
                      </div>
                      <div>
                        <p className="text-slate-300">Project Type</p>
                        <p className="text-blue-400">{project.projectType}</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="text-white text-sm mb-2 block">
                          Credits to Purchase: {creditsToPurchase[0]}
                        </label>
                        <Slider
                          value={creditsToPurchase}
                          onValueChange={setCreditsToPurchase}
                          max={Math.min(1000, project.creditsAvailable)}
                          min={1}
                          step={1}
                          className="w-full"
                        />
                        <div className="flex justify-between text-xs text-slate-400 mt-1">
                          <span>1</span>
                          <span>Total: ${(creditsToPurchase[0] * project.price).toFixed(2)}</span>
                          <span>{Math.min(1000, project.creditsAvailable)}</span>
                        </div>
                      </div>

                      <Button
                        onClick={() => handlePurchase(project.id)}
                        className="w-full bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white"
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Purchase Credits
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </TabsContent>

        {/* Portfolio Tab */}
        <TabsContent value="portfolio" className="space-y-6">
          <motion.div
            className="grid md:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {[
              { title: "Credits Held", value: "1,500", icon: Wallet, color: "text-emerald-400" },
              { title: "Credits Retired", value: "500", icon: Leaf, color: "text-blue-400" },
              { title: "Portfolio Value", value: "$27,126", icon: DollarSign, color: "text-yellow-400" }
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

          {/* Portfolio Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="bg-white/5 backdrop-blur-md border border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2 text-green-400" />
                  Portfolio Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {portfolioData.map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex-1">
                      <h4 className="text-white mb-1">{item.project}</h4>
                      <div className="text-sm text-slate-300">
                        <span className="text-emerald-400">{item.credits} held</span>
                        {item.retired > 0 && (
                          <span className="text-blue-400 ml-3">{item.retired} retired</span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-yellow-400 text-lg">{item.value}</div>
                      <div className="text-slate-300 text-sm">Current Value</div>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Performance Chart Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="bg-white/5 backdrop-blur-md border border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Portfolio Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-slate-800/50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <TrendingUp className="w-12 h-12 text-slate-500 mx-auto mb-4" />
                    <p className="text-slate-400">Portfolio Performance Chart</p>
                    <p className="text-slate-500 text-sm">Track your carbon credit investments over time</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>

        {/* Impact Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-white/5 backdrop-blur-md border border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <FileText className="w-5 h-5 mr-2 text-blue-400" />
                  Environmental Impact Reports
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Impact Summary */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-6">
                    <h4 className="text-emerald-400 text-lg mb-4">Total Environmental Impact</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-300">CO₂ Offset:</span>
                        <span className="text-white">1,850 tons</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Trees Supported:</span>
                        <span className="text-white">12,847</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Biodiversity Protected:</span>
                        <span className="text-white">247 hectares</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6">
                    <h4 className="text-blue-400 text-lg mb-4">Equivalent Impact</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-300">Cars off road:</span>
                        <span className="text-white">402 annually</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Homes powered:</span>
                        <span className="text-white">156 for 1 year</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Flight offset:</span>
                        <span className="text-white">47 round trips NYC-LA</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Certificate Previews */}
                <div>
                  <h4 className="text-white mb-4">Impact Certificates</h4>
                  <div className="space-y-3">
                    {[
                      { 
                        title: "Q4 2024 Carbon Offset Certificate", 
                        credits: "500 credits retired", 
                        impact: "615 tons CO₂",
                        date: "Dec 2024"
                      },
                      { 
                        title: "Annual Sustainability Report 2024", 
                        credits: "1,500 total credits", 
                        impact: "1,850 tons CO₂",
                        date: "Jan 2025"
                      },
                    ].map((cert, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div className="flex items-center">
                          <FileText className="w-8 h-8 text-blue-400 mr-4" />
                          <div>
                            <h5 className="text-white">{cert.title}</h5>
                            <p className="text-slate-300 text-sm">{cert.credits} • {cert.impact}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-slate-400 text-sm">{cert.date}</span>
                          <Button
                            size="sm"
                            variant="outline"
                            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                          >
                            <Download className="w-4 h-4 mr-1" />
                            Download
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* QR Code for Digital Twin */}
                <div className="bg-white/10 rounded-lg p-6 text-center">
                  <h4 className="text-white mb-4">Live Project Monitoring</h4>
                  <div className="w-32 h-32 bg-white rounded-lg mx-auto mb-4 flex items-center justify-center">
                    <div className="text-black text-xs">QR Code</div>
                  </div>
                  <p className="text-slate-300 text-sm">
                    Scan to view real-time Digital Twin of your supported projects
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
}