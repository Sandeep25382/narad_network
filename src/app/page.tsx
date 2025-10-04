'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowRight, FileText, MapPin, Users } from 'lucide-react';
import type { Reporter, Story } from '@/types';

const topReporters: Reporter[] = [
  { id: '1', name: 'Anjali Sharma', district: 'Chamoli, Uttarakhand', avatarUrl: 'https://placehold.co/100x100.png', stories: [] },
  { id: '2', name: 'Rajesh Kumar', district: 'Bastar, Chhattisgarh', avatarUrl: 'https://placehold.co/100x100.png', stories: [] },
  { id: '3', name: 'Priya Das', district: 'Sundarbans, West Bengal', avatarUrl: 'https://placehold.co/100x100.png', stories: [] },
];

const topStories: (Story & { reporterName: string })[] = [
    { id: 's1', title: 'Illegal mining threatens ancient forest', reporterName: 'Anjali Sharma', category: 'Corruption', summary: 'A detailed report on how illegal mining operations are endangering a protected forest area, with official complicity.'},
    { id: 's2', title: 'Ghost schools in tribal villages', reporterName: 'Rajesh Kumar', category: 'Education Scam', summary: 'An investigation reveals millions in government funds being siphoned off through non-existent schools in tribal belts.'},
];


function AnimatedCounter({ to, label, icon }: { to: number; label: string, icon: React.ReactNode }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const frameRate = 1000 / 60;
    const totalFrames = Math.round(duration / frameRate);
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      setCount(Math.round(to * progress));

      if (frame === totalFrames) {
        clearInterval(counter);
        setCount(to); // ensure it ends on the exact number
      }
    }, frameRate);

    return () => clearInterval(counter);
  }, [to]);

  return (
    <div className="text-center flex flex-col items-center">
      {icon}
      <p className="font-heading text-5xl font-bold text-primary dark:text-accent mt-2">{count}+</p>
      <p className="text-lg text-muted-foreground">{label}</p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="bg-card w-full py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="font-heading text-4xl md:text-6xl font-bold tracking-tight text-secondary">
            Voice of Bharat&apos;s Truth-Tellers
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
            A network of grassroots truth, courage, and citizen power. We bring you the stories that matter, from the ground up.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Button asChild size="lg" className="font-heading">
              <Link href="/submit-story">Submit a Story</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-heading border-primary text-primary hover:bg-primary/5 hover:text-primary">
              <Link href="/narads">Meet the Narads</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                <AnimatedCounter to={120} label="Villages Covered" icon={<MapPin className="w-12 h-12 text-accent" />} />
                <AnimatedCounter to={47} label="Stories Amplified" icon={<FileText className="w-12 h-12 text-accent" />} />
                <AnimatedCounter to={12} label="Brave Narads Featured" icon={<Users className="w-12 h-12 text-accent" />} />
            </div>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="font-heading text-3xl font-bold text-center text-secondary mb-12">Meet Our Narads</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {topReporters.map((reporter) => (
              <Card key={reporter.id} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-6 flex flex-col items-center">
                  <Avatar className="w-24 h-24 mb-4">
                    <AvatarImage src={reporter.avatarUrl} alt={reporter.name} data-ai-hint="person portrait" />
                    <AvatarFallback>{reporter.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <h3 className="font-heading text-xl font-semibold">{reporter.name}</h3>
                  <p className="text-muted-foreground">{reporter.district}</p>
                   <Button asChild variant="link" className="mt-4 text-primary">
                    <Link href={`/narads/${reporter.id}`}>Read More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="font-heading text-3xl font-bold text-center text-secondary mb-12">Latest from Ground Truth</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {topStories.map((story) => (
                    <Card key={story.id} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
                        <CardHeader>
                            <CardTitle className="font-heading text-2xl">{story.title}</CardTitle>
                             <p className="text-sm text-muted-foreground pt-1">By {story.reporterName} | {story.category}</p>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-muted-foreground">{story.summary}</p>
                        </CardContent>
                        <CardContent>
                             <Button asChild variant="default" className="w-full">
                                <Link href={`/ground-truth/${story.id}`}>Read Full Story <ArrowRight className="ml-2 h-4 w-4" /></Link>
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      </section>

    </div>
  );
}
