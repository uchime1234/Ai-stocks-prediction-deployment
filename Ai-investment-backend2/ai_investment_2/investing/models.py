from django.db import models


class MarketPerformance(models.Model):
    date = models.DateField(auto_now_add=True, unique=True)
    total_volume = models.FloatField()
    avg_change_percent = models.FloatField()
    total_market_cap = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Market Performance - {self.date}"


class TopMover(models.Model):
    symbol = models.CharField(max_length=10)
    name = models.CharField(max_length=100, null=True, blank=True)
    price = models.FloatField()
    change_percent = models.FloatField()
    volume = models.BigIntegerField()
    sector = models.CharField(max_length=50, null=True, blank=True)
    last_updated = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.symbol} - {self.change_percent}%"
    

class MarketNews(models.Model):
     
    title = models.CharField(max_length=300)
    summary = models.TextField()
    source = models.CharField(max_length=100, null=True, blank=True)
    url = models.URLField(max_length=300, null=True, blank=True)
    published_at = models.DateTimeField()
    impact = models.CharField(max_length=20, choices=[("positive", "Positive"), ("negative", "Negative"), ("neutral", "Neutral")])
    sentiment_score = models.FloatField(default=0)

    def __str__(self):
        return self.title

class StockModelInfo(models.Model):
    ticker = models.CharField(max_length=10)
    model_type = models.CharField(max_length=50)  # RandomForest or LSTM
    rmse = models.FloatField()
    trained_on = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.ticker} - {self.model_type}"
    
    

class StockPrediction(models.Model):
    ticker = models.CharField(max_length=10)
    date = models.DateField()
    rf_pred = models.FloatField()
    lstm_pred = models.FloatField()
    actual = models.FloatField(null=True, blank=True)  # true close price
    avg_pred = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ("ticker", "date")

    def __str__(self):
        return f"{self.ticker} ({self.date})"


