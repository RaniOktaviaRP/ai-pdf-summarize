import os
import google.generativeai as genai
from fastapi import APIRouter, UploadFile, File, HTTPException
from dotenv import load_dotenv
from app.utils.pdf_utils import extract_text_from_pdf
import requests

router = APIRouter(prefix="/summarize", tags=["Summarization"])

load_dotenv()
API_KEY = os.getenv("GOOGLE_API_KEY")
if not API_KEY:
    raise RuntimeError("GOOGLE_API_KEY tidak ditemukan di .env")

genai.configure(api_key=API_KEY)
model = genai.GenerativeModel("gemini-2.0-flash")

MAX_FILE_SIZE = 10 * 1024 * 1024  


@router.post("/")
async def summarize_pdf(file: UploadFile = File(...)):
    """
    Endpoint untuk upload dan ringkas file PDF.
    """

    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="File harus berformat PDF.")

    contents = await file.read()
    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="Ukuran file melebihi batas 10MB.")

    try:
        text = extract_text_from_pdf(contents)
        if not text.strip():
            raise HTTPException(status_code=400, detail="Teks di dalam PDF kosong atau tidak bisa dibaca.")
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Gagal membaca PDF: {str(e)}")

    prompt = (
        "Kamu adalah asisten AI yang membantu meringkas dokumen.\n"
        "Tolong ringkas teks berikut dalam Bahasa Indonesia, maksimal 5 paragraf, "
        "dengan gaya formal dan mudah dipahami:\n\n"
        f"{text[:12000]}"
    )

    try:
        response = model.generate_content(prompt)
        return {"status": "success", "summary": response.text}

    except requests.exceptions.ConnectionError:
        raise HTTPException(status_code=503, detail="Koneksi internet tidak tersedia.")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Gagal menghasilkan ringkasan: {str(e)}")
