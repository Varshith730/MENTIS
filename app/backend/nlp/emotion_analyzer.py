from textblob import TextBlob

def analyze_emotion(text: str):
    if not text:
        return 0.0

    polarity = TextBlob(text).sentiment.polarity
    score = (polarity + 1) / 2  # normalize 0–1
    return round(score, 2)
