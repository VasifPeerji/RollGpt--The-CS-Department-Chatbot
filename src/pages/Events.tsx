import { useState } from 'react';
import { motion } from 'framer-motion';
import { format, isValid } from 'date-fns';
import { Calendar } from '@/components/ui/calendar';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Calendar as CalendarIcon, Clock, MapPin } from 'lucide-react';

interface Event {
  id: string;
  title: string;
  date: Date;
  time: string;
  location: string;
  type: 'exam' | 'seminar' | 'holiday' | 'lecture';
  description: string;
}

interface TimeTableEntry {
  time: string;
  subject: string;
  room: string;
  professor: string;
}

const timeTable: TimeTableEntry[] = [
  { time: '09:00 - 10:30', subject: 'Data Structures', room: 'Room 101', professor: 'Dr. Smith' },
  { time: '10:45 - 12:15', subject: 'Algorithms', room: 'Room 102', professor: 'Dr. Johnson' },
  { time: '13:00 - 14:30', subject: 'Database Systems', room: 'Room 103', professor: 'Dr. Williams' },
  { time: '14:45 - 16:15', subject: 'Computer Networks', room: 'Room 104', professor: 'Dr. Brown' },
];

const events: Event[] = [
  {
    id: '1',
    title: 'Mid-term Examination',
    date: new Date(2025, 3, 15), 
    time: '10:00 AM',
    location: 'Main Hall',
    type: 'exam',
    description: 'Mid-term examination for all CS courses',
  },
  {
    id: '2',
    title: 'AI Research Seminar',
    date: new Date(2025, 3, 21), 
    time: '2:00 PM',
    location: 'Seminar Hall',
    type: 'seminar',
    description: 'Latest developments in AI and Machine Learning',
  },
  {
    id: '3',
    title: 'Spring Break',
    date: new Date(2024, 3, 1), 
    time: 'All Day',
    location: 'N/A',
    type: 'holiday',
    description: 'Spring break holiday',
  },
];

const getEventTypeColor = (type: Event['type']) => {
  switch (type) {
    case 'exam':
      return 'bg-red-500 text-white';
    case 'seminar':
      return 'bg-blue-500 text-white';
    case 'holiday':
      return 'bg-green-500 text-white';
    case 'lecture':
      return 'bg-purple-500 text-white';
    default:
      return 'bg-gray-500 text-white';
  }
};

