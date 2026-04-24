import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";

interface SynthesisFormProps {
  onSynthesize: (goal: string) => void;
  isLoading: boolean;
  disabled: boolean;
}

export const SynthesisForm = ({
  onSynthesize,
  isLoading,
  disabled,
}: SynthesisFormProps) => {
  const [goal, setGoal] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (goal.trim()) {
      onSynthesize(goal.trim());
      setGoal("");
    }
  };

  return (
    <Card className="p-4 mb-6">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="space-y-2">
          <Label htmlFor="synthesis-goal">Synthesis Goal</Label>
          <Input
            id="synthesis-goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="e.g., Create a research paper outline combining all concepts..."
            disabled={disabled || isLoading}
          />
        </div>
        <Button
          type="submit"
          disabled={disabled || isLoading || !goal.trim()}
          className="w-full"
        >
          <Sparkles className="w-4 h-4 mr-2" />
          Synthesize Document
        </Button>
      </form>
    </Card>
  );
};
