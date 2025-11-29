from django.apps import AppConfig


class InvestingConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'investing'
    
    def ready(self):
        """
        This runs once when Django starts.
        It will start your background APScheduler job.
        """
        from . import stocks_cron
        try:
            stocks_cron.start()
            print("✅ APScheduler started successfully")
        except Exception as e:
            print(f"⚠️ APScheduler failed to start: {e}")
