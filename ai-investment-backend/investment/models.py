from django.db import models
from django.contrib.auth.models import User

# Create your models here.

class StockPerformance(models.Model):
    symbol = models.CharField(max_length=16)
    price = models.FloatField()
    change_percent = models.FloatField(null=True, blank=True)
    market_cap = models.FloatField(null=True, blank=True)
    ai_confidence = models.FloatField(default=0.0)
    category = models.CharField(max_length=64, null=True, blank=True)
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.symbol} @ {self.timestamp}"
    


class ChatMessage(models.Model):
    ROLE_CHOICES = [
        ("user", "User"),
        ("ai", "AI"),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="chat_messages")
    role = models.CharField(max_length=10, choices=ROLE_CHOICES)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} ({self.role}): {self.content[:50]}"