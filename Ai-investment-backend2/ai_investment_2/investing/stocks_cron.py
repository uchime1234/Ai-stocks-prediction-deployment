from apscheduler.schedulers.background import BackgroundScheduler
from .fetch_market_performance import fetch_and_store_market_performance, fetch_top_movers
from .fetch_market_news import fetch_and_store_market_news
#from .train_models import train_and_predict

def start():
    scheduler = BackgroundScheduler(daemon=True)
    scheduler.add_job(fetch_and_store_market_performance, 'interval', minutes=3, id='market_performance_job')
    scheduler.add_job(fetch_top_movers, 'interval', minutes=4, id='top_movers_job')
    scheduler.add_job(fetch_and_store_market_news, "interval", hours=2)
   #scheduler.add_job(train_and_predict, 'interval', hours=24)
    scheduler.start()
    print("🕒 Market data scheduler started (updates every 24 hours).")
    
