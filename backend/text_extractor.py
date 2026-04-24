import os
import pytesseract
from PIL import Image
import PyPDF2
from pptx import Presentation
from docx import Document
from pdf2image import convert_from_path

# --- Configuration for Tesseract ---
# On Windows, you might need to set the path to the Tesseract executable.
# On Linux/macOS, if installed via a package manager, this is often not needed.
try:
    pytesseract.pytesseract.tesseract_cmd = r"C:\Program Files\Tesseract-OCR\tesseract.exe"
except Exception:
    print("Tesseract not found at the specified path. OCR for images will fail.")


def extract_text_from_image(file_path: str) -> str:
    """Extracts text from an image file using Tesseract OCR."""
    try:
        return pytesseract.image_to_string(Image.open(file_path))
    except Exception as e:
        return f"[Error during OCR: {str(e)}]"

def extract_text_from_pdf(file_path: str) -> str:
    """
    Extracts text from a PDF. It tries direct text extraction first, then
    falls back to OCR for any images or scanned pages.
    NOTE: Requires 'poppler' to be installed for the OCR fallback.
    """
    text = ""
    # 1. Direct text extraction
    try:
        with open(file_path, "rb") as f:
            reader = PyPDF2.PdfReader(f)
            for i, page in enumerate(reader.pages):
                page_text = page.extract_text()
                if page_text:
                    text += f"\n--- TEXT FROM PAGE {i+1} ---\n" + page_text
    except Exception as e:
        text += f"[Error reading PDF text stream: {e}]\n"

    # 2. OCR fallback for images/scanned content
    try:
        images = convert_from_path(file_path)
        for i, img in enumerate(images):
            # Only OCR if the page didn't yield much text, to avoid redundancy
            if f"--- TEXT FROM PAGE {i+1} ---" not in text:
                print(f"Performing OCR on PDF page {i+1}...")
                text += f"\n--- OCR FROM PAGE {i+1} ---\n"
                text += pytesseract.image_to_string(img)
    except Exception as e:
        print(f"PDF to image conversion failed: {e}. Ensure 'poppler' is in your system's PATH.")

    return text

def extract_text_from_ppt(file_path: str) -> str:
    """Extracts text from a PowerPoint presentation."""
    prs = Presentation(file_path)
    text = ""
    for slide in prs.slides:
        for shape in slide.shapes:
            if hasattr(shape, "text"):
                text += shape.text + "\n"
    return text

def extract_text_from_docx(file_path: str) -> str:
    """Extracts text from a Word document."""
    doc = Document(file_path)
    return "\n".join([p.text for p in doc.paragraphs])

def extract_text_from_file(file_path: str) -> str:
    """Dispatcher function to call the correct text extractor."""
    _, ext = os.path.splitext(file_path)
    ext = ext.lower()
    
    if ext == ".pdf":
        return extract_text_from_pdf(file_path)
    elif ext in [".jpg", ".jpeg", ".png"]:
        return extract_text_from_image(file_path)
    elif ext == ".pptx":
        return extract_text_from_ppt(file_path)
    elif ext == ".docx":
        return extract_text_from_docx(file_path)
    elif ext == ".txt":
        with open(file_path, 'r', encoding='utf-8') as f:
            return f.read()
    else:
        return "Unsupported file type."
