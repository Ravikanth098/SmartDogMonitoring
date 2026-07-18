from flask import Flask, request, jsonify
import requests
import time
from datetime import datetime

app = Flask(__name__)


# ==========================================
# CONFIGURATION
# ==========================================

# AWS API Gateway POST endpoint
AWS_URL = (
    "https://4gb1ow8vm4.execute-api."
    "us-east-1.amazonaws.com/dog-data"
)

# Normal data dispatch interval in seconds
CLOUD_DISPATCH_RATE = 10

# Store time of last normal cloud dispatch
last_dispatch_time = 0


# ==========================================
# SEND DATA TO AWS
# ==========================================

def send_to_cloud(processed_data):

    try:

        response = requests.post(
            AWS_URL,
            json=processed_data,
            timeout=10
        )

        if response.status_code == 200:

            print("Data successfully sent to AWS")
            print(
                "AWS Response:",
                response.text
            )

        else:

            print(
                "AWS Error:",
                response.status_code
            )

            print(
                "AWS Response:",
                response.text
            )

    except requests.exceptions.RequestException as e:

        print(
            "Cloud connection error:",
            e
        )


# ==========================================
# RECEIVE DATA FROM EDGE
# ==========================================

@app.route("/process-data", methods=["POST"])
def process_data():

    global last_dispatch_time

    # Receive sensor data from Edge
    data = request.get_json()

    temperature = data["temperature"]

    heart_rate = data["heartRate"]


    # ======================================
    # FOG PROCESSING
    # ======================================

    alert = "Normal"

    # Critical health conditions

    if temperature > 39.5 and heart_rate > 150:

        alert = "Emergency"

    elif temperature > 39.5:

        alert = "Fever Detected"

    elif heart_rate > 150:

        alert = "High Heart Rate"


    # ======================================
    # CREATE PROCESSED PAYLOAD
    # ======================================

    processed_data = {

        "temperature":
        temperature,

        "heartRate":
        heart_rate,

        "activity":
        data["activity"],

        "gps":
        data["gps"],

        "alert":
        alert,

        "timestamp":
        datetime.now().strftime(
            "%Y-%m-%d %H:%M:%S"
        )
    }


    print("\n========== FOG NODE ==========")

    print("Processed Data")

    print(processed_data)


    # ======================================
    # CLOUD DISPATCH LOGIC
    # ======================================

    current_time = time.time()

    # Send alerts immediately
    if alert != "Normal":

        print(
            "Alert detected - "
            "Immediate cloud dispatch"
        )

        send_to_cloud(
            processed_data
        )

        # Reset dispatch timer
        last_dispatch_time = current_time


    # Send normal data based on dispatch rate
    elif (
        current_time - last_dispatch_time
        >= CLOUD_DISPATCH_RATE
    ):

        print(
            "Normal scheduled "
            "cloud dispatch"
        )

        send_to_cloud(
            processed_data
        )

        last_dispatch_time = current_time


    # Process locally but don't send yet
    else:

        remaining = (
            CLOUD_DISPATCH_RATE
            - (
                current_time
                - last_dispatch_time
            )
        )

        print(
            "Processed locally by Fog Node."
        )

        print(
            f"Next cloud dispatch in "
            f"{round(remaining, 1)} seconds"
        )


    return jsonify({

        "status":
        "success",

        "alert":
        alert

    }), 200


# ==========================================
# HEALTH CHECK
# ==========================================

@app.route("/")
def home():

    return "Smart Dog Fog Node Running"


# ==========================================
# START FOG NODE
# ==========================================

if __name__ == "__main__":

    print(
        "Smart Dog Fog Node Started"
    )

    print(
        f"Cloud Dispatch Rate: "
        f"{CLOUD_DISPATCH_RATE} seconds"
    )

    app.run(
        host="127.0.0.1",
        port=5002,
        debug=True,
        use_reloader=False
    )