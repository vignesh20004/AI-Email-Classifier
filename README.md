# 🚀 AI Email Classifier Dashboard

A full-stack AI-powered email classification system that integrates with Gmail, detects spam using Machine Learning, and visualizes results in a modern React dashboard.

---

## ✨ Features

- 📬 Gmail API Integration (real-time email fetching)
- 🧠 Spam Detection using Machine Learning (Naive Bayes)
- ⚡ FastAPI Backend
- 🌐 React Frontend Dashboard
- 📊 Analytics (Spam vs Not Spam chart)
- 🔍 Search Emails
- 🎯 Filter (All / Spam / Not Spam)
- 🎨 Premium UI (Dark Hero + Gradient Cards)

---

## 🏗️ Tech Stack

### Backend
- Python
- FastAPI
- Scikit-learn
- Gmail API

### Frontend
- React (Vite)
- Axios
- Recharts

---

## 📁 Project Structure
email-classifier-app/
│
├── backend/
│ ├── app/
│ │ ├── main.py
│ │ ├── gmail_service.py
│ │ ├── ml_service.py
│ │ ├── model.pkl
│ │ └── vectorizer.pkl
│ │
│ ├── credentials.json
│ ├── requirements.txt
│ └── test_gmail.py
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── App.jsx
│ │ └── index.css
│ │
│ ├── package.json
│ └── vite.config.js
│
├── train_model.py
└── README.md
---

## ⚙️ Setup Instructions

### 1️⃣ Clone Repository

git clone https://github.com/your-username/AI-Email-Classifier.git
cd AI-Email-Classifier

### 2️⃣ Backend Setup
cd backend
pip install -r requirements.txt
python -m uvicorn app.main:app --reload

Backend runs on:

http://127.0.0.1:8000/docs

### 3️⃣ Frontend Setup
cd frontend
npm install
npm run dev

Frontend runs on:
http://localhost:5173

### 🔐 Gmail API Setup
- Go to Google Cloud Console
- Enable Gmail API
- Create OAuth Credentials
- Download credentials.json
- Place it inside:
    backend/credentials.json
- Add your Gmail to Test Users

## 🧠 Model Training
python train_model.py

### 🚀 Future Improvements
🤖 BERT-based NLP model
🌙 Dark Mode Toggle
☁️ Deployment (Render + Netlify)
🔐 Authentication system

--- 

### 👨‍💻 Author

Vighnesh M

---