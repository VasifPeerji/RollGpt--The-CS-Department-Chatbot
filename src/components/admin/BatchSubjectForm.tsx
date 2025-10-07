import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

const batchSubjectFormSchema = z.object({
  batchId: z.string().min(1, 'Please select a batch'),
  subjectId: z.string().min(1, 'Please select a subject'),
  facultyId: z.string().min(1, 'Please select a faculty member'),
  semester: z.string().min(1, 'Please select a semester'),
});

export default function BatchSubjectForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof batchSubjectFormSchema>>({
    resolver: zodResolver(batchSubjectFormSchema),
    defaultValues: {
      batchId: '',
      subjectId: '',
      facultyId: '',
      semester: '',
    },
  });

  async function onSubmit(values: z.infer<typeof batchSubjectFormSchema>) {
    try {
      setIsSubmitting(true);
      // TODO: Implement batch-subject assignment logic
      console.log('Batch subject assignment values:', values);
      toast.success('Subject assigned to batch successfully');
      form.reset();
    } catch (error) {
      toast.error('Failed to assign subject to batch');
      console.error('Error assigning subject to batch:', error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Assign Subject to Batch</h2>
        <p className="text-muted-foreground">Assign subjects to batches with faculty members</p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="batchId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Batch</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a batch" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="batch1">Batch 2024-A</SelectItem>
                    <SelectItem value="batch2">Batch 2024-B</SelectItem>
                    <SelectItem value="batch3">Batch 2023-A</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="subjectId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Subject</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="cs101">CS101 - Introduction to Computer Science</SelectItem>
                    <SelectItem value="math201">MATH201 - Calculus II</SelectItem>
                    <SelectItem value="eng101">ENG101 - English Composition</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="facultyId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Faculty Member</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a faculty member" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="faculty1">Dr. John Smith</SelectItem>
                    <SelectItem value="faculty2">Prof. Sarah Johnson</SelectItem>
                    <SelectItem value="faculty3">Dr. Michael Brown</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="semester"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Semester</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select semester" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="1">Semester 1</SelectItem>
                    <SelectItem value="2">Semester 2</SelectItem>
                    <SelectItem value="3">Semester 3</SelectItem>
                    <SelectItem value="4">Semester 4</SelectItem>
                    <SelectItem value="5">Semester 5</SelectItem>
                    <SelectItem value="6">Semester 6</SelectItem>
                    <SelectItem value="7">Semester 7</SelectItem>
                    <SelectItem value="8">Semester 8</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Assigning...' : 'Assign Subject'}
          </Button>
        </form>
      </Form>
    </div>
  );
}