import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { MapPin, Satellite, Drone, TrendingUp, Zap, TreePine, Waves } from 'lucide-react';

interface Project {
  id: number;
  name: string;
  location: { x: number; y: number };
  type: 'forest' | 'coastal' | 'urban';
  status: 'active' | 'pending' | 'verified';
  trees: number;
  co2: number;
  progress: number;
}

interface DigitalTwinMapProps {
  projects?: Project[];
  className?: string;
  interactive?: boolean;
  showLayers?: boolean;
}

const defaultProjects: Project[] = [
  {
    id: 1,
    name: "Rainforest Restoration Alpha",
    location: { x: 25, y: 35 },
    type: "forest",
    status: "verified",
    trees: 2847,
    co2: 156.3,
    progress: 94
  },
  {
    id: 2,
    name: "Coastal Mangrove Protection",
    location: { x: 70, y: 60 },
    type: "coastal", 
    status: "active",
    trees: 1563,
    co2: 89.2,
    progress: 78
  },
  {
    id: 3,
    name: "Urban Green Corridor",
    location: { x: 45, y: 25 },
    type: "urban",
    status: "pending",
    trees: 987,
    co2: 45.7,
    progress: 62
  },
  {
    id: 4,
    name: "Mountain Reforestation",
    location: { x: 80, y: 40 },
    type: "forest",
    status: "verified",
    trees: 3921,
    co2: 203.8,
    progress: 88
  }
];

export default function DigitalTwinMap({ 
  projects = defaultProjects, 
  className = '', 
  interactive = true,
  showLayers = true 
}: DigitalTwinMapProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeLayer, setActiveLayer] = useState<'satellite' | 'drone' | 'projection'>('satellite');
  const mapRef = useRef<HTMLDivElement>(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(0);
  const rotateY = useSpring(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!interactive || !mapRef.current) return;
    
    const rect = mapRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const x = (e.clientX - centerX) / rect.width;
    const y = (e.clientY - centerY) / rect.height;
    
    rotateX.set(y * 5);
    rotateY.set(x * 5);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const getProjectIcon = (type: string) => {
    switch (type) {
      case 'forest': return TreePine;
      case 'coastal': return Waves;
      case 'urban': return MapPin;
      default: return TreePine;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'bg-emerald-500';
      case 'active': return 'bg-blue-500';
      case 'pending': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className={`relative ${className}`}>
      <Card className="bg-white/5 backdrop-blur-md border border-white/10 overflow-hidden">
        <CardHeader>
          <CardTitle className="text-white flex items-center justify-between">
            <span className="flex items-center">
              <Satellite className="w-5 h-5 mr-2 text-blue-400" />
              Digital Twin Map
            </span>
            {showLayers && (
              <div className="flex gap-2">
                {[
                  { key: 'satellite', label: 'Satellite', icon: Satellite },
                  { key: 'drone', label: 'Drone', icon: Drone },
                  { key: 'projection', label: 'Growth', icon: TrendingUp }
                ].map(({ key, label, icon: Icon }) => (
                  <Button
                    key={key}
                    variant={activeLayer === key ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveLayer(key as any)}
                    className={
                      activeLayer === key
                        ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                        : "bg-white/10 border-white/20 text-white hover:bg-white/20"
                    }
                  >
                    <Icon className="w-3 h-3 mr-1" />
                    {label}
                  </Button>
                ))}
              </div>
            )}
          </CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          <motion.div
            ref={mapRef}
            className="relative h-96 overflow-hidden cursor-pointer"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Base Map */}
            <div className="absolute inset-0">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1714414828900-650eab1251eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBjYW5vcHklMjBhZXJpYWx8ZW58MXx8fHwxNzU4MDE5NzE0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Digital twin map"
                className="w-full h-full object-cover"
              />
              
              {/* Layer overlays */}
              <div className={`absolute inset-0 transition-opacity duration-500 ${
                activeLayer === 'satellite' ? 'opacity-0' : 
                activeLayer === 'drone' ? 'bg-blue-900/30' : 'bg-emerald-900/30'
              }`} />
            </div>

            {/* Scan lines effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent h-1"
              animate={{ y: [0, 384, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />

            {/* Project markers */}
            {projects.map((project, index) => {
              const Icon = getProjectIcon(project.type);
              
              return (
                <motion.div
                  key={project.id}
                  className="absolute cursor-pointer group"
                  style={{
                    left: `${project.location.x}%`,
                    top: `${project.location.y}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.2, type: "spring" }}
                  whileHover={{ scale: 1.2, z: 10 }}
                  onClick={() => setSelectedProject(project)}
                >
                  {/* Pulse effect */}
                  <motion.div
                    className={`absolute inset-0 rounded-full ${getStatusColor(project.status)} opacity-30`}
                    animate={{
                      scale: [1, 2, 1],
                      opacity: [0.3, 0, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.5,
                    }}
                  />
                  
                  {/* Marker */}
                  <div className={`w-6 h-6 rounded-full ${getStatusColor(project.status)} flex items-center justify-center shadow-lg border-2 border-white/50`}>
                    <Icon className="w-3 h-3 text-white" />
                  </div>
                  
                  {/* Growth animation */}
                  {project.status === 'verified' && (
                    <motion.div
                      className="absolute -top-2 -right-2 w-3 h-3 bg-emerald-400 rounded-full"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [1, 0.5, 1],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                      }}
                    />
                  )}
                </motion.div>
              );
            })}

            {/* Carbon flow visualization */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {projects.map((project, index) => (
                <motion.circle
                  key={`flow-${project.id}`}
                  cx={`${project.location.x}%`}
                  cy={`${project.location.y}%`}
                  r="2"
                  fill="rgb(52 211 153)"
                  opacity="0.6"
                  initial={{ r: 0 }}
                  animate={{ r: [2, 20, 2] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.8,
                  }}
                />
              ))}
            </svg>

            {/* Grid overlay */}
            <div className="absolute inset-0 opacity-20">
              <div className="grid grid-cols-8 grid-rows-6 h-full w-full">
                {Array.from({ length: 48 }).map((_, i) => (
                  <div key={i} className="border border-cyan-400/20" />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Project details popup */}
          {selectedProject && (
            <motion.div
              className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md rounded-lg p-4 border border-cyan-400/30"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="text-white text-lg">{selectedProject.name}</h4>
                  <Badge className={`${getStatusColor(selectedProject.status)}/20 text-white border-0 mt-1`}>
                    {selectedProject.status}
                  </Badge>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedProject(null)}
                  className="text-white hover:bg-white/20"
                >
                  ×
                </Button>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-slate-300">Trees</p>
                  <p className="text-emerald-400">{selectedProject.trees.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-slate-300">CO₂ Offset</p>
                  <p className="text-blue-400">{selectedProject.co2} tons</p>
                </div>
                <div>
                  <p className="text-slate-300">Progress</p>
                  <p className="text-purple-400">{selectedProject.progress}%</p>
                </div>
              </div>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}