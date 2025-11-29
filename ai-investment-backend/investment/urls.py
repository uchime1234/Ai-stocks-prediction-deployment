from django.urls import path
from . import views

urlpatterns = [
    path('api/register/', views.register_user, name='register'),
    path('api/login/', views.login_user, name='login'),
    path('latest/', views.latest_stock, name='latest'),
    path('api/chat/', views.ai_chat, name='ai_chat'),
    path('api/chat/history/', views.chat_history, name='chat_history'),
    path('api/token/', views.debug_token, name='debug_token'),
    
]
