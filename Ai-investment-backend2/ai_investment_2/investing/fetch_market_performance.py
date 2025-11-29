import yfinance as yf
from datetime import date
from .models import MarketPerformance, TopMover


def fetch_and_store_market_performance():
    tickers = ["AAPL", "MSFT", "GOOGL", "AMZN", "TSLA", "NVDA", "META"]
    total_market_cap = 0
    total_volume = 0
    avg_change_percent = 0
    count = len(tickers)

    for symbol in tickers:
        stock = yf.Ticker(symbol)
        info = stock.info  # more complete than fast_info

        price = info.get("currentPrice", 0)
        prev_close = info.get("previousClose", price)
        change_percent = ((price - prev_close) / prev_close * 100) if prev_close else 0
        volume = info.get("volume", 0)
        market_cap = info.get("marketCap", 0)

        total_market_cap += market_cap
        total_volume += volume
        avg_change_percent += change_percent

    avg_change_percent = avg_change_percent / count if count else 0

    MarketPerformance.objects.update_or_create(
        date=date.today(),
        defaults={
            "total_volume": total_volume,
            "avg_change_percent": avg_change_percent,
            "total_market_cap": total_market_cap,
        },
    )
    print(f"✅ Market data updated for {date.today()}")


def fetch_top_movers():
    print("🔄 Fetching top movers...")
    TopMover.objects.all().delete()  # refresh daily

    POPULAR_TICKERS = ["AAPL", "MSFT", "GOOGL", "AMZN", "TSLA", "NVDA", "META"]

    for symbol in POPULAR_TICKERS:
        stock = yf.Ticker(symbol)
        info = stock.info

        price = info.get("currentPrice", 0)
        prev_close = info.get("previousClose", price)
        change_percent = ((price - prev_close) / prev_close * 100) if prev_close else 0
        volume = info.get("volume", 0)
        sector = info.get("sector", "Unknown")

        TopMover.objects.create(
            symbol=symbol,
            name=info.get("shortName", symbol),
            price=price,
            change_percent=round(change_percent, 2),
            volume=volume,
            sector=sector,
        )

    print("✅ Top movers updated successfully.")
