import Link from 'next/link';
import { ScrollText, Twitter, Youtube, Facebook, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto py-12 px-4 md:px-6">
        <div className="text-center mb-8">
            <p className="text-lg italic text-muted-foreground">&ldquo;Speak the truth even if your voice shakes.&rdquo;</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-start">
             <Link href="/" className="flex items-center gap-2 mb-4">
              <ScrollText className="h-8 w-8 text-primary" />
              <span className="font-heading font-bold text-xl text-secondary">Narad Network</span>
            </Link>
            <p className="text-muted-foreground text-sm">Voice of the Fearless. Amplifying truth from the grassroots.</p>
          </div>
          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="/ground-truth" className="text-sm text-muted-foreground hover:text-primary">Ground Truth</Link></li>
              <li><Link href="/submit-story" className="text-sm text-muted-foreground hover:text-primary">Submit a Story</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link href="/starter-kit" className="text-sm text-muted-foreground hover:text-primary">Narad Starter Kit</Link></li>
              <li><Link href="/about#conduct" className="text-sm text-muted-foreground hover:text-primary">Code of Conduct</Link></li>
              <li><Link href="/admin/dashboard" className="text-sm text-muted-foreground hover:text-primary">Admin Login</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">Follow & Contact</h3>
             <div className="flex space-x-4 mb-4">
              <Link href="#" className="text-muted-foreground hover:text-primary" aria-label="Twitter"><Twitter /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary" aria-label="Facebook"><Facebook /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary" aria-label="Youtube"><Youtube /></Link>
            </div>
            <div className="text-sm text-muted-foreground space-y-1">
                <p>X (Twitter): <Link href="#" className="hover:text-primary">@NaradNetwork</Link></p>
                <p className="flex items-center gap-1">Contact: <a href="mailto:team@narad.network" className="hover:text-primary">team@narad.network</a></p>
            </div>
          </div>
        </div>
        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Narad Network. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
