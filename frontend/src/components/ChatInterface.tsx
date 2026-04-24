import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";

interface ChatInterfaceProps {
  onSendMessage: (query: string, useGeneralKnowledge: boolean) => void;
  isLoading: boolean;
  disabled: boolean;
}

export const ChatInterface = ({
  onSendMessage,
  isLoading,
  disabled,
}: ChatInterfaceProps) => {
  const [query, setQuery] = useState("");
  const [useGeneralKnowledge, setUseGeneralKnowledge] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSendMessage(query.trim(), useGeneralKnowledge);
      setQuery("");
    }
  };

  return (
    <Card className="p-4">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="space-y-2">
          <Label htmlFor="chat-query">Ask a Question</Label>
          <Input
            id="chat-query"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What would you like to know?"
            disabled={disabled || isLoading}
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Checkbox
            id="use-general-knowledge"
            checked={useGeneralKnowledge}
            onCheckedChange={(checked) => setUseGeneralKnowledge(checked as boolean)}
            disabled={disabled || isLoading}
          />
          <Label
            htmlFor="use-general-knowledge"
            className="text-sm font-normal cursor-pointer"
          >
            Use General Knowledge
          </Label>
        </div>

        <Button
          type="submit"
          disabled={disabled || isLoading || !query.trim()}
          className="w-full"
        >
          <Send className="w-4 h-4 mr-2" />
          Send
        </Button>
      </form>
    </Card>
  );
};
