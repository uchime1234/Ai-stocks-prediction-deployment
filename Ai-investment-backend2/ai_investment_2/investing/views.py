from django.shortcuts import render
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from .models import MarketPerformance, TopMover, MarketNews, StockPrediction, StockModelInfo
from .serilizer import TopMoverSerializer, MarketNewsSerializer

# Create your views here.



from django.http import HttpResponse

def home(request):
    return HttpResponse("Welcome to my first Django app!")



@api_view(["GET"])
@permission_classes([AllowAny])
def get_market_performance(request):
    performances = MarketPerformance.objects.order_by("-date")[:7][::-1]  # last 7 days in ascending order
    data = [
        {
            "date": perf.date.strftime("%Y-%m-%d"),
            "value": round(perf.total_market_cap / 1e9, 2),  # billions
            "benchmark": round(perf.avg_change_percent, 2)
        }
        for perf in performances
    ]
    return Response(data)



@api_view(["GET"])
@permission_classes([AllowAny])
def get_top_movers(request):
    movers = TopMover.objects.all().order_by("-change_percent")[:5]
    serializer = TopMoverSerializer(movers, many=True)
    return Response(serializer.data)

@api_view(["GET"])
@permission_classes([AllowAny])
def get_diversification(request):
    # Summarize diversification by sector
    sector_summary = {}
    movers = TopMover.objects.all()

    for mover in movers:
        sector_summary[mover.sector] = sector_summary.get(mover.sector, 0) + 1

    total = sum(sector_summary.values()) or 1
    diversification = [
        {"name": k, "value": round((v / total) * 100, 2)} for k, v in sector_summary.items()
    ]
    return Response(diversification)



@api_view(["GET"])
@permission_classes([AllowAny])
def get_market_news(request):
    news = MarketNews.objects.all().order_by("-published_at")[:9]
    serializer = MarketNewsSerializer(news, many=True)
    return Response(serializer.data)



@api_view(["GET"])
@permission_classes([AllowAny])
def get_latest_predictions(request):
    latest = StockPrediction.objects.order_by('-date')[:10]
    data = [
        {
            "ticker": p.ticker,
            "date": p.date,
            "rf_pred": round(p.rf_pred, 2),
            "lstm_pred": round(p.lstm_pred, 2),
            "avg_pred": round(p.avg_pred, 2),
            "actual": round(p.actual or 0, 2),
        }
        for p in latest
    ]
    return Response(data)

@api_view(["GET"])
@permission_classes([AllowAny])
def get_model_performance(request):
    models = StockModelInfo.objects.order_by('-trained_on')[:10]
    data = [
        {
            "ticker": m.ticker,
            "model": m.model_type,
            "rmse": round(m.rmse, 4),
            "trained_on": m.trained_on,
        }
        for m in models
    ]
    return Response(data)


