def start():
    from apscheduler.schedulers.background import BackgroundScheduler
    from .fetch_stocks import fetch_and_store_stock

    scheduler = BackgroundScheduler(daemon=True)
    scheduler.add_job(fetch_and_store_stock, 'interval', hours=2)
    scheduler.start()
