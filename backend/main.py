from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from ai_predictor_v2 import SupplyChainAI

app = FastAPI(title="RouteMind AI API")

# Allow your React app to communicate with the FastAPI server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize and train AI on startup
ai_engine = SupplyChainAI()
ai_engine.train_from_csv("supply_chain_training.csv")

class TransitTelemetry(BaseModel):
    current_node: str
    destination: str
    weather_severity: float
    traffic_index: float
    hub_capacity_utilization: float

@app.post("/analyze_and_route")
async def analyze_transit_data(data: TransitTelemetry):
    # 1. Feed real-time data to AI
    telemetry_data = [data.weather_severity, data.traffic_index, data.hub_capacity_utilization]
    ai_analysis = ai_engine.predict_real_time(telemetry_data)
    
    # 2. Simple fallback routing logic for the prototype
    optimized_path = ["Hub_A", "Hub_C"] if ai_analysis.get('bottleneck_predicted') else ["Hub_A", "Hub_B", "Hub_C"]
    
    return {
        "status": "Success",
        "ai_insights": {**ai_analysis, "problem_node": data.current_node if ai_analysis.get('bottleneck_predicted') else None},
        "action_taken": "Rerouted" if ai_analysis.get('bottleneck_predicted') else "Maintained Course",
        "optimized_route": {
            "path": optimized_path,
            "adjusted_eta_hours": 14 if ai_analysis.get('bottleneck_predicted') else 9
        }
    }