import google.generativeai as genai
import os
from context_manager import get_context
from dotenv import load_dotenv
# Load environment variables from a .env file if present
load_dotenv()

# --- Configuration ---
# It's best practice to use environment variables for API keys.
API_KEY = os.getenv("GOOGLE_API_KEY")
if not API_KEY:
    raise ValueError("GOOGLE_API_KEY environment variable not set, please check your .env file.")

genai.configure(api_key=API_KEY)
model = genai.GenerativeModel("models/gemini-2.5-flash")

def _call_gemini(prompt: str) -> str:
    """A helper function to call the generative model and handle errors."""
    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        return f"An error occurred while communicating with the AI model: {e}"

def chat_with_ai(user_id: str, user_query: str, use_general_knowledge: bool) -> str:
    """Generates an AI response, switching between context-only and general knowledge."""
    context = get_context(user_id)
    
    if use_general_knowledge:
        prompt = f"""You are Synapse, an expert learning assistant. Answer the user's question.
First, try to find the answer within the provided context. If you use it, mention the source file.
If the answer isn't in the context, use your general knowledge to provide a comprehensive explanation.

--- CONTEXT ---
{context}
--- END OF CONTEXT ---

Question: {user_query}

Answer:"""
    else:
        prompt = f"""You are Synapse, a study assistant. Your ONLY job is to answer questions based on the provided context.
If the information is not in the context, you MUST state that and nothing more.
Do not use any external knowledge.

--- CONTEXT ---
{context}
--- END OF CONTEXT ---

Question: {user_query}

Answer:"""
        
    return _call_gemini(prompt)

def generate_summary(user_id: str) -> str:
    context = get_context(user_id)
    prompt = f"""Based on the entire context provided below, which contains text from multiple documents, generate a concise yet comprehensive summary. 
The summary should highlight the key points, main themes, and important findings from all sources combined.

--- CONTEXT ---
{context}
--- END OF CONTEXT ---

Summary:"""
    return _call_gemini(prompt)

def generate_study_aids(user_id: str) -> str:
    context = get_context(user_id)
    prompt = f"""You are an expert at creating study materials. Based on the context below, generate the following four sections:
1.  **Study Guide:** A structured outline of the content.
2.  **Key Topics:** A bulleted list of the most important concepts.
3.  **FAQs:** A list of likely questions and their answers based on the material.
4.  **Glossary:** A list of key terms and their definitions as found in the text.

Format the output clearly with headings for each section.

--- CONTEXT ---
{context}
--- END OF CONTEXT ---

Study Aids:"""
    return _call_gemini(prompt)

def detect_knowledge_gaps(text: str) -> str:
    """Analyzes a single piece of text for potential gaps."""
    prompt = f"""Analyze the following text and act as a proactive learning assistant. Your task is to identify and list potential 'knowledge gaps'.
A knowledge gap is any concept, term, or acronym that is mentioned but not fully explained, or that requires prerequisite knowledge to understand.

List the gaps you find as a simple bulleted list. If you find no gaps, state that.

--- TEXT TO ANALYZE ---
{text}
--- END OF ANALYSIS ---

Identified Gaps:"""
    return _call_gemini(prompt)

def synthesize_content(user_id: str, goal: str) -> str:
    context = get_context(user_id)
    prompt = f"""You are a master at synthesizing disparate information into a single, coherent narrative.
Your task is to use all the information in the provided context to create a new document that accomplishes the following user-defined goal.
Do not just list facts; create a new, well-structured, and easy-to-read document with logical transitions.

**User Goal:** "{goal}"

--- CONTEXT ---
{context}
--- END OF CONTEXT ---

Synthesized Document:"""
    return _call_gemini(prompt)
