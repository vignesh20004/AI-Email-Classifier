import os
import pickle

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "model.pkl")
VECTORIZER_PATH = os.path.join(BASE_DIR, "vectorizer.pkl")

with open(MODEL_PATH, "rb") as f:
    model = pickle.load(f)

with open(VECTORIZER_PATH, "rb") as f:
    vectorizer = pickle.load(f)

def predict_email(text: str) -> str:
    text_vector = vectorizer.transform([text])
    prediction = model.predict(text_vector)[0]
    return "SPAM" if prediction == 1 else "NOT SPAM"