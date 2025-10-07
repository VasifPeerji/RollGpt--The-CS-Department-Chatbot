import { useState } from 'react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CourseForm from '@/components/admin/CourseForm';
import SemesterForm from '@/components/admin/SemesterForm';
import SubjectForm from '@/components/admin/SubjectForm';
import FacultyForm from '@/components/admin/FacultyForm';
import BatchSubjectForm from '@/components/admin/BatchSubjectForm';
import TimetableForm from '@/components/admin/TimetableForm';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function Admin() {
  const [activeTab, setActiveTab] = useState('courses');

  return (
    <div className="min-h-screen pt-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto"
        >
          <h1 className="text-4xl font-bold mb-6">Department Administration</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Manage courses, faculty, and academic operations
          </p>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
            <TabsList className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              <TabsTrigger value="courses">Courses</TabsTrigger>
              <TabsTrigger value="semesters">Semesters</TabsTrigger>
              <TabsTrigger value="subjects">Subjects</TabsTrigger>
              <TabsTrigger value="faculty">Faculty</TabsTrigger>
              <TabsTrigger value="assignments">Assignments</TabsTrigger>
              <TabsTrigger value="timetable">Timetable</TabsTrigger>
            </TabsList>

            <ScrollArea className="h-[calc(100vh-300px)] rounded-md border p-4">
              <TabsContent value="courses">
                <CourseForm />
              </TabsContent>
              <TabsContent value="semesters">
                <SemesterForm />
              </TabsContent>
              <TabsContent value="subjects">
                <SubjectForm />
              </TabsContent>
              <TabsContent value="faculty">
                <FacultyForm />
              </TabsContent>
              <TabsContent value="assignments">
                <BatchSubjectForm />
              </TabsContent>
              <TabsContent value="timetable">
                <TimetableForm />
              </TabsContent>
            </ScrollArea>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}