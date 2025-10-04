import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, FileText, ImageIcon, ShieldQuestion } from "lucide-react";

const resources = [
  {
    title: "RTI Guide for Beginners",
    description: "A comprehensive guide on how to effectively file Right to Information (RTI) requests to uncover facts.",
    icon: <FileText className="w-12 h-12 text-primary" />,
    fileUrl: "/resources/rti-guide.pdf",
  },
  {
    title: "The Narad Pledge",
    description: "The core principles and code of conduct that every member of the Narad Network adheres to.",
    icon: <FileText className="w-12 h-12 text-primary" />,
    fileUrl: "/resources/narad-pledge.pdf",
  },
  {
    title: "Secure Leak Submission Guide",
    description: "Learn how to share sensitive information with us securely and anonymously.",
    icon: <ShieldQuestion className="w-12 h-12 text-primary" />,
    fileUrl: "/resources/secure-leak-guide.pdf",
  },
  {
    title: "Meme & Campaign Templates",
    description: "A collection of visual templates to help you spread awareness and amplify stories on social media.",
    icon: <ImageIcon className="w-12 h-12 text-primary" />,
    fileUrl: "/resources/meme-templates.zip",
  },
];

export default function StarterKitPage() {
  return (
    <div className="container mx-auto py-16 px-4 md:px-6">
      <div className="text-center mb-12">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-secondary">Narad Starter Kit</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Tools and resources to empower your journey as a grassroots reporter and activist.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {resources.map((resource) => (
          <Card key={resource.title} className="flex flex-col">
            <CardHeader className="flex flex-row items-center gap-4">
              {resource.icon}
              <div>
                <CardTitle className="font-heading text-2xl">{resource.title}</CardTitle>
                <CardDescription className="mt-1">{resource.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-grow" />
            <CardContent>
              <Button asChild className="w-full">
                <a href={resource.fileUrl} download>
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
