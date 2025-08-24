
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function TemplatesPage() {
  const templates = [
    { name: 'Savvy', src: 'https://goresume.io/templates/savvy.png', hint: 'ATS-friendly resume', path: 'savvy' },
    { name: 'Modern', src: 'https://goresume.io/templates/modern.png', hint: 'Modern resume', path: 'modern' },
    { name: 'Classic', src: 'https://goresume.io/templates/classic.png', hint: 'Classic professional resume', path: 'classic' },
    { name: 'Creative', src: 'https://goresume.io/templates/creative.png', hint: 'Creative resume design', path: 'creative' },
    { name: 'Minimalist', src: 'https://goresume.io/templates/minimalist.png', hint: 'Minimalist clean resume', path: 'minimalist' },
    { name: 'Professional', src: 'https://goresume.io/templates/professional.png', hint: 'Professional resume layout', path: 'professional' },
  ];

  return (
    <div className="bg-background text-foreground">
      <section className="py-12 md:py-20">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h1 className="text-4xl md:text-5xl font-bold">Choose Your Template</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Select from a wide range of professionally designed, ATS-friendly resume templates that are proven to get results.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {templates.map((template) => (
              <Link key={template.name} href={`/create?template=${template.path}`}>
                <Card className="overflow-hidden group cursor-pointer">
                  <Image
                    src={template.src}
                    alt={template.name}
                    width={400}
                    height={550}
                    data-ai-hint={template.hint}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <CardContent className="p-4 bg-card">
                    <h3 className="text-lg font-semibold">{template.name}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container px-4 md:px-6 text-center">
           <h2 className="text-3xl md:text-4xl font-bold">Ready to build your future?</h2>
           <p className="text-muted-foreground mt-4 mb-8 max-w-xl mx-auto">Pick a template and start creating a resume that will open doors to new opportunities.</p>
           <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-primary-foreground">
              <Link href="/create">
                Create your resume now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
