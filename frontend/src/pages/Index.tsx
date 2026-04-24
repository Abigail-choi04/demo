import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { FileUpload } from "@/components/FileUpload";
import { FileList } from "@/components/FileList";
import KnowledgeGaps from '../components/KnowledgeGaps';
import { SessionManager } from "@/components/SessionManager";
import { ActionButtons } from "@/components/ActionButtons";
import { SynthesisForm } from "@/components/SynthesisForm";
import { ChatInterface } from "@/components/ChatInterface";
import { ResultsDisplay } from "@/components/ResultsDisplay";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [userId, setUserId] = useState<string>("");
  const [files, setFiles] = useState<string[]>([]);
  const [knowledgeGaps, setKnowledgeGaps] = useState<string[]>([]);
  const [results, setResults] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Get or create user_id
    let storedUserId = localStorage.getItem("synapse_user_id");
    if (!storedUserId) {
      storedUserId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem("synapse_user_id", storedUserId);
    }
    setUserId(storedUserId);
  }, []);

  const handleUploadSuccess = (gaps: string[], uploadedFiles: string[]) => {
    setKnowledgeGaps(gaps);
    setFiles(uploadedFiles);
  };

  const handleClearSession = () => {
    setFiles([]);
    setKnowledgeGaps([]);
    setResults(null);
  };

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    try {
      const data = await api.summarize(userId);
      setResults(data.summary);
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate summary",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateStudyAids = async () => {
    setIsLoading(true);
    try {
      const data = await api.getStudyAids(userId);
      setResults(data.study_aids);
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate study aids",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSynthesize = async (goal: string) => {
    setIsLoading(true);
    try {
      const data = await api.synthesize(userId, goal);
      setResults(data.synthesized_document);
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to synthesize document",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (query: string, useGeneralKnowledge: boolean) => {
    setIsLoading(true);
    try {
      const data = await api.chat(userId, query, useGeneralKnowledge);
      setResults(data.response);
      
      // Update knowledge gaps if new ones were found
      if (data.knowledge_gaps_found && data.knowledge_gaps_found.length > 0) {
        setKnowledgeGaps(prev => [...prev, ...data.knowledge_gaps_found!]);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send message",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (!userId) {
    return null;
  }

  const hasDocuments = files.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <Header />
      
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[30%_70%] gap-6 h-[calc(100vh-120px)]">
          {/* Left Column - Control Panel */}
          <div className="flex flex-col gap-6 overflow-y-auto">
            <FileUpload 
              userId={userId} 
              onUploadSuccess={handleUploadSuccess}
            />
            
            <FileList files={files} />
            
            <KnowledgeGaps gaps={knowledgeGaps} />
            
            <SessionManager 
              userId={userId} 
              onClearSession={handleClearSession}
            />
          </div>

          {/* Right Column - Interaction Area */}
          <div className="flex flex-col gap-6 overflow-y-auto">
            <ActionButtons
              onGenerateSummary={handleGenerateSummary}
              onGenerateStudyAids={handleGenerateStudyAids}
              isLoading={isLoading}
              disabled={!hasDocuments}
            />

            <SynthesisForm
              onSynthesize={handleSynthesize}
              isLoading={isLoading}
              disabled={!hasDocuments}
            />

            <ResultsDisplay content={results} isLoading={isLoading} />

            <ChatInterface
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
              disabled={!hasDocuments}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
