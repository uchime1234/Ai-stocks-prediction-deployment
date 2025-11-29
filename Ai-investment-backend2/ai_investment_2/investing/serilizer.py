from rest_framework import serializers
from .models import TopMover, MarketNews


class TopMoverSerializer(serializers.ModelSerializer):
    class Meta:
        model = TopMover
        fields = "__all__"



class MarketNewsSerializer(serializers.ModelSerializer):
    class Meta:
        model = MarketNews
        fields = ["title", "summary", "source", "url", "published_at", "impact"]



