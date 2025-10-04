import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Story } from "@/types";
import { Timestamp } from "firebase/firestore";
import { CalendarIcon, MapPin } from "lucide-react";
import { notFound } from "next/navigation";
import Image from 'next/image';

const stories: Story[] = [
    { id: 's1', title: 'Illegal Mining Threatens Ancient Forest in Chamoli', reporterName: 'Anjali Sharma', category: 'Environment', location: 'Chamoli, Uttarakhand', summary: 'An in-depth investigation uncovers a vast illegal mining operation in the protected forests of Uttarakhand...', content: 'The full story goes into detail about the mining operations, the environmental impact, and interviews with local activists. It includes photographic evidence of the damage and documents showing official negligence. The story traces the supply chain of the illegally mined materials to major construction projects in the state.', isAnonymous: false, status: 'approved', createdAt: new Date(), mediaUrls: [{url: 'https://placehold.co/800x400.png', type: 'image/png'}], tags: ['Environment', 'Corruption', 'Uttarakhand'] },
    { id: 's2', title: 'Ghost Schools and Siphoned Funds in Chhattisgarh', reporterName: 'Rajesh Kumar', category: 'Education Scam', location: 'Bastar, Chhattisgarh', summary: 'Millions of rupees in government funding for tribal education are being embezzled...', content: 'This investigative piece follows the money trail from government coffers to non-existent schools. It features interviews with parents who were promised schools for their children, and data analysis of education department records. The story reveals the scale of the scam and names several officials allegedly involved.', isAnonymous: false, status: 'approved', createdAt: new Date(), tags: ['Education', 'Scam', 'Chhattisgarh'] },
];

async function getStory(id: string): Promise<Story | undefined> {
    return stories.find(s => s.id === id);
}

function formatDate(date: Date | Timestamp) {
    const d = date instanceof Timestamp ? date.toDate() : date;
    return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default async function StoryPage({ params }: { params: { id: string } }) {
    const story = await getStory(params.id);

    if (!story) {
        notFound();
    }

    return (
        <article className="container max-w-4xl mx-auto py-16 px-4 md:px-6">
            <header className="mb-12 text-center">
                 <Badge variant="secondary" className="mb-4">{story.category}</Badge>
                <h1 className="font-heading text-4xl md:text-5xl font-bold text-secondary">{story.title}</h1>
                <div className="mt-4 flex justify-center items-center gap-6 text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <CalendarIcon className="w-4 h-4" />
                        <span>{formatDate(story.createdAt)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{story.location}</span>
                    </div>
                </div>
                <p className="mt-2 text-lg">By {story.isAnonymous ? 'An Anonymous Narad' : story.reporterName}</p>
            </header>
            
            {story.mediaUrls?.[0] && (
                 <Image
                    src={story.mediaUrls[0].url}
                    alt={story.title}
                    width={800}
                    height={400}
                    className="w-full h-auto rounded-lg mb-8"
                    data-ai-hint="news story"
                />
            )}

            <div className="prose dark:prose-invert max-w-none text-lg leading-relaxed">
                <p className="font-semibold text-xl">{story.summary}</p>
                <p>{story.content}</p>
            </div>
            
            <footer className="mt-12">
                <h3 className="font-semibold mb-2">Tags</h3>
                <div className="flex flex-wrap gap-2">
                    {story.tags?.map(tag => (
                        <Badge key={tag} variant="outline">{tag}</Badge>
                    ))}
                </div>
            </footer>
        </article>
    )
}
