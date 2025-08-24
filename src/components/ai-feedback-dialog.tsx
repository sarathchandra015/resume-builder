import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ScrollArea } from "./ui/scroll-area";
import type { ResumeFeedbackOutput } from "@/ai/flows/ai-resume-feedback";

interface AiFeedbackDialogProps {
  feedback: ResumeFeedbackOutput | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AiFeedbackDialog({ feedback, open, onOpenChange }: AiFeedbackDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">AI Resume Feedback</DialogTitle>
          <DialogDescription>
            Here are some suggestions to improve your resume.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] p-1">
            <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap p-4 bg-secondary/50 rounded-md">
                {feedback?.feedback}
            </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
