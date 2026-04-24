import { File } from "lucide-react";
import { Card } from "@/components/ui/card";

interface FileListProps {
  files: string[];
}

export const FileList = ({ files }: FileListProps) => {
  return (
    <Card className="p-6">
      <h2 className="text-lg font-semibold text-foreground mb-4">Documents</h2>
      
      {files.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">
          No documents uploaded yet
        </p>
      ) : (
        <div className="space-y-2">
          {files.map((file, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
            >
              <File className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-sm text-foreground truncate">{file}</span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};
