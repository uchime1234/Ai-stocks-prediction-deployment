
from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('api/performance/', views.get_market_performance, name='marketperformance'),
    path("api/top_movers/", views.get_top_movers),
    path("api/diversification/", views.get_diversification),
    path("api/news/", views.get_market_news, name="market-news"),
    path("api/predictions/", views.get_latest_predictions),
    path("api/models/", views.get_model_performance),



]
