import { motion } from 'framer-motion';
import { Users, Award, BookOpen, Code } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: Users, label: 'Students', value: '1,200+' },
    { icon: Award, label: 'Awards', value: '50+' },
    { icon: BookOpen, label: 'Courses', value: '100+' },
    { icon: Code, label: 'Research Projects', value: '30+' },
  ];

  return (
    <div className="min-h-screen pt-24">
      <div className="container mx-auto px-4">
        {/* Department Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <h1 className="text-4xl font-bold mb-6">About Our Department</h1>
          <p className="text-lg text-muted-foreground">
            Founded in 1985, our Computer Science Department has been at the forefront
            of technological innovation and academic excellence. We are committed to
            preparing the next generation of technology leaders through cutting-edge
            research and comprehensive education.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 bg-card rounded-lg border text-center"
            >
              <stat.icon className="w-8 h-8 mx-auto mb-4 text-primary" />
              <div className="text-3xl font-bold mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-8 bg-card rounded-lg border"
          >
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-muted-foreground">
              To educate and inspire the next generation of computer scientists and
              technology leaders through innovative teaching, cutting-edge research,
              and meaningful industry partnerships.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-8 bg-card rounded-lg border"
          >
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-muted-foreground">
              To be a globally recognized center of excellence in computer science
              education and research, driving technological innovation and societal
              impact.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}