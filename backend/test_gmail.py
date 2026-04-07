from app.gmail_service import fetch_emails

emails = fetch_emails()

for i, email in enumerate(emails, start=1):
    print(f"\n--- Email {i} ---\n")
    print(email[:300])