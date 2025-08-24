
"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

import { FileText, ArrowRight, Star, Bot, Palette, CheckCircle, Search, Twitter, Linkedin, Facebook, LayoutTemplate } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const features = [
    { icon: <Palette size={24} className="text-accent" />, title: 'Industry-Specific Templates', description: 'Choose from a variety of templates designed for different roles and industries.' },
    { icon: <Bot size={24} className="text-accent" />, title: 'AI Resume Checker', 'description': 'Get instant feedback on your resume to improve its quality and effectiveness.' },
    { icon: <CheckCircle size={24} className="text-accent" />, title: 'Easy-to-Use Editor', 'description': 'Quickly create and customize your resume with our intuitive editor.' },
    { icon: <Search size={24} className="text-accent" />, title: 'Keyword Optimization', 'description': 'Optimize your resume with relevant keywords to pass through applicant tracking systems.' },
    { icon: <Star size={24} className="text-accent" />, title: 'Expert-Reviewed Content', 'description': 'Our templates and content are reviewed by HR experts to ensure quality.' },
  ];

  const steps = [
    {
      step: 1,
      title: 'Select resume template',
      description: 'Choose a template that best fits your industry and career goals.',
      image: 'https://goresume.io/_next/static/media/choose-template.8c915b8a.svg',
      imageHint: 'resume template selection'
    },
    {
      step: 2,
      title: 'Add your details',
      description: 'Fill in your personal information, work experience, and skills.',
      image: 'https://goresume.io/_next/static/media/register.ffde68c0.svg',
      imageHint: 'form filling'
    },
    {
      step: 3,
      title: 'Download your resume',
      description: 'Download your completed resume in PDF format and start applying for jobs.',
      image: 'https://goresume.io/_next/static/media/download-resume.e78d1d2b.svg',
      imageHint: 'resume download'
    }
  ];

  const faqs = [
    {
      question: 'Why is Resumake the best resume builder ever?',
      answer: 'Resumake offers a seamless experience with AI-powered suggestions, beautiful templates, and an intuitive editor to help you create a job-winning resume in minutes.'
    },
    {
      question: 'How does the AI resume builder help to create a resume?',
      answer: 'Our AI analyzes your resume for common mistakes, suggests improvements for clarity and impact, and helps you tailor your resume to specific job descriptions.'
    },
    {
      question: 'How can I make my resume better for an interview?',
      answer: 'Use our expert-reviewed templates, optimize with relevant keywords using our tools, and get AI feedback to ensure your resume is polished and professional.'
    },
    {
      question: 'Is Resumake free?',
      answer: 'Resumake offers a free plan with basic features to get you started. We also have premium plans with advanced features like more templates and in-depth AI analysis.'
    }
  ];
  
  const templates = [
    {
      src: "https://placehold.co/400x550.png",
      hint: "ATS-friendly resume"
    },
    {
        src: "https://placehold.co/400x550.png",
        hint: "professional resume"
    },
    {
        src: "https://placehold.co/400x550.png",
        hint: "modern resume"
    },
    {
        src: "https://placehold.co/400x550.png",
        hint: "creative resume"
    },
    {
        src: "https://placehold.co/400x550.png",
        hint: "minimalist resume"
    }
  ];

  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="py-12 md:py-20 bg-secondary/30">
        <div className="container px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">Make your resume as impressive as your skills.</h1>
            <p className="text-lg text-muted-foreground">Our AI-powered resume builder helps you create a professional resume in minutes that will get you noticed by recruiters.</p>
            <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-primary-foreground">
                    <Link href="/create">
                        <FileText className="mr-2 h-5 w-5" />
                        Create your resume
                    </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                    <Link href="/templates">
                        <LayoutTemplate className="mr-2 h-5 w-5" />
                        View Templates
                    </Link>
                </Button>
            </div>
            <p className="text-sm text-muted-foreground pt-4">Trusted by over 10,000+ users</p>
            <div className="flex gap-8 items-center text-muted-foreground">
              <p>IBM</p>
              <p>Microsoft</p>
              <p>Airbnb</p>
              <p>Amazon</p>
            </div>
          </div>
          <div>
            <Image src="https://goresume.io/_next/static/media/hero-image.c5e0c310.svg" data-ai-hint="resume builder illustration" alt="Resume Builder" width={600} height={500} />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Give your resume the competitive edge</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Our platform provides you with all the tools you need to create a resume that stands out from the competition.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 text-center space-y-4">
                <div className="inline-block bg-accent/10 p-3 rounded-full">{feature.icon}</div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Effortlessly make a job-worthy resume in three easy steps!</h2>
          </div>
          <div className="relative">
             <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
              {steps.map((step, index) => (
                <div key={index} className="flex flex-col items-center text-center space-y-4">
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[calc(100%_+_2rem)] md:relative md:top-auto md:left-auto md:transform-none">
                     <div className="w-12 h-12 flex items-center justify-center bg-accent text-white rounded-full text-xl font-bold mb-4">{step.step}</div>
                  </div>
                  <Image src={step.image} data-ai-hint={step.imageHint} alt={step.title} width={400} height={300} className="rounded-lg"/>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 md:py-24 bg-secondary/30">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">Frequently Asked Questions</h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="font-semibold">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-secondary/30">
        <div className="container px-4 md:px-6 text-center">
           <h2 className="text-3xl md:text-4xl font-bold">Are you ready to create your best resume?</h2>
           <p className="text-muted-foreground mt-4 mb-8 max-w-xl mx-auto">Join thousands of successful professionals who have landed their dream jobs with a resume created on Resumake.</p>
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
