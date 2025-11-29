from django.shortcuts import render
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
import requests
from django.contrib.auth.models import User
from .models import StockPerformance
from .serilizers import StockPerformanceSerializer
from django.contrib.auth import authenticate
from django.contrib.auth.hashers import make_password
from rest_framework_simplejwt.tokens import RefreshToken
import requests
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from django.conf import settings
from .models import ChatMessage
from .serilizers import ChatMessageSerializer

# Create your views here.



GROQ_NO = "Your groq api key"
GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"


@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):
    data = request.data
    username = data.get('username')
    email = data.get('email')
    password = data.get('password')

    if not username or not password:
        return Response({"error": "Username and password required"}, status=status.HTTP_400_BAD_REQUEST)

    if User.objects.filter(username=username).exists():
        return Response({"error": "Username already exists"}, status=status.HTTP_400_BAD_REQUEST)

    user = User.objects.create(
        username=username,
        email=email,
        password=make_password(password)
    )

    return Response({"message": "User registered successfully"}, status=status.HTTP_201_CREATED)


@api_view(['POST'])
@permission_classes([AllowAny])
def login_user(request):
    email = request.data.get('email')
    password = request.data.get('password')
    try:
        user = User.objects.get(email=email)
    except User.DoesNotExist:
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

    user = authenticate(username=user.username, password=password)
    if user:
        refresh = RefreshToken.for_user(user)
        return Response({
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            'username': user.username,
            'email': user.email,
        })
    else:
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)



@api_view(["GET"])
@permission_classes([AllowAny])
def latest_stock(request):
    stock = StockPerformance.objects.order_by("-timestamp").first()
    if not stock:
        return Response({"message":"No stock data"}, status=404)
    return Response(StockPerformanceSerializer(stock).data)



@api_view(["POST"])
@permission_classes([IsAuthenticated])
def ai_chat(request):
    """
    Receives a user prompt, sends it to Groq API, stores both user and AI responses.
    """
    user = request.user
    prompt = request.data.get("prompt")

    if not prompt:
        return Response({"error": "Prompt is required"}, status=status.HTTP_400_BAD_REQUEST)

    # Save user message
    user_msg = ChatMessage.objects.create(user=user, role="user", content=prompt)

    headers = {
        "Authorization": f"Bearer {GROQ_NO}",
        "Content-Type": "application/json",
    }

    payload = {
        "model": "llama-3.3-70b-versatile",
        "messages": [
            {"role": "system", "content": "You are a professional AI investment advisor assistant."},
            {"role": "user", "content": prompt},
        ],
        "temperature": 0.7,
        "max_tokens": 500,
    }

    try:
        response = requests.post(GROQ_API_URL, headers=headers, json=payload, timeout=30)
        data = response.json()

        # Log the response to your terminal for debugging
        print("🧠 Groq API raw response:", data)

        # Safely extract text
        ai_text = data.get("choices", [{}])[0].get("message", {}).get("content", "")

        if not ai_text:
            raise ValueError(f"Invalid Groq API response: {data}")

    except Exception as e:
        print("❌ Groq API error:", str(e))
        ai_text = "Sorry, I couldn't reach the AI service right now."

    # Save AI response
    ai_msg = ChatMessage.objects.create(user=user, role="ai", content=ai_text)

    # Return both messages
    return Response({
        "user_message": ChatMessageSerializer(user_msg).data,
        "ai_message": ChatMessageSerializer(ai_msg).data,
    })



@api_view(["GET"])
@permission_classes([IsAuthenticated])
def chat_history(request):
    user = request.user
    chats = ChatMessage.objects.filter(user=user).order_by("created_at")
    serializer = ChatMessageSerializer(chats, many=True)
    return Response(serializer.data)

@api_view(["GET"])
@permission_classes([AllowAny])
def debug_token(request):
    token = request.headers.get("Authorization")
    print("🔹 Incoming token:", token)
    return Response({"token": token})
