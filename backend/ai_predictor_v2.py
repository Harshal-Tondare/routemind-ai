import pandas as pd
from sklearn.ensemble import IsolationForest
from sklearn.preprocessing import StandardScaler
import warnings
warnings.filterwarnings('ignore')

class SupplyChainAI:
    def __init__(self):
        # Increased estimators for better accuracy on real data
        self.model = IsolationForest(n_estimators=200, contamination=0.08, random_state=42)
        self.scaler = StandardScaler()
        self.is_trained = False
        self.feature_columns = ['weather_severity', 'traffic_delay_mins', 'port_congestion_index']

    def train_from_csv(self, file_path):
        """
        Loads data, cleans it, and trains the anomaly detection model.
        """
        print(f"Loading dataset from {file_path}...")
        try:
            df = pd.read_csv(file_path)
            
            # Preprocessing
            df = df.dropna(subset=self.feature_columns)
            training_data = df[self.feature_columns]
            
            # Scale the data
            scaled_data = self.scaler.fit_transform(training_data)
            
            # Train the model
            self.model.fit(scaled_data)
            self.is_trained = True
            print("AI Model Training Complete on dataset.")
            
        except Exception as e:
            print(f"Error loading data: {e}")

    def predict_real_time(self, current_telemetry):
        if not self.is_trained:
            return {"error": "Model not trained."}
            
        # Scale incoming real-time data using the same scaler
        scaled_input = self.scaler.transform([current_telemetry])
        
        prediction = self.model.predict(scaled_input)
        risk_score = 1 - (self.model.decision_function(scaled_input)[0] + 0.5)
        
        return {
            "bottleneck_predicted": bool(prediction[0] == -1),
            "risk_level": "HIGH" if prediction[0] == -1 else "LOW",
            "risk_score": max(0.0, min(1.0, float(risk_score)))
        }