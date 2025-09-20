import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Slider } from './ui/slider';
import { Input } from './ui/input';
import HolographicPanel from './shared/HolographicPanel';
import AnimatedCounter from './shared/AnimatedCounter';
import ParticleSystem from './shared/ParticleSystem';
import FloatingActionButton from './shared/FloatingActionButton';
import NotificationSystem from './shared/NotificationSystem';
import { 
  ShoppingCart, 
  LogOut,
  TrendingUp,
  Coins,
  Award,
  FileText,
  Filter,
  Eye,
  Download,
  Wallet,
  BarChart3,
  TreePine,
  Waves,
  Globe2,
  CheckCircle,
  Calendar,
  MapPin,
  Users
} from 'lucide-react';

interface BlueBlockTraderDashboardProps {
  onLogout: () => void;
}

interface CarbonCredit {
  id: number;
  projectName: string;
  community: string;
  location: string;
  type: 'mangrove' | 'coastal' | 'blue-carbon';
  creditsAvailable: number;
  pricePerCredit: number;
  verification: string;
  certificationDate: string;
  co2PerCredit: number;
  vintage: number;
  riskScore: 'low' | 'medium' | 'high';
  additionalBenefits: string[];
  images: string[];
}

export default function BlueBlockTraderDashboard({ onLogout }: BlueBlockTraderDashboardProps) {
  const [selectedCredits, setSelectedCredits] = useState<number[]>([]);
  const [purchaseQuantity, setPurchaseQuantity] = useState<{ [key: number]: number }>({});
  const [filters, setFilters] = useState({
    priceRange: [0, 200],
    location: '',
    type: '',
    riskLevel: ''
  });
  
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'info' as const,
      title: 'New Credits Available',
      message: '1,247 new verified credits from Sundarbans restoration project.',
      duration: 5000
    }
  ]);

  const [portfolioStats, setPortfolioStats] = useState({
    totalCredits: 2847,
    totalSpent: 427050, // INR
    avgPrice: 150,
    co2Offset: 4270.5,
    activeProjects: 12
  });

  const availableCredits: CarbonCredit[] = [
    {
      id: 1,
      projectName: "Sundarbans Mangrove Restoration - Phase 2",
      community: "Coastal Guardians Collective",
      location: "West Bengal, India",
      type: "mangrove",
      creditsAvailable: 1247,
      pricePerCredit: 165,
      verification: "Gold Standard + BlueBlock AI",
      certificationDate: "2024-01-15",
      co2PerCredit: 3.2,
      vintage: 2024,
      riskScore: "low",
      additionalBenefits: ["Biodiversity conservation", "Coastal protection", "Community employment"],
      images: ["sundarbans1.jpg", "sundarbans2.jpg"]
    },
    {
      id: 2,
      projectName: "Kerala Backwater Mangrove Conservation",
      community: "Fisher Women's Self Help Group",
      location: "Kerala, India",
      type: "coastal",
      creditsAvailable: 856,
      pricePerCredit: 142,
      verification: "Verra VCS + BlueBlock AI",
      certificationDate: "2024-01-12",
      co2PerCredit: 2.8,
      vintage: 2024,
      riskScore: "low",
      additionalBenefits: ["Water quality improvement", "Fish habitat restoration"],
      images: ["kerala1.jpg", "kerala2.jpg"]
    },
    {
      id: 3,
      projectName: "Gujarat Coastal Wetland Protection",
      community: "Mangrove Warriors",
      location: "Gujarat, India",
      type: "blue-carbon",
      creditsAvailable: 2103,
      pricePerCredit: 178,
      verification: "Climate Action Reserve + BlueBlock AI",
      certificationDate: "2024-01-10",
      co2PerCredit: 3.8,
      vintage: 2024,
      riskScore: "medium",
      additionalBenefits: ["Storm surge protection", "Carbon sequestration", "Ecotourism potential"],
      images: ["gujarat1.jpg", "gujarat2.jpg"]
    },
    {
      id: 4,
      projectName: "Tamil Nadu Coral-Mangrove Ecosystem",
      community: "Ocean Protectors Union",
      location: "Tamil Nadu, India",
      type: "blue-carbon",
      creditsAvailable: 672,
      pricePerCredit: 195,
      verification: "UNFCCC CDM + BlueBlock AI",
      certificationDate: "2024-01-08",
      co2PerCredit: 4.1,
      vintage: 2024,
      riskScore: "low",
      additionalBenefits: ["Marine biodiversity", "Coral reef protection", "Sustainable fisheries"],
      images: ["tn1.jpg", "tn2.jpg"]
    }
  ];

  const [purchasedCredits] = useState([
    {
      id: 101,
      projectName: "Sundarbans Restoration - Phase 1",
      credits: 500,
      purchasePrice: 150,
      purchaseDate: "2024-01-01",
      co2Offset: 1600,
      status: "active"
    },
    {
      id: 102,
      projectName: "Odisha Coastal Restoration", 
      credits: 300,
      purchasePrice: 145,
      purchaseDate: "2023-12-15",
      co2Offset: 945,
      status: "retired"
    }
  ]);

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const addNotification = (notification: any) => {
    setNotifications(prev => [...prev, { ...notification, id: Date.now().toString() }]);
  };

  const handlePurchase = (creditId: number) => {
    const credit = availableCredits.find(c => c.id === creditId);
    const quantity = purchaseQuantity[creditId] || 0;
    
    if (!credit || quantity <= 0) return;

    const totalCost = quantity * credit.pricePerCredit;
    const co2Offset = quantity * credit.co2PerCredit;

    addNotification({
      type: 'blockchain',
      title: 'Purchase Processing',
      message: `Purchasing ${quantity} credits from ${credit.projectName}...`,
      duration: 3000
    });

    // Simulate blockchain transaction
    setTimeout(() => {
      addNotification({
        type: 'success',
        title: 'Purchase Successful!',
        message: `${quantity} credits purchased for ₹${totalCost.toLocaleString()}. CO₂ offset: ${co2Offset} tons.`,
        duration: 5000
      });

      // Update portfolio stats
      setPortfolioStats(prev => ({
        ...prev,
        totalCredits: prev.totalCredits + quantity,
        totalSpent: prev.totalSpent + totalCost,
        co2Offset: prev.co2Offset + co2Offset
      }));

      // Reset purchase quantity
      setPurchaseQuantity(prev => ({ ...prev, [creditId]: 0 }));
    }, 3000);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-emerald-400 bg-emerald-500/20 border-emerald-500/30';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
      case 'high': return 'text-red-400 bg-red-500/20 border-red-500/30';
      default: return 'text-gray-400 bg-gray-500/20 border-gray-500/30';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'mangrove': return TreePine;
      case 'coastal': return Waves;
      case 'blue-carbon': return Globe2;
      default: return TreePine;
    }
  };

  const filteredCredits = availableCredits.filter(credit => {
    const matchesPrice = credit.pricePerCredit >= filters.priceRange[0] && credit.pricePerCredit <= filters.priceRange[1];
    const matchesLocation = !filters.location || credit.location.toLowerCase().includes(filters.location.toLowerCase());
    const matchesType = !filters.type || credit.type === filters.type;
    const matchesRisk = !filters.riskLevel || credit.riskScore === filters.riskLevel;
    
    return matchesPrice && matchesLocation && matchesType && matchesRisk;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 relative overflow-hidden">
      {/* Particle Systems */}
      <ParticleSystem particleType="energy" count={25} intensity="medium" />
      <ParticleSystem particleType="carbon" count={15} intensity="low" className="opacity-60" />

      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-blue-500/5"
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{
            duration: 18,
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
            className="text-4xl text-white mb-2 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ['0%', '100%', '0%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            Carbon Marketplace
          </motion.h1>
          <p className="text-slate-300">BlueBlock Registry - Corporate Carbon Credit Trading</p>
          
          <div className="flex items-center mt-2">
            <motion.div
              className="w-2 h-2 bg-indigo-400 rounded-full mr-2"
              animate={{
                opacity: [1, 0.3, 1],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
            <span className="text-indigo-400 text-sm">Live Market Data</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Portfolio Mini Panel */}
          <motion.div
            className="bg-white/5 backdrop-blur-md rounded-lg p-4 border border-indigo-500/30"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center gap-4 text-sm">
              <div>
                <p className="text-slate-300">Credits</p>
                <AnimatedCounter value={portfolioStats.totalCredits} color="text-indigo-400" />
              </div>
              <div>
                <p className="text-slate-300">CO₂ Offset</p>
                <AnimatedCounter value={portfolioStats.co2Offset} color="text-emerald-400" suffix=" tons" />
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
        <Tabs defaultValue="marketplace" className="space-y-8">
          <TabsList className="bg-white/10 backdrop-blur-md border border-white/20 p-1">
            <TabsTrigger 
              value="marketplace" 
              className="text-white data-[state=active]:bg-white/20 data-[state=active]:shadow-lg transition-all duration-300"
            >
              <ShoppingCart className="w-4 h-4 mr-2" />
              Marketplace
            </TabsTrigger>
            <TabsTrigger 
              value="portfolio" 
              className="text-white data-[state=active]:bg-white/20 data-[state=active]:shadow-lg transition-all duration-300"
            >
              <Wallet className="w-4 h-4 mr-2" />
              My Portfolio
            </TabsTrigger>
            <TabsTrigger 
              value="reports" 
              className="text-white data-[state=active]:bg-white/20 data-[state=active]:shadow-lg transition-all duration-300"
            >
              <FileText className="w-4 h-4 mr-2" />
              Impact Reports
            </TabsTrigger>
            <TabsTrigger 
              value="analytics" 
              className="text-white data-[state=active]:bg-white/20 data-[state=active]:shadow-lg transition-all duration-300"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Market Analytics
            </TabsTrigger>
          </TabsList>

          {/* Marketplace Tab */}
          <TabsContent value="marketplace" className="space-y-8">
            {/* Market Overview */}
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { title: "Market Price", value: 158, icon: TrendingUp, color: "indigo", prefix: "₹", change: "+5.2%" },
                { title: "Available Credits", value: 47829, icon: Coins, color: "emerald", change: "+1,247 new" },
                { title: "Total Projects", value: 156, icon: TreePine, color: "blue", change: "+12 this month" },
                { title: "Verified CO₂", value: 1247.8, icon: Globe2, color: "purple", suffix: " tons", change: "+89.3 tons" }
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
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                          color={`text-${stat.color}-400`}
                          particleEffect={true}
                        />
                      </div>
                      
                      <p className="text-slate-300 text-xs mb-1">{stat.title}</p>
                      <Badge className={`bg-${stat.color}-500/20 text-${stat.color}-400 border-0 text-xs`}>
                        {stat.change}
                      </Badge>
                    </div>
                  </HolographicPanel>
                </motion.div>
              ))}
            </div>

            {/* Filters */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <HolographicPanel title="Filter Credits" glowColor="blue">
                <div className="grid md:grid-cols-4 gap-6">
                  <div>
                    <label className="text-white mb-2 block text-sm">Price Range (₹)</label>
                    <Slider
                      value={filters.priceRange}
                      onValueChange={(value) => setFilters(prev => ({ ...prev, priceRange: value }))}
                      max={300}
                      step={10}
                      className="mb-2"
                    />
                    <p className="text-slate-300 text-xs">₹{filters.priceRange[0]} - ₹{filters.priceRange[1]}</p>
                  </div>
                  
                  <div>
                    <label className="text-white mb-2 block text-sm">Location</label>
                    <Input
                      value={filters.location}
                      onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
                      placeholder="Enter state/region"
                      className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                    />
                  </div>
                  
                  <div>
                    <label className="text-white mb-2 block text-sm">Project Type</label>
                    <select
                      value={filters.type}
                      onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white"
                    >
                      <option value="">All Types</option>
                      <option value="mangrove">Mangrove</option>
                      <option value="coastal">Coastal</option>
                      <option value="blue-carbon">Blue Carbon</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="text-white mb-2 block text-sm">Risk Level</label>
                    <select
                      value={filters.riskLevel}
                      onChange={(e) => setFilters(prev => ({ ...prev, riskLevel: e.target.value }))}
                      className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white"
                    >
                      <option value="">All Levels</option>
                      <option value="low">Low Risk</option>
                      <option value="medium">Medium Risk</option>
                      <option value="high">High Risk</option>
                    </select>
                  </div>
                </div>
              </HolographicPanel>
            </motion.div>

            {/* Available Credits */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <HolographicPanel title={`Available Carbon Credits (${filteredCredits.length})`} glowColor="emerald">
                <div className="space-y-6">
                  {filteredCredits.map((credit, index) => {
                    const TypeIcon = getTypeIcon(credit.type);
                    const quantity = purchaseQuantity[credit.id] || 0;
                    const totalCost = quantity * credit.pricePerCredit;
                    const totalCO2 = quantity * credit.co2PerCredit;
                    
                    return (
                      <motion.div
                        key={credit.id}
                        className="bg-white/5 rounded-lg p-6 border border-white/10 hover:border-white/30 transition-all duration-300"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.01, y: -2 }}
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex-1">
                            <div className="flex items-center mb-2">
                              <TypeIcon className="w-5 h-5 text-emerald-400 mr-2" />
                              <h3 className="text-lg text-white">{credit.projectName}</h3>
                            </div>
                            <p className="text-slate-300 text-sm">by {credit.community}</p>
                            <p className="text-slate-400 text-xs flex items-center mt-1">
                              <MapPin className="w-3 h-3 mr-1" />
                              {credit.location}
                            </p>
                          </div>
                          
                          <div className="flex gap-2">
                            <Badge className={getRiskColor(credit.riskScore)}>
                              {credit.riskScore} risk
                            </Badge>
                            <Badge className="bg-blue-500/20 text-blue-400 border-0">
                              {credit.type}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="grid md:grid-cols-4 gap-4 mb-6">
                          <div className="bg-emerald-500/10 rounded-lg p-3 text-center">
                            <p className="text-slate-300 text-xs">Available Credits</p>
                            <p className="text-emerald-400 text-lg">{credit.creditsAvailable.toLocaleString()}</p>
                          </div>
                          <div className="bg-indigo-500/10 rounded-lg p-3 text-center">
                            <p className="text-slate-300 text-xs">Price per Credit</p>
                            <p className="text-indigo-400 text-lg">₹{credit.pricePerCredit}</p>
                          </div>
                          <div className="bg-purple-500/10 rounded-lg p-3 text-center">
                            <p className="text-slate-300 text-xs">CO₂ per Credit</p>
                            <p className="text-purple-400 text-lg">{credit.co2PerCredit} tons</p>
                          </div>
                          <div className="bg-blue-500/10 rounded-lg p-3 text-center">
                            <p className="text-slate-300 text-xs">Vintage Year</p>
                            <p className="text-blue-400 text-lg">{credit.vintage}</p>
                          </div>
                        </div>

                        {/* Additional Benefits */}
                        <div className="mb-4">
                          <p className="text-slate-300 text-sm mb-2">Additional Benefits:</p>
                          <div className="flex flex-wrap gap-2">
                            {credit.additionalBenefits.map((benefit, i) => (
                              <Badge key={i} className="bg-cyan-500/20 text-cyan-400 border-0 text-xs">
                                {benefit}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Verification Info */}
                        <div className="mb-6 p-3 bg-emerald-500/10 rounded-lg">
                          <p className="text-emerald-400 text-sm mb-1 flex items-center">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Verification: {credit.verification}
                          </p>
                          <p className="text-slate-300 text-xs">
                            Certified: {new Date(credit.certificationDate).toLocaleDateString()}
                          </p>
                        </div>

                        {/* Purchase Section */}
                        <div className="border-t border-white/10 pt-4">
                          <div className="flex items-center gap-4">
                            <div className="flex-1">
                              <label className="text-white text-sm mb-2 block">Quantity to Purchase</label>
                              <Input
                                type="number"
                                value={quantity}
                                onChange={(e) => setPurchaseQuantity(prev => ({ 
                                  ...prev, 
                                  [credit.id]: Math.min(parseInt(e.target.value) || 0, credit.creditsAvailable)
                                }))}
                                max={credit.creditsAvailable}
                                placeholder="Enter quantity"
                                className="bg-white/10 border-white/20 text-white placeholder:text-slate-400"
                              />
                            </div>
                            
                            <div className="text-right">
                              <p className="text-slate-300 text-sm">Total Cost</p>
                              <p className="text-indigo-400 text-lg">₹{totalCost.toLocaleString()}</p>
                              {quantity > 0 && (
                                <p className="text-emerald-400 text-xs">
                                  CO₂ Offset: {totalCO2.toFixed(1)} tons
                                </p>
                              )}
                            </div>
                            
                            <Button
                              onClick={() => handlePurchase(credit.id)}
                              disabled={quantity <= 0}
                              className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white px-6"
                            >
                              <ShoppingCart className="w-4 h-4 mr-2" />
                              Purchase
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </HolographicPanel>
            </motion.div>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio" className="space-y-6">
            {/* Portfolio Overview */}
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { title: "Total Credits", value: portfolioStats.totalCredits, icon: Coins, color: "purple" },
                { title: "Total Investment", value: portfolioStats.totalSpent, icon: TrendingUp, color: "blue", prefix: "₹" },
                { title: "Avg Price", value: portfolioStats.avgPrice, icon: BarChart3, color: "indigo", prefix: "₹" },
                { title: "CO₂ Offset", value: portfolioStats.co2Offset, icon: Globe2, color: "emerald", suffix: " tons" }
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
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.05, 1],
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
                          prefix={stat.prefix}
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

            {/* Portfolio Holdings */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <HolographicPanel title="Portfolio Holdings" glowColor="purple">
                <div className="space-y-4">
                  {purchasedCredits.map((holding, index) => (
                    <motion.div
                      key={holding.id}
                      className="p-4 bg-white/5 rounded-lg border border-white/10 hover:border-white/30 transition-colors"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="text-white text-lg">{holding.projectName}</h4>
                          <p className="text-slate-300 text-sm">
                            Purchased: {new Date(holding.purchaseDate).toLocaleDateString()}
                          </p>
                        </div>
                        <Badge className={`${
                          holding.status === 'active' 
                            ? 'bg-emerald-500/20 text-emerald-400' 
                            : 'bg-red-500/20 text-red-400'
                        } border-0`}>
                          {holding.status}
                        </Badge>
                      </div>
                      
                      <div className="grid md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-slate-300">Credits Owned</p>
                          <p className="text-white text-lg">{holding.credits}</p>
                        </div>
                        <div>
                          <p className="text-slate-300">Purchase Price</p>
                          <p className="text-purple-400 text-lg">₹{holding.purchasePrice}</p>
                        </div>
                        <div>
                          <p className="text-slate-300">Total Investment</p>
                          <p className="text-blue-400 text-lg">₹{(holding.credits * holding.purchasePrice).toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-slate-300">CO₂ Offset</p>
                          <p className="text-emerald-400 text-lg">{holding.co2Offset} tons</p>
                        </div>
                      </div>

                      {holding.status === 'active' && (
                        <div className="mt-4 pt-3 border-t border-white/10">
                          <Button
                            size="sm"
                            variant="outline"
                            className="bg-red-500/20 border-red-500/30 text-red-400 hover:bg-red-500/30"
                          >
                            Retire Credits
                          </Button>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </HolographicPanel>
            </motion.div>
          </TabsContent>

          {/* Impact Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <HolographicPanel title="ESG Impact Reports" glowColor="green">
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Environmental Impact */}
                  <div>
                    <h4 className="text-white text-lg mb-4">Environmental Impact</h4>
                    <div className="space-y-4">
                      <div className="bg-emerald-500/10 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <Globe2 className="w-6 h-6 text-emerald-400 mr-3" />
                          <h5 className="text-emerald-400">Carbon Sequestration</h5>
                        </div>
                        <p className="text-white text-2xl">{portfolioStats.co2Offset} tons CO₂</p>
                        <p className="text-slate-300 text-sm">Equivalent to removing 926 cars from roads for 1 year</p>
                      </div>
                      
                      <div className="bg-blue-500/10 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <Waves className="w-6 h-6 text-blue-400 mr-3" />
                          <h5 className="text-blue-400">Coastal Protection</h5>
                        </div>
                        <p className="text-white text-2xl">47.3 km</p>
                        <p className="text-slate-300 text-sm">Coastline protected from storm surges</p>
                      </div>
                      
                      <div className="bg-purple-500/10 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <TreePine className="w-6 h-6 text-purple-400 mr-3" />
                          <h5 className="text-purple-400">Biodiversity</h5>
                        </div>
                        <p className="text-white text-2xl">89 species</p>
                        <p className="text-slate-300 text-sm">Protected through habitat restoration</p>
                      </div>
                    </div>
                  </div>

                  {/* Social Impact */}
                  <div>
                    <h4 className="text-white text-lg mb-4">Social Impact</h4>
                    <div className="space-y-4">
                      <div className="bg-cyan-500/10 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <Users className="w-6 h-6 text-cyan-400 mr-3" />
                          <h5 className="text-cyan-400">Community Benefit</h5>
                        </div>
                        <p className="text-white text-2xl">1,247 families</p>
                        <p className="text-slate-300 text-sm">Direct income from restoration projects</p>
                      </div>
                      
                      <div className="bg-yellow-500/10 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <Award className="w-6 h-6 text-yellow-400 mr-3" />
                          <h5 className="text-yellow-400">Skill Development</h5>
                        </div>
                        <p className="text-white text-2xl">456 people</p>
                        <p className="text-slate-300 text-sm">Trained in sustainable practices</p>
                      </div>
                      
                      <div className="bg-pink-500/10 rounded-lg p-4">
                        <div className="flex items-center mb-2">
                          <TrendingUp className="w-6 h-6 text-pink-400 mr-3" />
                          <h5 className="text-pink-400">Economic Growth</h5>
                        </div>
                        <p className="text-white text-2xl">₹89.4 lakhs</p>
                        <p className="text-slate-300 text-sm">Generated in rural coastal areas</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <Button className="bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white">
                    <Download className="w-4 h-4 mr-2" />
                    Download Full ESG Report
                  </Button>
                </div>
              </HolographicPanel>
            </motion.div>
          </TabsContent>

          {/* Market Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-8">
              <HolographicPanel title="Price Trends" glowColor="blue">
                <div className="space-y-4">
                  <div className="h-32 bg-blue-500/10 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <TrendingUp className="w-12 h-12 text-blue-400 mx-auto mb-2" />
                      <p className="text-slate-400 text-sm">Price Chart</p>
                      <p className="text-blue-400">+8.5% this month</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Current Avg Price</span>
                      <span className="text-white">₹158</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">30-day High</span>
                      <span className="text-emerald-400">₹195</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">30-day Low</span>
                      <span className="text-red-400">₹142</span>
                    </div>
                  </div>
                </div>
              </HolographicPanel>

              <HolographicPanel title="Supply & Demand" glowColor="purple">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-emerald-500/10 rounded-lg p-3 text-center">
                      <p className="text-emerald-400 text-xl">47,829</p>
                      <p className="text-slate-300 text-xs">Available Supply</p>
                    </div>
                    <div className="bg-blue-500/10 rounded-lg p-3 text-center">
                      <p className="text-blue-400 text-xl">23,456</p>
                      <p className="text-slate-300 text-xs">Monthly Demand</p>
                    </div>
                  </div>
                  
                  <div className="text-sm">
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-300">Supply/Demand Ratio</span>
                      <span className="text-yellow-400">2.04:1</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Market Status</span>
                      <span className="text-emerald-400">Healthy Supply</span>
                    </div>
                  </div>
                </div>
              </HolographicPanel>

              <HolographicPanel title="Market Participants" glowColor="indigo">
                <div className="space-y-4">
                  <div className="space-y-3 text-sm">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-300">Active Buyers</span>
                        <span className="text-indigo-400">89 companies</span>
                      </div>
                      <div className="flex justify-between mb-1">
                        <span className="text-slate-300">Project Communities</span>
                        <span className="text-emerald-400">156 groups</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Total Trade Volume</span>
                        <span className="text-purple-400">₹6.85 Cr</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-indigo-500/10 rounded-lg p-3">
                    <p className="text-indigo-400 text-sm mb-1">Top Buyer Sectors:</p>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-300">Manufacturing</span>
                        <span className="text-white">34%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Tech/IT</span>
                        <span className="text-white">28%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-300">Finance</span>
                        <span className="text-white">23%</span>
                      </div>
                    </div>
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
          icon={Eye}
          onClick={() => addNotification({
            type: 'info',
            title: 'Market Watch',
            message: 'Price alerts and market updates activated.',
            duration: 3000
          })}
          tooltip="Market Watch"
          color="from-indigo-500 to-purple-500"
        />
        
        <FloatingActionButton
          icon={Calendar}
          onClick={() => addNotification({
            type: 'info',
            title: 'Schedule Demo',
            message: 'Book a meeting with our carbon experts.',
            duration: 3000
          })}
          tooltip="Schedule Demo"
          color="from-purple-500 to-pink-500"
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