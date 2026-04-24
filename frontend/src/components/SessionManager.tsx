import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";

interface SessionManagerProps {
  userId: string;
  onClearSession: () => void;
}

export const SessionManager = ({ userId, onClearSession }: SessionManagerProps) => {
  const { toast } = useToast();

  const handleClearSession = async () => {
    try {
      await api.clearContext(userId);

      toast({
        title: "Session cleared",
        description: "Your context has been reset.",
      });

      onClearSession();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to clear session",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="p-6 border-t">
      <Button
        variant="outline"
        className="w-full"
        onClick={handleClearSession}
      >
        <RotateCcw className="w-4 h-4 mr-2" />
        Clear Session
      </Button>
    </div>
  );
};
