from PyPDF2 import PdfReader
from io import BytesIO


def extract_text_from_pdf(file_bytes: bytes) -> str:
    """
    Membaca isi teks dari file PDF (dari bytes, bukan path).
    """
    text = ""
    reader = PdfReader(BytesIO(file_bytes))
    for page in reader.pages:
        content = page.extract_text()
        if content:
            text += content + "\n"
    return text
