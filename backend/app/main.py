from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.gmail_service import fetch_emails
from app.ml_service import predict_email

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Email Classifier API is working"}

@app.get("/emails")
def get_emails():
    emails = fetch_emails(max_results=10)

    results = []
    for email in emails:
        results.append({
            "email_preview": email[:200],
            "prediction": predict_email(email)
        })

    return results