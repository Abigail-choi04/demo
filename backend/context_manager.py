import os

CONTEXT_DIR = "uploads"
os.makedirs(CONTEXT_DIR, exist_ok=True)

def get_context_filepath(user_id: str) -> str:
    """Generates the file path for a user's context file."""
    return os.path.join(CONTEXT_DIR, f"{user_id}_context.txt")

def store_context(user_id: str, text: str, filename: str):
    """
    Appends the text from a new file to the user's context file.
    Includes a header to delineate content from different files.
    """
    file_path = get_context_filepath(user_id)
    with open(file_path, "a", encoding="utf-8") as f:
        f.write(f"\n\n--- CONTENT FROM FILE: {filename} ---\n\n")
        f.write(text)
    print(f"Appended context from '{filename}' for user '{user_id}'.")

def get_context(user_id: str) -> str:
    """Retrieves the full combined context for a user."""
    file_path = get_context_filepath(user_id)
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"No context file found for user_id: {user_id}")
    
    with open(file_path, "r", encoding="utf-8") as f:
        return f.read()

def clear_context(user_id: str):
    """Deletes the context file and all associated uploads for a user."""
    context_file = get_context_filepath(user_id)
    if os.path.exists(context_file):
        os.remove(context_file)
        # Also remove the uploaded source files
        for item in os.listdir(CONTEXT_DIR):
            if item.startswith(f"{user_id}_"):
                os.remove(os.path.join(CONTEXT_DIR, item))
        print(f"Cleared all context and files for user '{user_id}'.")
    else:
        raise FileNotFoundError(f"No context to clear for user_id: {user_id}")

def get_file_list(user_id: str) -> list:
    """Returns a list of files uploaded by the user."""
    files = []
    for item in os.listdir(CONTEXT_DIR):
        if item.startswith(f"{user_id}_") and not item.endswith("_context.txt"):
            # Remove the user_id prefix for a cleaner name
            files.append(item.replace(f"{user_id}_", "", 1))
    return files
