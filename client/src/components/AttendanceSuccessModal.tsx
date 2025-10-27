import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import successImage from "@assets/generated_images/Success_checkmark_with_confetti_721cbf87.png";

interface AttendanceSuccessModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  className?: string;
  timestamp?: string;
  testId?: string;
}

export function AttendanceSuccessModal({
  open,
  onOpenChange,
  className = "Computer Science 101",
  timestamp,
  testId = "success-modal",
}: AttendanceSuccessModalProps) {
  const displayTime = timestamp || new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md" data-testid={testId}>
        <DialogHeader>
          <DialogTitle className="text-center text-2xl">
            Attendance Marked!
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center gap-6 py-6">
          <img
            src={successImage}
            alt="Success"
            className="w-32 h-32 object-contain"
          />
          <div className="bg-green-500/10 p-4 rounded-2xl">
            <CheckCircle2 className="h-12 w-12 text-green-500" />
          </div>
          <div className="text-center">
            <p className="font-semibold text-lg mb-1" data-testid={`${testId}-class`}>
              {className}
            </p>
            <p className="text-sm text-muted-foreground" data-testid={`${testId}-time`}>
              Marked at {displayTime}
            </p>
          </div>
          <Button
            className="w-full"
            onClick={() => onOpenChange(false)}
            data-testid={`${testId}-close`}
          >
            Done
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
