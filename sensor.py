import random
import time
import requests

# ==========================================
# CONFIGURATION
# ==========================================

# Edge Device URL
EDGE_URL = "http://127.0.0.1:5001/sensor-data"

# Generate new sensor data every 5 seconds
# Change this value to configure the frequency
SENSOR_FREQUENCY = 5


# ==========================================
# MOCK GPS LOCATIONS
# ==========================================

gps_locations = [
    {"lat": 53.3498, "lon": -6.2603},
    {"lat": 53.3440, "lon": -6.2672},
    {"lat": 53.3475, "lon": -6.2597},
    {"lat": 53.3505, "lon": -6.2655}
]


# ==========================================
# DOG ACTIVITIES
# ==========================================

activities = [
    "Sleeping",
    "Walking",
    "Running",
    "Playing"
]


# ==========================================
# SENSOR GENERATION FUNCTIONS
# ==========================================

def generate_temperature():
    return round(random.uniform(37.5, 40.5), 1)


def generate_heart_rate():
    return random.randint(70, 160)


def generate_activity():
    return random.choice(activities)


def generate_gps():
    return random.choice(gps_locations)


# ==========================================
# MAIN SENSOR SIMULATOR
# ==========================================

if __name__ == "__main__":

    print("===================================")
    print("Dog Sensor Simulator Started")
    print(
        f"Generating data every "
        f"{SENSOR_FREQUENCY} seconds"
    )
    print("===================================")

    while True:

        # Generate new sensor readings
        sensor_data = {
            "temperature": generate_temperature(),
            "heartRate": generate_heart_rate(),
            "activity": generate_activity(),
            "gps": generate_gps()
        }

        print("\n-----------------------------------")
        print("Dog Sensor Data")
        print("-----------------------------------")

        print(
            f"Temperature : "
            f"{sensor_data['temperature']} °C"
        )

        print(
            f"Heart Rate  : "
            f"{sensor_data['heartRate']} BPM"
        )

        print(
            f"Activity    : "
            f"{sensor_data['activity']}"
        )

        print(
            f"GPS         : "
            f"{sensor_data['gps']}"
        )

        # Send sensor data to Edge Device
        try:

            response = requests.post(
                EDGE_URL,
                json=sensor_data,
                timeout=5
            )

            if response.status_code == 200:
                print("Data sent to Edge Device")
            else:
                print(
                    "Edge Device Error:",
                    response.status_code
                )

        except requests.exceptions.RequestException:

            print("Edge Device is not running")

        # Wait before generating NEW sensor data
        time.sleep(SENSOR_FREQUENCY)