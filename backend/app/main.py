from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os
from app.routes import summarize


load_dotenv()

print("DEBUG GOOGLE_API_KEY:", os.getenv("GOOGLE_API_KEY"))


app = FastAPI(title="Gemini Summarizer API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(summarize.router)

@app.get("/")
def root():
    return {"message": "Gemini Summarizer API is running 🚀"}
