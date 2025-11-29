import requests
from .models import StockPerformance

RES_NO = "N57WAJF407TK1QRJ"

def fetch_and_store_stock():
    # --- Fetch top gainers/losers/actives ---
    market_url = f"https://www.alphavantage.co/query?function=TOP_GAINERS_LOSERS&apikey={RES_NO}"
    market_response = requests.get(market_url)
    market_data = market_response.json()
    print("Market data fetched")

    # --- Extract top gainer ---
    top_gainer = market_data.get("top_gainers", [{}])[0]
    top_loser = market_data.get("top_losers", [{}])[0]
    most_active = market_data.get("most_actively_traded", [{}])[0]

    # --- Fetch AI confidence via NEWS_SENTIMENT ---
    sentiment_url = f"https://www.alphavantage.co/query?function=NEWS_SENTIMENT&apikey={RES_NO}&sort=LATEST"
    sentiment_response = requests.get(sentiment_url)
    sentiment_data = sentiment_response.json()
    print("Sentiment data fetched")

    # Get stock with highest AI confidence score
    ai_confident_stock = None
    max_confidence = 0.0
    for feed in sentiment_data.get("feed", []):
        if "ticker_sentiment" in feed and len(feed["ticker_sentiment"]) > 0:
            for t in feed["ticker_sentiment"]:
                confidence = float(t.get("ticker_sentiment_score", 0))
                if confidence > max_confidence:
                    max_confidence = confidence
                    ai_confident_stock = {
                        "ticker": t["ticker"],
                        "confidence": confidence
                    }

    # --- Store in DB ---
    if top_gainer and "ticker" in top_gainer:
        StockPerformance.objects.create(
            symbol=top_gainer["ticker"],
            price=float(top_gainer.get("price", 0)),
            change_percent=float(top_gainer.get("change_percentage", "0").replace("%", "")),
            market_cap=int(float(top_gainer.get("market_cap", 0))),
            category="Top Gainer"
        )

    if top_loser and "ticker" in top_loser:
        StockPerformance.objects.create(
            symbol=top_loser["ticker"],
            price=float(top_loser.get("price", 0)),
            change_percent=float(top_loser.get("change_percentage", "0").replace("%", "")),
            market_cap=int(float(top_loser.get("market_cap", 0))),
            category="Top Loser"
        )

    if most_active and "ticker" in most_active:
        StockPerformance.objects.create(
            symbol=most_active["ticker"],
            price=float(most_active.get("price", 0)),
            change_percent=float(most_active.get("change_percentage", "0").replace("%", "")),
            market_cap=int(float(most_active.get("market_cap", 0))),
            category="Most Active"
        )

    if ai_confident_stock:
        StockPerformance.objects.create(
            symbol=ai_confident_stock["ticker"],
            price=0.0,
            change_percent=0.0,
            market_cap=0,
            ai_confidence=float(ai_confident_stock["confidence"]) * 100,
            category="AI Confidence Leader"
        )

    print("Stocks successfully saved to DB ✅")
