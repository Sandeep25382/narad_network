import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { Reporter, Story } from "@/types";
import { CalendarIcon, MapPin } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";


const reporters: Reporter[] = [
  { id: '1', name: 'Anjali Sharma', district: 'Chamoli, Uttarakhand', avatarUrl: 'https://placehold.co/128x128.png', bio: 'Anjali is a fearless environmental journalist who has been covering the Himalayan region for over a decade. Her work focuses on the impact of development projects on local communities and ecosystems.', exposedTags: ['Environment', 'Corruption', 'Illegal Mining'], stories: [
      { id: 's1', title: 'Illegal Mining Threatens Ancient Forest in Chamoli', category: 'Environment', summary: 'An in-depth investigation uncovers a vast illegal mining operation in the protected forests of Uttarakhand.', isAnonymous: false, status: 'approved', createdAt: new Date('2023-10-15')},
      { id: 's5', title: 'Dam Construction displacing hundreds', category: 'Governance', summary: 'A new hydroelectric project threatens to displace entire villages with little compensation.', isAnonymous: false, status: 'approved', createdAt: new Date('2023-08-02')},
  ]},
  { id: '2', name: 'Rajesh Kumar', district: 'Bastar, Chhattisgarh', avatarUrl: 'https://placehold.co/128x128.png', bio: 'Rajesh is a former teacher who now uses his knowledge to expose corruption in the education sector. He believes every child deserves a fair chance at a good education.', exposedTags: ['Education Scam', 'Governance'], stories: [
      { id: 's2', title: 'Ghost Schools and Siphoned Funds in Chhattisgarh', category: 'Education Scam', summary: 'Millions of rupees in government funding for tribal education are being embezzled through a network of "ghost schools".', isAnonymous: false, status: 'approved', createdAt: new Date('2023-09-22')},
  ]},
];

// In a real app, this would fetch data from Firestore
async function getReporter(id: string): Promise<Reporter | undefined> {
  return reporters.find(r => r.id === id);
}

export default async function NaradProfilePage({ params }: { params: { id: string } }) {
  const reporter = await getReporter(params.id);

  if (!reporter) {
    notFound();
  }

  return (
    <div className="container mx-auto py-16 px-4 md:px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Card className="sticky top-24">
            <CardHeader className="items-center text-center">
              <Avatar className="w-40 h-40 border-4 border-primary/20">
                <AvatarImage src={reporter.avatarUrl} alt={reporter.name} data-ai-hint="person portrait" />
                <AvatarFallback>{reporter.name.substring(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <CardTitle className="font-heading text-3xl mt-4">{reporter.name}</CardTitle>
              <CardDescription className="flex items-center gap-2">
                <MapPin className="w-4 h-4" /> {reporter.district}
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
                <p className="text-muted-foreground">{reporter.bio}</p>
                <Separator className="my-4" />
                <h4 className="font-semibold mb-2">Areas of Focus</h4>
                <div className="flex flex-wrap gap-2 justify-center">
                  {reporter.exposedTags?.map(tag => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                  ))}
                </div>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
          <h2 className="font-heading text-3xl font-bold text-secondary mb-8">Stories by {reporter.name}</h2>
          <div className="space-y-6">
            {reporter.stories.filter(s => s.status === 'approved').map(story => (
              <Card key={story.id}>
                <CardHeader>
                  <Badge variant="outline" className="w-fit">{story.category}</Badge>
                  <CardTitle className="font-heading text-2xl pt-2">
                    <Link href={`/ground-truth/${story.id}`} className="hover:text-primary transition-colors">
                      {story.title}
                    </Link>
                  </CardTitle>
                  <CardDescription className="flex items-center gap-2 text-sm">
                    <CalendarIcon className="w-4 h-4" /> {(story.createdAt as Date).toLocaleDateString()}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{story.summary}</p>
                </CardContent>
                <CardContent>
                    <Button asChild>
                        <Link href={`/ground-truth/${story.id}`}>Read Full Story</Link>
                    </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}