import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { programs } from './Programs';
import {
  Users,
  Building,
  Trophy,
  GraduationCap,
  BookOpen,
  Briefcase,
  DollarSign,
  CheckCircle,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const faculty = {
  bscs: [
    {
      name: 'Dr. Sarah Johnson',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
      qualification: 'PhD in Computer Science, MIT',
      subject: 'Advanced Algorithms',
      experience: '15 years',
      research: 'Algorithm Design, Complexity Theory',
    },
    {
      name: 'Dr. Michael Chen',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
      qualification: 'PhD in Computer Science, Stanford',
      subject: 'Machine Learning',
      experience: '12 years',
      research: 'AI, Deep Learning',
    },
  ],
  msds: [
    {
      name: 'Dr. Emily Rodriguez',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
      qualification: 'PhD in Data Science, Berkeley',
      subject: 'Big Data Analytics',
      experience: '10 years',
      research: 'Data Mining, Machine Learning',
    },
  ],
  // Add more faculty for other programs...
};

const syllabus = {
  bscs: [
    {
      semester: 1,
      courses: [
        'Introduction to Programming',
        'Discrete Mathematics',
        'Computer Organization',
        'Calculus I',
      ],
    },
    {
      semester: 2,
      courses: [
        'Data Structures',
        'Object-Oriented Programming',
        'Linear Algebra',
        'Digital Logic Design',
      ],
    },
    {
      semester: 3,
      courses: [
        'Introduction to Programming',
        'Discrete Mathematics',
        'Computer Organization',
        'Calculus I',
      ],
    },
    {
      semester: 4,
      courses: [
        'Data Structures',
        'Object-Oriented Programming',
        'Linear Algebra',
        'Digital Logic Design',
      ],
    },
    // Add more semesters...
  ],
  // Add syllabi for other programs...
};

export default function ProgramDetails() {
  const { id } = useParams();
  const program = programs.find(p => p.id === id);

  if (!program) {
    return <div>Program not found</div>;
  }

  const programFaculty = faculty[id as keyof typeof faculty] || [];
  const programSyllabus = syllabus[id as keyof typeof syllabus] || [];

  return (
    <div className="min-h-screen pt-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <program.icon className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold mb-6">{program.title}</h1>
          <p className="text-lg text-muted-foreground mb-8">{program.description}</p>
          <div className="flex flex-wrap justify-center gap-4">
            {program.specializations.map((spec, i) => (
              <Badge key={i} variant="secondary" className="text-sm">
                {spec}
              </Badge>
            ))}
          </div>
        </motion.div>

        {/* Program Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <Users className="w-8 h-8 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Students Enrolled</p>
                  <p className="text-2xl font-bold">{program.enrolledStudents}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <Trophy className="w-8 h-8 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Placement Rate</p>
                  <p className="text-2xl font-bold">{program.placementRate}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <DollarSign className="w-8 h-8 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Average Salary</p>
                  <p className="text-2xl font-bold">{program.averageSalary}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <GraduationCap className="w-8 h-8 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="text-2xl font-bold">{program.duration}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Syllabus */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-8">Program Syllabus</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {programSyllabus.map((sem, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>Semester {sem.semester}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {sem.courses.map((course, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        <span>{course}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Career Paths */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-8">Career Opportunities</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5" />
                  Career Paths
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {program.careers.map((career, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span>{career}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="w-5 h-5" />
                  Top Employers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {program.companies.map((company, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span>{company}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* Faculty */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-8">Faculty Members</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programFaculty.map((faculty, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="text-center mb-4">
                    <img
                      src={faculty.image}
                      alt={faculty.name}
                      className="w-24 h-24 rounded-full mx-auto mb-4"
                    />
                    <h3 className="text-xl font-semibold">{faculty.name}</h3>
                    <p className="text-sm text-muted-foreground">{faculty.qualification}</p>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p><strong>Subject:</strong> {faculty.subject}</p>
                    <p><strong>Experience:</strong> {faculty.experience}</p>
                    <p><strong>Research:</strong> {faculty.research}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}