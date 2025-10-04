import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, ScrollText, Shell } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container mx-auto py-16 px-4 md:px-6 space-y-16">
      <section className="text-center">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-secondary">About Narad Network</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          We are a community-driven platform dedicated to bringing forth the truth from the heart of India. Our mission is to empower every citizen to become a voice for the voiceless.
        </p>
      </section>

      <section>
        <h2 className="font-heading text-3xl font-bold text-center text-secondary mb-12">Our Inspiration</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <Card>
                <CardHeader className="items-center">
                    <Shell className="w-12 h-12 text-accent"/>
                    <CardTitle className="font-heading mt-4">Narada Muni</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">The divine sage, known as a cosmic journalist, who traveled the worlds to share information and uphold truth. We are inspired by his fearlessness and commitment to communication.</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="items-center">
                    <Eye className="w-12 h-12 text-accent"/>
                    <CardTitle className="font-heading mt-4">Sarama</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">The divine hound of the gods, who could find anyone and anything. She represents the spirit of investigation and the relentless pursuit of hidden truths.</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="items-center">
                    <ScrollText className="w-12 h-12 text-accent"/>
                    <CardTitle className="font-heading mt-4">Akashvani</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Literally "voice from the sky," representing the power of broadcasting information for the public good, a principle we hold dear in the digital age.</p>
                </CardContent>
            </Card>
        </div>
      </section>

      <section id="conduct">
        <h2 className="font-heading text-3xl font-bold text-center text-secondary mb-12">Our Code of Conduct</h2>
        <div className="max-w-4xl mx-auto space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-heading">1. Truth (Satya)</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">Our primary commitment is to the truth. We strive for accuracy, fairness, and impartiality in all our stories. We verify facts from multiple sources before publishing.</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="font-heading">2. Decentralization (Vikendrikaran)</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">We believe power should be distributed. Our platform is built to amplify voices from every corner of the nation, breaking the monopoly of mainstream narratives.</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="font-heading">3. Dignity (Maryada)</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">We treat all individuals with respect and dignity. We protect the identities of our sources and whistleblowers, and we are mindful of the impact our stories have on people's lives.</p>
                </CardContent>
            </Card>
        </div>
      </section>
    </div>
  );
}
