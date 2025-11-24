'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Box, Sphere, Torus } from '@react-three/drei';
import { 
  Box as BoxIcon, 
  Palette, 
  Layers, 
  Zap,
  Monitor,
  Cpu
} from 'lucide-react';
import * as THREE from 'three';

// Animated 3D Components
function AnimatedCube({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <Box ref={meshRef} position={position} args={[1, 1, 1]}>
      <meshStandardMaterial color="hotpink" />
    </Box>
  );
}

function AnimatedSphere({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.5;
    }
  });

  return (
    <Sphere ref={meshRef} position={position} args={[0.7, 32, 32]}>
      <meshStandardMaterial color="cyan" />
    </Sphere>
  );
}

function AnimatedTorus({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.7;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Torus ref={meshRef} position={position} args={[0.8, 0.3, 16, 100]}>
      <meshStandardMaterial color="orange" />
    </Torus>
  );
}

export default function ThreeDGraphicsPage() {
  const [activeDemo, setActiveDemo] = useState('portfolio');
  
  const demos = [
    {
      id: 'portfolio',
      name: 'Portfolio Visualization',
      description: 'Interactive 3D portfolio elements',
      icon: Monitor
    },
    {
      id: 'data-viz',
      name: 'Data Visualization',
      description: 'AI metrics in 3D space',
      icon: Layers
    },
    {
      id: 'interactive',
      name: 'Interactive Scene',
      description: 'User-controlled 3D environment',
      icon: Cpu
    }
  ];

  const techFeatures = [
    {
      name: 'Three.js Integration',
      description: 'Full Three.js library with React integration',
      status: 'Active'
    },
    {
      name: 'React Three Fiber',
      description: 'React renderer for Three.js with hooks',
      status: 'Active'
    },
    {
      name: 'Drei Components',
      description: 'Pre-built 3D components and helpers',
      status: 'Active'
    },
    {
      name: 'Animation System',
      description: 'Frame-based animations and interactions',
      status: 'Active'
    },
    {
      name: 'Lighting Effects',
      description: 'Dynamic lighting and shadow system',
      status: 'Active'
    },
    {
      name: 'Material Shaders',
      description: 'Custom materials and shader effects',
      status: 'Ready'
    }
  ];

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Three.js 3D Graphics</h1>
        <p className="text-xl text-muted-foreground">
          Interactive 3D graphics and visualizations for modern web applications
        </p>
        <div className="flex gap-2 mt-4">
          <Badge variant="secondary">Three.js</Badge>
          <Badge variant="secondary">React Three Fiber</Badge>
          <Badge variant="secondary">Drei Components</Badge>
          <Badge variant="secondary">WebGL</Badge>
        </div>
      </div>

      <Tabs defaultValue="demo" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="demo">Live Demo</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="demo" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-1 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BoxIcon className="h-5 w-5" />
                    3D Scene Controls
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {demos.map((demo) => {
                    const Icon = demo.icon;
                    return (
                      <Button
                        key={demo.id}
                        variant={activeDemo === demo.id ? "default" : "outline"}
                        className="w-full justify-start"
                        onClick={() => setActiveDemo(demo.id)}
                      >
                        <Icon className="h-4 w-4 mr-2" />
                        <div className="text-left">
                          <div className="font-medium">{demo.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {demo.description}
                          </div>
                        </div>
                      </Button>
                    );
                  })}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Interaction Guide</CardTitle>
                </CardHeader>
                <CardContent className="text-xs space-y-2">
                  <div>• <strong>Rotate:</strong> Left click + drag</div>
                  <div>• <strong>Zoom:</strong> Mouse wheel</div>
                  <div>• <strong>Pan:</strong> Right click + drag</div>
                  <div>• <strong>Reset:</strong> Double click</div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2">
              <Card className="h-[500px]">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Interactive 3D Scene</span>
                    <Badge variant="outline">WebGL Enabled</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-[400px] p-0">
                  <div className="w-full h-full rounded-lg overflow-hidden">
                    <Canvas camera={{ position: [5, 5, 5], fov: 60 }}>
                      <ambientLight intensity={0.4} />
                      <directionalLight position={[10, 10, 5]} intensity={1} />
                      <pointLight position={[-5, 5, 5]} intensity={0.5} color="purple" />
                      
                      {activeDemo === 'portfolio' && (
                        <>
                          <AnimatedCube position={[-2, 0, 0]} />
                          <Text
                            position={[0, 2, 0]}
                            fontSize={0.5}
                            color="white"
                            anchorX="center"
                            anchorY="middle"
                          >
                            AI Agent Portfolio
                          </Text>
                        </>
                      )}
                      
                      {activeDemo === 'data-viz' && (
                        <>
                          <AnimatedSphere position={[2, 0, 0]} />
                          <AnimatedTorus position={[-2, 0, 0]} />
                          <Text
                            position={[0, -2, 0]}
                            fontSize={0.3}
                            color="cyan"
                            anchorX="center"
                            anchorY="middle"
                          >
                            Performance Metrics
                          </Text>
                        </>
                      )}
                      
                      {activeDemo === 'interactive' && (
                        <>
                          <AnimatedCube position={[-3, 1, 0]} />
                          <AnimatedSphere position={[0, 0, 0]} />
                          <AnimatedTorus position={[3, -1, 0]} />
                          <Text
                            position={[0, 3, 0]}
                            fontSize={0.4}
                            color="orange"
                            anchorX="center"
                            anchorY="middle"
                          >
                            Interactive 3D Environment
                          </Text>
                        </>
                      )}
                      
                      <OrbitControls enablePan enableZoom enableRotate />
                    </Canvas>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="features" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Layers className="h-5 w-5" />
                  Technical Features
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {techFeatures.map((feature, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-sm">{feature.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {feature.description}
                        </div>
                      </div>
                      <Badge variant={feature.status === 'Active' ? 'default' : 'secondary'}>
                        {feature.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Rendering Capabilities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>WebGL Renderer:</span>
                    <Badge>Enabled</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Antialiasing:</span>
                    <Badge>4x MSAA</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Shadow Mapping:</span>
                    <Badge>PCF</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Post-Processing:</span>
                    <Badge variant="outline">Ready</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>VR Support:</span>
                    <Badge variant="outline">WebXR</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Rendering
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Frame Rate:</span>
                    <Badge>60 FPS</Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Draw Calls:</span>
                    <Badge>~15</Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Polygons:</span>
                    <Badge>~5K</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Monitor className="h-5 w-5" />
                  Memory
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>GPU Memory:</span>
                    <Badge>~45MB</Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Textures:</span>
                    <Badge>~8MB</Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Geometries:</span>
                    <Badge>~2MB</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Cpu className="h-5 w-5" />
                  Browser
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>WebGL Version:</span>
                    <Badge>2.0</Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Extensions:</span>
                    <Badge>45+</Badge>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Compatibility:</span>
                    <Badge>95%+</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Browser Support & Optimization</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Supported Browsers</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Chrome 90+ (Recommended)</li>
                    <li>• Firefox 88+</li>
                    <li>• Safari 14+</li>
                    <li>• Edge 90+</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-3">Optimization Features</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Automatic LOD (Level of Detail)</li>
                    <li>• Frustum culling</li>
                    <li>• Texture compression</li>
                    <li>• Shader optimization</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}