
"use client";

import { useState, Suspense } from "react";
import type { ResumeData } from "@/lib/resume-data";
import { initialResumeData } from "@/lib/resume-data";
import ResumeForm from "@/components/resume-form";
import ResumePreview from "@/components/resume-preview";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Eye, Wand2, Download, Loader2 } from "lucide-react";
import { getResumeFeedbackAction } from "./actions";
import type { ResumeFeedbackOutput } from "@/ai/flows/ai-resume-feedback";
import { AiFeedbackDialog } from "@/components/ai-feedback-dialog";


function CreatePageContents() {
  const [data, setData] = useState<ResumeData>(initialResumeData);
  const [isFeedbackLoading, setFeedbackLoading] = useState(false);
  const [feedback, setFeedback] = useState<ResumeFeedbackOutput | null>(null);

  const handleGetFeedback = async () => {
    setFeedbackLoading(true);
    setFeedback(null);
    const resumeText = `
      Name: ${data.personalInfo.name}
      Contact: ${data.personalInfo.email}, ${data.personalInfo.phone}
      Summary: ${data.summary}
      Experience: ${data.experience.map(exp => `${exp.role} at ${exp.company}: ${exp.description}`).join('\n')}
      Education: ${data.education.map(edu => `${edu.degree} from ${edu.institution}`).join('\n')}
      Skills: ${data.skills.join(', ')}
    `;
    const result = await getResumeFeedbackAction({ resumeText });
    setFeedback(result);
    setFeedbackLoading(false);
  };
  
  const handleDownload = async () => {
    const html2pdf = (await import('html2pdf.js')).default;
    const element = document.getElementById("resume-preview");
    const opt = {
      margin: 0,
      filename: "resume.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };
    html2pdf().set(opt).from(element).save();
  };


  return (
      <div className="grid md:grid-cols-1 lg:grid-cols-[1fr_1.1fr] min-h-[calc(100vh-var(--header-height))]">
        <div className="lg:h-[calc(100vh-var(--header-height))] lg:overflow-y-auto p-4 sm:p-6 md:p-8 bg-card no-print">
          <div className="max-w-3xl mx-auto">
             <ResumeForm data={data} setData={setData} />
          </div>
        </div>
        <div className="hidden lg:flex flex-col items-center p-4 sm:p-6 md:p-8 bg-secondary/50 lg:h-[calc(100vh-var(--header-height))] lg:overflow-y-auto">
            <div className="w-full max-w-[8.5in] flex-shrink-0 no-print">
                <div className="flex justify-end gap-2 mb-4">
                    <Button onClick={handleGetFeedback} disabled={isFeedbackLoading}>
                        {isFeedbackLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                        AI Feedback
                    </Button>
                    <Button onClick={handleDownload} variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Download
                    </Button>
                </div>
            </div>
            <ResumePreview data={data} />
        </div>
        <div className="lg:hidden fixed bottom-4 right-4 no-print">
            <Sheet>
                <SheetTrigger asChild>
                    <Button size="icon" className="rounded-full h-14 w-14 shadow-lg">
                        <Eye className="h-6 w-6" />
                    </Button>
                </SheetTrigger>
                <SheetContent side="bottom" className="h-[90vh] p-0 flex flex-col">
                    <SheetHeader className="p-4 border-b">
                      <SheetTitle className="sr-only">Resume Preview</SheetTitle>
                       <div className="flex justify-end gap-2">
                          <Button onClick={handleGetFeedback} disabled={isFeedbackLoading} size="sm">
                              {isFeedbackLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                              AI Feedback
                          </Button>
                          <Button onClick={handleDownload} variant="outline" size="sm">
                              <Download className="mr-2 h-4 w-4" />
                              Download
                          </Button>
                      </div>
                    </SheetHeader>
                    <div className="flex-1 h-full overflow-y-auto bg-secondary/50 p-4 pt-4">
                        <ResumePreview data={data} />
                    </div>
                </SheetContent>
            </Sheet>
        </div>
        <AiFeedbackDialog feedback={feedback} open={!!feedback} onOpenChange={() => setFeedback(null)} />
      </div>
  );
}

export default function CreatePage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <CreatePageContents />
        </Suspense>
    )
}
