from fastapi import FastAPI, UploadFile, Form, HTTPException
import uvicorn
import os
import traceback
from fastapi.middleware.cors import CORSMiddleware
from text_extractor import extract_text_from_file
from context_manager import store_context, clear_context, get_file_list
from ai_core import (
    chat_with_ai,
    generate_summary,
    generate_study_aids,
    detect_knowledge_gaps,
    synthesize_content
)

app = FastAPI(
    title="Synapse AI - v2",
    description="An intelligent learning partner that synthesizes knowledge and identifies gaps.",
    version="2.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins, perfect for local development
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods (GET, POST, etc.)
    allow_headers=["*"],  # Allows all headers
)

# --- Configuration ---
UPLOADS_DIR = "uploads"
os.makedirs(UPLOADS_DIR, exist_ok=True)

# --- API Endpoints ---

@app.post("/upload", summary="Upload a file, extract text, and detect knowledge gaps")
async def upload_file(user_id: str = Form(...), file: UploadFile = ...):
    """
    Accepts a file and user_id. It saves the file, extracts its text,
    appends the text to the user's context, and then analyzes the
    newly added text to find knowledge gaps.
    """
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file was uploaded.")

    file_path = os.path.join(UPLOADS_DIR, f"{user_id}_{file.filename}")

    try:
        # Save the uploaded file
        with open(file_path, "wb") as f:
            f.write(await file.read())

        # Extract text from the saved file
        extracted_text = extract_text_from_file(file_path)
        if not extracted_text or extracted_text.strip() == "Unsupported file type.":
             raise HTTPException(status_code=400, detail=f"Could not extract text from {file.filename}. It might be an unsupported file type or empty.")

        # Append the extracted text to the user's context
        store_context(user_id, extracted_text, file.filename)

        # Analyze the new text for knowledge gaps
        gaps = detect_knowledge_gaps(extracted_text)

        return {
            "status": "ok",
            "message": f"File '{file.filename}' uploaded and added to context.",
            "knowledge_gaps_found": gaps,
            "current_files_in_context": get_file_list(user_id)
        }
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"An error occurred: {str(e)}")

@app.post("/chat", summary="Chat with the AI using context or general knowledge")
async def chat(user_id: str = Form(...), query: str = Form(...), use_general_knowledge: bool = Form(False)):
    """
    Handles chat interaction. Can answer based on uploaded documents or,
    if specified, can use its general knowledge to fill in gaps.
    """
    try:
        answer = chat_with_ai(user_id, query, use_general_knowledge)
        return {"response": answer}
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail=f"No context found for user_id '{user_id}'. Please upload files first.")
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"An error occurred during chat: {str(e)}")

@app.get("/summarize/{user_id}", summary="Generate a summary of all uploaded documents")
async def get_summary(user_id: str):
    try:
        summary = generate_summary(user_id)
        return {"summary": summary}
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail=f"No context found for user_id '{user_id}'.")
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Failed to generate summary: {str(e)}")

@app.get("/study-aids/{user_id}", summary="Generate structured study aids from context")
async def get_study_aids(user_id: str):
    """
    Generates a structured study guide, key topics, FAQs, and a glossary.
    """
    try:
        aids = generate_study_aids(user_id)
        return {"study_aids": aids}
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail=f"No context found for user_id '{user_id}'.")
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Failed to generate study aids: {str(e)}")

@app.post("/synthesize", summary="Synthesize a new document from existing context")
async def synthesize(user_id: str = Form(...), goal: str = Form(...)):
    """
    Performs high-level synthesis based on all documents in the context.
    The 'goal' parameter tells the AI what kind of document to create.
    """
    try:
        synthesized_document = synthesize_content(user_id, goal)
        return {"synthesized_document": synthesized_document}
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail=f"No context found for user_id '{user_id}'.")
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Failed to synthesize content: {str(e)}")
        
@app.post("/clear-context", summary="Clear all documents for a user")
async def clear_user_context(user_id: str = Form(...)):
    """
    Deletes the context file for a user, effectively starting a new session.
    """
    try:
        clear_context(user_id)
        return {"status": "ok", "message": f"Context for user '{user_id}' has been cleared."}
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail=f"No context found for user_id '{user_id}'.")
    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"An error occurred: {str(e)}")

if __name__ == "__main__":
    # Note: Ensure Tesseract OCR and Google's Poppler are installed for full functionality.
    uvicorn.run(app, host="0.0.0.0", port=8000)
