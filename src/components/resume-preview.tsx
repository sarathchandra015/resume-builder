"use client";

import type { ResumeData } from '@/lib/resume-data';
import { Card } from './ui/card';
import SavvyTemplate from '@/components/templates/savvy-template';
import ModernTemplate from '@/components/templates/modern-template';
import ClassicTemplate from '@/components/templates/classic-template';
import CreativeTemplate from '@/components/templates/creative-template';
import MinimalistTemplate from '@/components/templates/minimalist-template';
import ProfessionalTemplate from '@/components/templates/professional-template';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

interface ResumePreviewProps {
  data: ResumeData;
}

const templates = {
  savvy: SavvyTemplate,
  modern: ModernTemplate,
  classic: ClassicTemplate,
  creative: CreativeTemplate,
  minimalist: MinimalistTemplate,
  professional: ProfessionalTemplate,
};

function ResumePreviewContent({ data }: ResumePreviewProps) {
  const searchParams = useSearchParams();
  const templateName = searchParams.get('template') as keyof typeof templates || 'savvy';
  const SelectedTemplate = templates[templateName] || SavvyTemplate;

  return (
    <div id="resume-preview-container" className="w-full max-w-[8.5in]">
      <Card
        id="resume-preview"
        className="aspect-[8.5/11] w-full origin-top-left bg-white text-gray-800 shadow-2xl transition-transform duration-300"
      >
        <SelectedTemplate data={data} />
      </Card>
    </div>
  );
}

export default function ResumePreview(props: ResumePreviewProps) {
    return (
        <Suspense fallback={<div>Loading template...</div>}>
            <ResumePreviewContent {...props} />
        </Suspense>
    )
}
