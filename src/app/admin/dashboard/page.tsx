import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Story } from "@/types";
import { Timestamp } from "firebase/firestore";
import Link from 'next/link';
import { approveStory, rejectStory } from "./actions";

// This is mock data. In a real application, you would fetch this from Firestore
// using the Firebase Admin SDK in a server component, filtering for status: 'pending'.
const pendingStories: Story[] = [
    { id: 'story_abc', title: 'Potential Corruption in Local Tender Process', reporterName: 'Secret Informant', location: 'Mumbai, Maharashtra', category: 'Corruption', isAnonymous: true, status: 'pending', createdAt: new Date() },
    { id: 'story_def', title: 'Unsafe factory conditions being ignored', reporterName: 'Factory Worker', location: 'Surat, Gujarat', category: 'Governance', isAnonymous: true, status: 'pending', createdAt: new Date() },
    { id: 'story_ghi', title: 'New Highway Project Threatens Wildlife Corridor', reporterName: 'Ravi Patel', location: 'Nagpur, Maharashtra', category: 'Environment', isAnonymous: false, status: 'pending', createdAt: new Date() },
];

function formatDate(date: Date | Timestamp) {
    const d = date instanceof Timestamp ? date.toDate() : date;
    return d.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
}

export default function AdminDashboardPage() {
    // NOTE: This page should be protected and only accessible to admins.
    // You would implement this using Firebase Auth and custom claims.

    return (
        <div className="container mx-auto py-16 px-4 md:px-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-heading text-3xl">Admin Dashboard</CardTitle>
                    <CardDescription>Review and manage story submissions.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="pending">
                        <TabsList>
                            <TabsTrigger value="pending">Pending Review ({pendingStories.length})</TabsTrigger>
                            <TabsTrigger value="approved">Approved</TabsTrigger>
                            <TabsTrigger value="reporters">Manage Reporters</TabsTrigger>
                        </TabsList>
                        <TabsContent value="pending">
                             <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Submitted</TableHead>
                                        <TableHead>Title / Summary</TableHead>
                                        <TableHead>Category</TableHead>
                                        <TableHead>Reporter</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {pendingStories.map((story) => (
                                        <TableRow key={story.id}>
                                            <TableCell>{formatDate(story.createdAt)}</TableCell>
                                            <TableCell>
                                                <p className="font-semibold">{story.title}</p>
                                                <p className="text-xs text-muted-foreground">{story.summary || 'No summary generated.'}</p>
                                            </TableCell>
                                            <TableCell><Badge variant="secondary">{story.category}</Badge></TableCell>
                                            <TableCell>{story.isAnonymous ? 'Anonymous' : story.reporterName}</TableCell>
                                            <TableCell className="text-right">
                                                <form className="flex gap-2 justify-end">
                                                    <Button formAction={async () => {
                                                        'use server';
                                                        await approveStory(story.id);
                                                    }} size="sm">Approve</Button>
                                                    <Button formAction={async () => {
                                                        'use server';
                                                        await rejectStory(story.id);
                                                    }} variant="destructive" size="sm">Reject</Button>
                                                </form>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}

// Dummy components for Tabs, should be imported from shadcn
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
