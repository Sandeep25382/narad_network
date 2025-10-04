import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from 'next/link';
import type { Story } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Timestamp } from "firebase/firestore";

const stories: Story[] = [
    { id: 's1', title: 'Illegal Mining Threatens Ancient Forest in Chamoli', reporterName: 'Anjali Sharma', category: 'Environment', summary: 'An in-depth investigation uncovers a vast illegal mining operation in the protected forests of Uttarakhand, with evidence pointing towards collusion between local authorities and private contractors. The report details the ecological damage and the threat to local communities.', isAnonymous: false, status: 'approved', createdAt: new Date(), tags: ['Environment', 'Corruption', 'Uttarakhand'] },
    { id: 's2', title: 'Ghost Schools and Siphoned Funds in Chhattisgarh', reporterName: 'Rajesh Kumar', category: 'Education Scam', summary: 'Millions of rupees in government funding for tribal education are being embezzled through a network of "ghost schools" that exist only on paper. Our reporter travels to remote villages to expose the scam.', isAnonymous: false, status: 'approved', createdAt: new Date(), tags: ['Education', 'Scam', 'Chhattisgarh'] },
    { id: 's3', title: 'The Forgotten People of the Sundarbans', reporterName: 'Priya Das', category: 'Governance', summary: 'As climate change accelerates, communities in the Sundarbans face a daily battle for survival with little to no government support. This story highlights their plight and the urgent need for intervention.', isAnonymous: false, status: 'approved', createdAt: new Date(), tags: ['Climate Change', 'West Bengal', 'Governance'] },
    { id: 's4', title: 'Police Nexus in Sand Mafia Operations', reporterName: 'Anonymous', category: 'Police Abuse', summary: 'A whistleblower provides evidence of a deep-rooted nexus between local police and the sand mafia, leading to unchecked environmental destruction and violence against activists.', isAnonymous: true, status: 'approved', createdAt: new Date(), tags: ['Police', 'Mafia', 'Corruption'] },
];

function formatDate(date: Date | Timestamp) {
    const d = date instanceof Timestamp ? date.toDate() : date;
    return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
}


export default function GroundTruthPage() {
    return (
        <div className="container mx-auto py-16 px-4 md:px-6">
            <div className="text-center mb-12">
                <h1 className="font-heading text-4xl md:text-5xl font-bold text-secondary">Ground Truth</h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                    Verified, in-depth reports from our network. The stories that need to be told.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {stories.map(story => (
                    <Card key={story.id} className="flex flex-col hover:shadow-xl transition-shadow duration-300">
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <Badge variant="secondary">{story.category}</Badge>
                                <span className="text-xs text-muted-foreground">{formatDate(story.createdAt)}</span>
                            </div>
                            <CardTitle className="font-heading text-2xl pt-2">{story.title}</CardTitle>
                            <CardDescription>By {story.isAnonymous ? 'An Anonymous Narad' : story.reporterName}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-muted-foreground line-clamp-3">{story.summary}</p>
                            <div className="flex flex-wrap gap-2 mt-4">
                                {story.tags?.map(tag => (
                                    <Badge key={tag} variant="outline">{tag}</Badge>
                                ))}
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button asChild className="w-full">
                                <Link href={`/ground-truth/${story.id}`}>Read Full Story</Link>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    )
}
