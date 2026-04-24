import { BookOpen, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ActionButtonsProps {
  onGenerateSummary: () => void;
  onGenerateStudyAids: () => void;
  isLoading: boolean;
  disabled: boolean;
}

export const ActionButtons = ({
  onGenerateSummary,
  onGenerateStudyAids,
  isLoading,
  disabled,
}: ActionButtonsProps) => {
  return (
    <div className="flex gap-3 mb-6">
      <Button
        onClick={onGenerateSummary}
        disabled={disabled || isLoading}
        className="flex-1"
        variant="default"
      >
        <BookOpen className="w-4 h-4 mr-2" />
        Generate Summary
      </Button>
      <Button
        onClick={onGenerateStudyAids}
        disabled={disabled || isLoading}
        className="flex-1"
        variant="default"
      >
        <GraduationCap className="w-4 h-4 mr-2" />
        Generate Study Aids
      </Button>
    </div>
  );
};
