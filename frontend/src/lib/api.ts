const API_BASE_URL = "http://127.0.0.1:8000";

export interface UploadResponse {
  message: string;
  knowledge_gaps_found: string[];
  files_in_context: string[];
}

export interface ChatResponse {
  response: string;
  knowledge_gaps_found?: string[];
}

export interface SummaryResponse {
  summary: string;
}

export interface StudyAidsResponse {
  study_aids: string;
}

export interface SynthesizeResponse {
  synthesized_document: string;
}

export interface ClearContextResponse {
  message: string;
}

class SynapseAPI {
  /**
   * Upload a file for a user
   */
  async upload(userId: string, file: File): Promise<UploadResponse> {
    const formData = new FormData();
    formData.append("user_id", userId);
    formData.append("file", file);

    const response = await fetch(`${API_BASE_URL}/upload`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Chat with the AI
   */
  async chat(
    userId: string,
    query: string,
    useGeneralKnowledge: boolean = false
  ): Promise<ChatResponse> {
    const formData = new FormData();
    formData.append("user_id", userId);
    formData.append("query", query);
    formData.append("use_general_knowledge", String(useGeneralKnowledge));

    const response = await fetch(`${API_BASE_URL}/chat`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Chat failed: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Get a summary of all uploaded documents
   */
  async summarize(userId: string): Promise<SummaryResponse> {
    const response = await fetch(`${API_BASE_URL}/summarize/${userId}`, {
      method: "GET",
    });

    if (!response.ok) {
      throw new Error(`Summarize failed: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Get study aids for all uploaded documents
   */
  async getStudyAids(userId: string): Promise<StudyAidsResponse> {
    const response = await fetch(`${API_BASE_URL}/study-aids/${userId}`, {
      method: "GET",
    });

    if (!response.ok) {
      throw new Error(`Study aids failed: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Synthesize a new document from context
   */
  async synthesize(userId: string, goal: string): Promise<SynthesizeResponse> {
    const formData = new FormData();
    formData.append("user_id", userId);
    formData.append("goal", goal);

    const response = await fetch(`${API_BASE_URL}/synthesize`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Synthesize failed: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Clear all context for a user
   */
  async clearContext(userId: string): Promise<ClearContextResponse> {
    const formData = new FormData();
    formData.append("user_id", userId);

    const response = await fetch(`${API_BASE_URL}/clear-context`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Clear context failed: ${response.statusText}`);
    }

    return response.json();
  }
}

export const api = new SynapseAPI();
