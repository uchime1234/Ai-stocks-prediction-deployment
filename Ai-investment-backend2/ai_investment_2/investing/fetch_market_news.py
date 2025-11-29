import requests
from textblob import TextBlob
from datetime import datetime
from .models import MarketNews

FINNHUB_NO = "d3qirf9r01quv7kb2lcgd3qirf9r01quv7kb2ld0"  # Get one free at https://finnhub.io/

def fetch_and_store_market_news():
    print("🔄 Fetching latest market news...")
    url = f"https://finnhub.io/api/v1/news?category=general&token={FINNHUB_NO}"
    response = requests.get(url)
    
    if response.status_code != 200:
        print("⚠️ Failed to fetch news:", response.text)
        return

    articles = response.json()[:20]  # top 20 recent news
    MarketNews.objects.all().delete()

    for article in articles:
        title = article.get("headline", "")
        summary = article.get("summary", "")
        published = article.get("datetime", 0)
        date = datetime.fromtimestamp(published)
        source = article.get("source", "Unknown")

        # Sentiment analysis
        blob = TextBlob(title + " " + summary)
        polarity = blob.sentiment.polarity
        if polarity > 0.1:
            impact = "positive"
        elif polarity < -0.1:
            impact = "negative"
        else:
            impact = "neutral"

        MarketNews.objects.create(
            title=title,
            summary=summary,
            source=source,
            url=article.get("url", "#"),
            published_at=date,
            impact=impact,
            sentiment_score=polarity,
        )

    print("✅ News updated successfully.")
