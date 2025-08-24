import Link from 'next/link';
import { DraftingCompass, Twitter, Linkedin, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8 no-print">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <DraftingCompass className="h-7 w-7" />
              <span className="font-bold text-xl">Resumake</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">Craft a professional resume that gets results.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-accent">About</Link></li>
              <li><Link href="#" className="hover:text-accent">Careers</Link></li>
              <li><Link href="#" className="hover:text-accent">Press</Link></li>
              <li><Link href="#" className="hover:text-accent">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-accent">Blog</Link></li>
              <li><Link href="#" className="hover:text-accent">Help Center</Link></li>
              <li><Link href="#" className="hover:text-accent">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-accent">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4 text-muted-foreground">
              <Link href="#" className="hover:text-accent"><Twitter size={20} /></Link>
              <Link href="#" className="hover:text-accent"><Linkedin size={20} /></Link>
              <Link href="#" className="hover:text-accent"><Facebook size={20} /></Link>
            </div>
          </div>
        </div>
        <div className="border-t border-border/20 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Resumake. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