export default function Events() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const selectedDateEvents = selectedDate && isValid(selectedDate)
    ? events.filter(
        (event) =>
          format(event.date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd')
      )
    : [];

  const isHoliday = (date: Date | undefined) => {
    if (!date || !isValid(date)) return false;
    return format(date, 'EEEE') === 'Sunday' ||
      events.some(
        (event) =>
          format(event.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd') &&
          event.type === 'holiday'
      );
  };

  const isEvent = (date: Date | undefined) => {
    if (!date || !isValid(date)) return false;
    return events.some(
      (event) =>
        format(event.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
    );
  }

  const isExam = (date: Date | undefined) => {
    if (!date || !isValid(date)) return false;
    const isExamDate = events.some(
      (event) =>
        format(event.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd') &&
        event.type === 'exam'
    );
    console.log(`isExam for ${format(date, 'yyyy-MM-dd')}:`, isExamDate); // Debugging
    return isExamDate;
  };
  
  const isSeminar = (date: Date | undefined) => {
    if (!date || !isValid(date)) return false;
    const isSeminarDate = events.some(
      (event) =>
        format(event.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd') &&
        event.type === 'seminar'
    );
    console.log(`isSeminar for ${format(date, 'yyyy-MM-dd')}:`, isSeminarDate); // Debugging
    return isSeminarDate;
  };


  // const getDayStyle = (date: Date) => {
  //   if (!isValid(date)) return {};
    
  //   const dateStr = format(date, 'yyyy-MM-dd');
  //   const eventOnDate = events.find(event => format(event.date, 'yyyy-MM-dd') === dateStr);
    
  //   if (isHoliday(date)) {
  //     return { color: '#22c55e', fontWeight: 'bold' }; // Hex color for green-500
  //   }
  //   if (eventOnDate) {
  //     switch (eventOnDate.type) {
  //       case 'exam':
  //         return { color: '#ef4444', fontWeight: 'bold' }; // Hex color for red-500
  //       case 'seminar':
  //         return { color: '#3b82f6', fontWeight: 'bold' }; // Hex color for blue-500
  //       default:
  //         return { fontWeight: 'bold' };
  //     }
  //   }
  //   return {};
  // };
  

  const handleDateSelect = (date: Date | undefined) => {
    if (date && isValid(date)) {
      setSelectedDate(date);
      setIsDialogOpen(true);
    }
  };

  return (
    <div className="min-h-screen pt-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <h1 className="text-4xl font-bold mb-6">Academic Calendar</h1>
          <p className="text-lg text-muted-foreground">
            View upcoming events, examinations, and daily schedule
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Calendar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-card rounded-lg border p-6"
          >

<Calendar
  mode="single"
  selected={selectedDate}
  onSelect={handleDateSelect}
  modifiers={{
    holiday: (date) => isHoliday(date),
    event: (date) => isEvent(date),
    exam: (date) => isExam(date),
    seminar: (date) => isSeminar(date),
  }}
  modifiersStyles={{
    holiday: { color: '#22c55e', fontWeight: 'bold' }, // Green for holidays
    event: { color: '#3b82f6', fontWeight: 'bold' }, // Blue for general events
    exam: { color: '#ef4444', fontWeight: 'bold' }, // Red for exams
    seminar: { color: '#3b82f6', fontWeight: 'bold' }, // Blue for seminars
  }}
  className="rounded-md border"
/>
          </motion.div>

          {/* Upcoming Events */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-card rounded-lg border p-6"
          >
            <h2 className="text-2xl font-semibold mb-6">Upcoming Events</h2>
            <ScrollArea className="h-[400px] pr-4">
              <div className="space-y-4">
                {events.map((event) => (
                  <div
                    key={event.id}
                    className="flex items-start space-x-4 p-4 rounded-lg border bg-card"
                  >
                    <div className="flex-shrink-0">
                      <CalendarIcon className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-medium">{event.title}</h3>
                        <Badge className={getEventTypeColor(event.type)}>
                          {event.type}
                        </Badge>
                      </div>
                      <div className="mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-2" />
                          {format(event.date, 'PPP')} at {event.time}
                        </div>
                        <div className="flex items-center mt-1">
                          <MapPin className="h-4 w-4 mr-2" />
                          {event.location}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </motion.div>
        </div>

        {/* Event Details Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {selectedDate && isValid(selectedDate) ? format(selectedDate, 'PPPP') : ''}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              {/* Events for selected date */}
              {selectedDateEvents.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Events</h3>
                  <div className="space-y-4">
                    {selectedDateEvents.map((event) => (
                      <div
                        key={event.id}
                        className="p-4 rounded-lg border bg-card"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">{event.title}</h4>
                          <Badge className={getEventTypeColor(event.type)}>
                            {event.type}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {event.description}
                        </p>
                        <div className="text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-2" />
                            {event.time}
                          </div>
                          <div className="flex items-center mt-1">
                            <MapPin className="h-4 w-4 mr-2" />
                            {event.location}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Daily Timetable */}
              {selectedDate && !isHoliday(selectedDate) && (
                <div>
                  <h3 className="text-lg font-semibold mb-4">Daily Schedule</h3>
                  <div className="space-y-4">
                    {timeTable.map((entry, index) => (
                      <div
                        key={index}
                        className="p-4 rounded-lg border bg-card"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">{entry.subject}</h4>
                          <span className="text-sm text-muted-foreground">
                            {entry.time}
                          </span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-2" />
                            {entry.room}
                          </div>
                          <div className="mt-1">
                            Professor: {entry.professor}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedDate && isHoliday(selectedDate) && (
                <div className="text-center py-8 text-muted-foreground">
                  <p className="text-lg">Holiday - No Classes Scheduled</p>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}