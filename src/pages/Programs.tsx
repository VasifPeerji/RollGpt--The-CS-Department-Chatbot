import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Laptop, Database, Cloud, Shield, Brain, Notebook, ArrowRight, Users, Building, Trophy, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export const programs = [
  {
    id: 'bscs',
    title: 'Bachelor of Science in Computer Science',
    icon: Laptop,
    description: 'A comprehensive program covering fundamental concepts and practical applications in computer science.',
    duration: '4 years',
    credits: 120,
    specializations: ['Software Engineering', 'AI & Machine Learning', 'Cybersecurity'],
    careers: ['Software Developer', 'Systems Analyst', 'Data Scientist'],
    companies: ['Google', 'Microsoft', 'Amazon', 'Apple'],
    averageSalary: '$85,000',
    enrolledStudents: 450,
    placementRate: '95%',
  },
  {
    id: 'msds',
    title: 'Master of Science in Data Science',
    icon: Database,
    description: 'Advanced study in data analytics, machine learning, and statistical computing.',
    duration: '2 years',
    credits: 60,
    specializations: ['Big Data Analytics', 'Business Intelligence', 'Data Engineering'],
    careers: ['Data Scientist', 'ML Engineer', 'Analytics Manager'],
    companies: ['Facebook', 'Netflix', 'IBM', 'Oracle'],
    averageSalary: '$115,000',
    enrolledStudents: 120,
    placementRate: '98%',
  },
  {
    id: 'mscc',
    title: 'Master of Science in Cloud Computing',
    icon: Cloud,
    description: 'Specialized program focusing on cloud architecture, services, and deployment.',
    duration: '2 years',
    credits: 60,
    specializations: ['Cloud Architecture', 'DevOps', 'Distributed Systems'],
    careers: ['Cloud Architect', 'DevOps Engineer', 'Solutions Architect'],
    companies: ['AWS', 'Microsoft Azure', 'Google Cloud', 'Salesforce'],
    averageSalary: '$125,000',
    enrolledStudents: 85,
    placementRate: '96%',
  },
  {
    id: 'mscs',
    title: 'Master of Science in Cybersecurity',
    icon: Shield,
    description: 'Advanced program in network security, cryptography, and security management.',
    duration: '2 years',
    credits: 60,
    specializations: ['Network Security', 'Digital Forensics', 'Security Management'],
    careers: ['Security Engineer', 'Penetration Tester', 'Security Analyst'],
    companies: ['Cisco', 'Palo Alto Networks', 'FireEye', 'CrowdStrike'],
    averageSalary: '$110,000',
    enrolledStudents: 95,
    placementRate: '94%',
  },
  {
    id: 'phdai',
    title: 'Master of Science in Artificial Intelligence',
    icon: Brain,
    description: 'Research-focused program in advanced AI, machine learning, and cognitive computing.',
    duration: '2 years',
    credits: 90,
    specializations: ['Deep Learning', 'Natural Language Processing', 'Computer Vision'],
    careers: ['Research Scientist', 'AI Researcher', 'Professor'],
    companies: ['Microsoft', 'OpenAI', 'Nvidia', 'Google'],
    averageSalary: '$135,000',
    enrolledStudents: 25,
    placementRate: '92%',
  },
  {
    id: 'phdr',
    title: 'PhD in Robotics',
    icon: Notebook,
    description: 'Cutting-edge research in robotics, automation, and intelligent systems.',
    duration: '4-5 years',
    credits: 90,
    specializations: ['Autonomous Systems', 'Human-Robot Interaction', 'Industrial Automation'],
    careers: ['Robotics Engineer', 'Research Scientist', 'Automation Expert'],
    companies: ['Boston Dynamics', 'Tesla', 'NASA', 'Industrial Leaders'],
    averageSalary: '$130,000',
    enrolledStudents: 20,
    placementRate: '90%',
  },
];

export default function Programs() {
  return (
    <div className="min-h-screen pt-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <h1 className="text-4xl font-bold mb-6">Academic Programs</h1>
          <p className="text-lg text-muted-foreground">
            Explore our diverse range of programs designed to prepare you for success
            in the ever-evolving field of computer science and technology.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative group"
            >
              <Link to={`/programs/${program.id}`}>
                <Card className="h-full transition-all duration-300 hover:shadow-xl hover:border-primary/50">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <program.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-2xl mb-2">{program.title}</CardTitle>
                    <CardDescription>{program.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <GraduationCap className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{program.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{program.enrolledStudents} students enrolled</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {program.specializations.map((spec, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {spec}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full group-hover:bg-primary">
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </CardFooter>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}