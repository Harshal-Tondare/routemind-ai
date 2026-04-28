import pandas as pd
import numpy as np

def generate_training_data(filename="supply_chain_training.csv"):
    """
    Generates a realistic dataset for the AI to learn what 'Normal' looks like,
    so it can detect 'Anomalies' (Bottlenecks).
    """
    np.random.seed(42)
    n_samples = 5000

    # Normal conditions (85% of the time)
    normal_weather = np.random.normal(loc=20, scale=10, size=int(n_samples * 0.85))
    normal_traffic = np.random.normal(loc=30, scale=15, size=int(n_samples * 0.85))
    normal_port = np.random.normal(loc=50, scale=20, size=int(n_samples * 0.85))

    # Bottleneck conditions (15% of the time - storms, accidents, port strikes)
    bad_weather = np.random.normal(loc=85, scale=10, size=int(n_samples * 0.15))
    bad_traffic = np.random.normal(loc=90, scale=10, size=int(n_samples * 0.15))
    bad_port = np.random.normal(loc=95, scale=5, size=int(n_samples * 0.15))

    # Combine arrays
    weather = np.concatenate([normal_weather, bad_weather])
    traffic = np.concatenate([normal_traffic, bad_traffic])
    port = np.concatenate([normal_port, bad_port])

    # Ensure no values exceed realistic bounds (0 to 100)
    weather = np.clip(weather, 0, 100)
    traffic = np.clip(traffic, 0, 100)
    port = np.clip(port, 0, 100)

    # Create DataFrame and shuffle
    df = pd.DataFrame({
        'weather_severity': weather,
        'traffic_delay_mins': traffic,
        'port_congestion_index': port
    })
    df = df.sample(frac=1).reset_index(drop=True)
    
    df.to_csv(filename, index=False)
    print(f"Dataset generated and saved as {filename}. Ready for AI training.")

if __name__ == "__main__":
    generate_training_data()