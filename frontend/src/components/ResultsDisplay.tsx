import { Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import ReactMarkdown from "react-markdown";

interface ResultsDisplayProps {
  content: string | null;
  isLoading: boolean;
}

export const ResultsDisplay = ({ content, isLoading }: ResultsDisplayProps) => {
  if (isLoading) {
    return (
      <Card className="p-8 flex-1 flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-8 h-8 text-primary animate-spin mx-auto" />
          <p className="text-sm text-muted-foreground">
            Synapse is thinking...
          </p>
        </div>
      </Card>
    );
  }

  if (!content) {
    return (
      <Card className="p-8 flex-1 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-6xl">🧠</div>
          <h2 className="text-2xl font-semibold text-foreground">
            Ready to Learn
          </h2>
          <p className="text-muted-foreground max-w-md">
            Upload your documents to get started. Then ask questions, generate summaries, 
            create study guides, or synthesize new documents from your knowledge base.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-8 flex-1 overflow-y-auto">
      <div className="prose prose-slate max-w-none dark:prose-invert">
        <ReactMarkdown
          components={{
            h1: ({ children }) => (
              <h1 className="text-3xl font-bold text-foreground mb-4">{children}</h1>
            ),
            h2: ({ children }) => (
              <h2 className="text-2xl font-semibold text-foreground mt-6 mb-3">{children}</h2>
            ),
            h3: ({ children }) => (
              <h3 className="text-xl font-semibold text-foreground mt-4 mb-2">{children}</h3>
            ),
            p: ({ children }) => (
              <p className="text-foreground mb-4 leading-relaxed">{children}</p>
            ),
            ul: ({ children }) => (
              <ul className="list-disc list-inside mb-4 space-y-2 text-foreground">{children}</ul>
            ),
            ol: ({ children }) => (
              <ol className="list-decimal list-inside mb-4 space-y-2 text-foreground">{children}</ol>
            ),
            li: ({ children }) => (
              <li className="text-foreground">{children}</li>
            ),
            strong: ({ children }) => (
              <strong className="font-semibold text-foreground">{children}</strong>
            ),
            code: ({ children }) => (
              <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">{children}</code>
            ),
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </Card>
  );
};
