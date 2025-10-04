import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import type { Reporter } from "@/types";
import { Badge } from "@/components/ui/badge";

const reporters: Reporter[] = [
  { id: '1', name: 'Anjali Sharma', district: 'Chamoli, Uttarakhand', avatarUrl: 'https://placehold.co/128x128.png', stories: [], exposedTags: ['Environment', 'Corruption'] },
  { id: '2', name: 'Rajesh Kumar', district: 'Bastar, Chhattisgarh', avatarUrl: 'https://placehold.co/128x128.png', stories: [], exposedTags: ['Education Scam', 'Governance'] },
  { id: '3', name: 'Priya Das', district: 'Sundarbans, West Bengal', avatarUrl: 'https://placehold.co/128x128.png', stories: [], exposedTags: ['Governance', 'Climate Change'] },
  { id: '4', name: 'Muthu Krishnan', district: 'Madurai, Tamil Nadu', avatarUrl: 'https://placehold.co/128x128.png', stories: [], exposedTags: ['Police Abuse', 'Bribery'] },
  { id: '5', name: 'Sandeep Singh', district: 'Amritsar, Punjab', avatarUrl: 'https://placehold.co/128x128.png', stories: [], exposedTags: ['Corruption', 'Local Politics'] },
  { id: '6', name: 'Fatima Sheikh', district: 'Kishtwar, Jammu & Kashmir', avatarUrl: 'https://placehold.co/128x128.png', stories: [], exposedTags: ['Human Rights', 'Governance'] },
];

export default function MeetTheNaradsPage() {
  return (
    <div className="container mx-auto py-16 px-4 md:px-6">
      <div className="text-center mb-12">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-secondary">Meet the Narads</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Our network of fearless reporters on the ground, bringing you stories that would otherwise go unheard.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {reporters.map((reporter) => (
          <Card key={reporter.id} className="text-center hover:shadow-xl transition-shadow duration-300 flex flex-col">
            <CardHeader className="items-center">
                 <Avatar className="w-32 h-32 border-4 border-primary/20">
                    <AvatarImage src={reporter.avatarUrl} alt={reporter.name} data-ai-hint="person portrait" />
                    <AvatarFallback>{reporter.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
            </CardHeader>
            <CardContent className="flex flex-col items-center flex-grow">
              <CardTitle className="font-heading text-2xl">{reporter.name}</CardTitle>
              <CardDescription className="mt-1 text-base">{reporter.district}</CardDescription>
              <div className="flex flex-wrap gap-2 mt-4 justify-center">
                {reporter.exposedTags?.map(tag => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
            </CardContent>
            <CardContent>
               <Button asChild className="mt-4 w-full" variant="outline">
                <Link href={`/narads/${reporter.id}`}>Read Their Stories</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
