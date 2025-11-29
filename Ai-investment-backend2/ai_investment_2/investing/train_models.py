"""
import os
import numpy as np
import pandas as pd
import yfinance as yf
from datetime import datetime, timedelta
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_squared_error
from sklearn.preprocessing import MinMaxScaler
import joblib
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Dropout
from tensorflow.keras.callbacks import EarlyStopping
import django
from .models import StockModelInfo, StockPrediction
from django.utils import timezone
import os


if not django.apps.apps.ready:
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'ai_investment_2.settings')
    django.setup()


MODELS_DIR = "models"
os.makedirs(MODELS_DIR, exist_ok=True)

TICKERS = ["AAPL", "TSLA", "MSFT", "AMZN", "GOOGL"]

def train_and_predict():
    for ticker in TICKERS:
        print(f"\n📊 Training models for {ticker}...")

        data = yf.download(ticker, start="2018-01-01", end=datetime.now().strftime("%Y-%m-%d"))
        data.reset_index(inplace=True)
        data["Target"] = data["Close"].shift(-1)
        data.dropna(inplace=True)

        X = data[["Open", "High", "Low", "Close", "Volume"]]
        y = data["Target"]

        # ---------- Random Forest ----------
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        rf = RandomForestRegressor(n_estimators=150, random_state=42)
        rf.fit(X_train, y_train)
        rf_pred = rf.predict(X_test)
        rf_rmse = np.sqrt(mean_squared_error(y_test, rf_pred))
        joblib.dump(rf, f"{MODELS_DIR}/{ticker}_rf.pkl")

        # ---------- LSTM ----------
        scaler = MinMaxScaler()
        scaled_X = scaler.fit_transform(X)
        lookback = 60
        X_seq, y_seq = [], []
        for i in range(lookback, len(scaled_X)):
            X_seq.append(scaled_X[i - lookback:i])
            y_seq.append(y.values[i])

        X_seq, y_seq = np.array(X_seq), np.array(y_seq)
        split = int(0.8 * len(X_seq))
        X_train, X_test = X_seq[:split], X_seq[split:]
        y_train, y_test = y_seq[:split], y_seq[split:]

        lstm = Sequential([
            LSTM(64, return_sequences=True, input_shape=(X_train.shape[1], X_train.shape[2])),
            Dropout(0.2),
            LSTM(32),
            Dropout(0.2),
            Dense(1)
        ])
        lstm.compile(optimizer="adam", loss="mse")
        early_stop = EarlyStopping(monitor="loss", patience=3, restore_best_weights=True)
        lstm.fit(X_train, y_train, epochs=15, batch_size=32, verbose=0, callbacks=[early_stop])

        lstm_pred = lstm.predict(X_test)
        lstm_rmse = np.sqrt(mean_squared_error(y_test, lstm_pred))

        lstm.save(f"{MODELS_DIR}/{ticker}_lstm.h5")
        joblib.dump(scaler, f"{MODELS_DIR}/{ticker}_scaler.pkl")

        # ---------- Save model info ----------
        StockModelInfo.objects.create(
            ticker=ticker,
            model_type="RandomForest",
            rmse=rf_rmse,
        )
        StockModelInfo.objects.create(
            ticker=ticker,
            model_type="LSTM",
            rmse=lstm_rmse,
        )

        # ---------- Save latest prediction ----------
        last_60 = X.values[-60:]
        scaled_last = scaler.transform(last_60)
        X_input = np.expand_dims(scaled_last, axis=0)
        lstm_next = lstm.predict(X_input)[0][0]
        rf_next = rf.predict([last_60[-1]])[0]
        avg_next = (rf_next + lstm_next) / 2

        StockPrediction.objects.update_or_create(
            ticker=ticker,
            date=datetime.now().date(),
            defaults={
                "rf_pred": rf_next,
                "lstm_pred": lstm_next,
                "avg_pred": avg_next,
                "actual": float(data["Close"].iloc[-1]),
                "created_at": timezone.now(),
            },
        )

        print(f"✅ {ticker}: RF RMSE={rf_rmse:.4f}, LSTM RMSE={lstm_rmse:.4f}, Next Pred={avg_next:.2f}")

if __name__ == "__main__":
    train_and_predict()
    print("\n🎉 All models trained and predictions stored successfully!")
"""