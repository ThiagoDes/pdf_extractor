# services/pdf_service.py
import os
import shutil
import pdfplumber
from fastapi import UploadFile

def validate_pdf(file: UploadFile):
    if not file.filename.lower().endswith(".pdf"):
        raise ValueError("Arquivo precisa ser PDF")

def save_pdf(file: UploadFile, filename: str) -> str:
    storage_dir = os.path.join(os.path.dirname(__file__), "..", "storage", "pdf")
    os.makedirs(storage_dir, exist_ok=True)
    temp_path = os.path.join(storage_dir, filename)

    with open(temp_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    return temp_path

def extract_text_from_pdf(path: str) -> str:
    texto = ""
    with pdfplumber.open(path) as pdf:
        for page in pdf.pages:
            texto += page.extract_text() or ""
    return texto

def save_and_extract(file: UploadFile) -> str:
    
    validate_pdf(file)

    temp_path = save_pdf(file, file.filename)
    return extract_text_from_pdf(temp_path)
