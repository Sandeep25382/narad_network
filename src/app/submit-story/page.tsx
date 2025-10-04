'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { submitStory } from './actions';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const formSchema = z.object({
  name: z.string().optional(),
  location: z.string().min(2, { message: 'Location must be at least 2 characters.' }),
  category: z.enum(['Corruption', 'Education Scam', 'Police Abuse', 'Environment', 'Governance', 'Other']),
  description: z.string().min(50, { message: 'Description must be at least 50 characters.' }),
  media: z.any().optional(),
  isAnonymous: z.boolean().default(false).optional(),
});

export default function SubmitStoryPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      location: '',
      description: '',
      isAnonymous: false,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    
    const formData = new FormData();
    formData.append('name', values.name || '');
    formData.append('location', values.location);
    formData.append('category', values.category);
    formData.append('description', values.description);
    formData.append('isAnonymous', String(values.isAnonymous || false));
    if (values.media && values.media.length > 0) {
      formData.append('media', values.media[0]);
    }

    const result = await submitStory(formData);
    
    if (result.success) {
      toast({
        title: 'Story Submitted Successfully!',
        description: 'Thank you for your courage. Our team will review your submission.',
      });
      form.reset();
    } else {
      toast({
        variant: 'destructive',
        title: 'Submission Failed',
        description: result.error || 'An unknown error occurred. Please try again.',
      });
    }
    setIsSubmitting(false);
  }

  return (
    <div className="container mx-auto py-16 px-4 md:px-6">
        <Card className="max-w-3xl mx-auto">
            <CardHeader>
                <CardTitle className="font-heading text-3xl md:text-4xl text-secondary">Submit a Story</CardTitle>
                <CardDescription className="text-lg">
                    Your voice matters. Share your story with us. Your identity can be kept anonymous.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Your Name (Optional)</FormLabel>
                        <FormControl>
                            <Input placeholder="Your full name" {...field} />
                        </FormControl>
                        <FormDescription>Leave blank if you wish to remain anonymous.</FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Location</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., District, State" {...field} />
                        </FormControl>
                        <FormDescription>Mention the area where the incident occurred.</FormDescription>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Category</FormLabel>
                         <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="Corruption">Corruption</SelectItem>
                                <SelectItem value="Education Scam">Education Scam</SelectItem>
                                <SelectItem value="Police Abuse">Police Abuse</SelectItem>
                                <SelectItem value="Environment">Environment</SelectItem>
                                <SelectItem value="Governance">Governance</SelectItem>
                                <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                            <Textarea placeholder="Tell us what happened. Include as much detail as possible." rows={8} {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                        control={form.control}
                        name="media"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Upload Media (Image, PDF, Video)</FormLabel>
                            <FormControl>
                                <Input type="file" {...form.register('media')} />
                            </FormControl>
                            <FormDescription>
                                Supporting documents, photos, or videos can strengthen your story.
                            </FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="isAnonymous"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                                <FormLabel>Keep me anonymous</FormLabel>
                                <FormDescription>
                                By checking this, we will ensure your name and identifying details are not published.
                                </FormDescription>
                            </div>
                            </FormItem>
                        )}
                    />
                    <Button type="submit" disabled={isSubmitting} className="w-full font-heading text-lg" size="lg">
                        {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                        Submit Securely
                    </Button>
                </form>
                </Form>
            </CardContent>
        </Card>
    </div>
  );
}
