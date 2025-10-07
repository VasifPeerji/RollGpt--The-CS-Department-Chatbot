import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, Stars, Float } from '@react-three/drei';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Code, Brain, Laptop, Users } from 'lucide-react';

function AnimatedSphere() {
  return (
    <Float
      speed={4} 
      rotationIntensity={1} 
      floatIntensity={2}
    >
      <Sphere args={[1, 32, 32]}>
        <meshStandardMaterial
          color="#4338ca"
          wireframe
          roughness={0.5}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
}

const features = [
  {
    icon: Code,
    title: "Cutting-edge Curriculum",
    description: "Learn the latest technologies and programming paradigms",
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description: "Specialized tracks in artificial intelligence and data science",
  },
  {
    icon: Laptop,
    title: "Hands-on Projects",
    description: "Build real-world applications with industry partners",
  },
  {
    icon: Users,
    title: "Collaborative Learning",
    description: "Work in teams and build your professional network",
  },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Software Engineer at Google",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
    quote: "The CS program prepared me exceptionally well for my career in tech.",
  },
  {
    name: "Michael Chen",
    role: "AI Researcher",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
    quote: "The advanced AI courses gave me the foundation I needed for my research.",
  },
  {
    name: "Emily Rodriguez",
    role: "Tech Startup Founder",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
    quote: "The entrepreneurship focus helped me launch my successful startup.",
  },
];

const stats = [
  { label: "Graduates", value: "5000+" },
  { label: "Industry Partners", value: "100+" },
  { label: "Research Papers", value: "250+" },
  { label: "Success Rate", value: "95%" },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section with 3D Animation */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 5] }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <directionalLight position={[0, 0, 5]} intensity={1} />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            <AnimatedSphere />
            <OrbitControls enableZoom={true} autoRotate autoRotateSpeed={1} />
          </Canvas>
        </div>

        <div className="relative z-10 h-full flex items-center">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                Shape the Future with Computer Science
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Join our cutting-edge programs and become part of the next generation
                of technology innovators and leaders.
              </p>
              <div className="flex gap-4">
                <Button size="lg" className="bg-gradient-to-r from-blue-500 to-purple-500">
                  Apply Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-bold text-center mb-12"
          >
            Why Choose Our Program?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="p-6 rounded-lg bg-card border hover:shadow-lg transition-all"
              >
                <feature.icon className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-3xl font-bold text-center mb-12"
          >
            What Our Alumni Say
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="p-6">
                  <div className="flex items-center mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full mr-4"
                    />
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-3xl font-bold mb-6">Ready to Start Your Journey?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join our program and become part of a community dedicated to pushing
              the boundaries of technology and innovation.
            </p>
            <Button size="lg" className="bg-gradient-to-r from-blue-500 to-purple-500">
              Apply Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}