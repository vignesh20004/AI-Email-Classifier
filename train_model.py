import os
import pickle
import pandas as pd
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB

url = "https://raw.githubusercontent.com/justmarkham/pycon-2016-tutorial/master/data/sms.tsv"
df = pd.read_csv(url, sep="\t", header=None, names=["label", "message"])

df["label"] = df["label"].map({"ham": 0, "spam": 1})

vectorizer = CountVectorizer()
X = vectorizer.fit_transform(df["message"])
y = df["label"]

model = MultinomialNB()
model.fit(X, y)

save_dir = os.path.join("backend", "app")

with open(os.path.join(save_dir, "model.pkl"), "wb") as f:
    pickle.dump(model, f)

with open(os.path.join(save_dir, "vectorizer.pkl"), "wb") as f:
    pickle.dump(vectorizer, f)

print("Model and vectorizer saved successfully.")