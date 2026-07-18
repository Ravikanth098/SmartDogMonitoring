from flask import Flask, request, jsonify
import requests

app = Flask(__name__)

# Fog Node URL
FOG_URL = "http://127.0.0.1:5002/process-data"

@app.route('/sensor-data', methods=['POST'])
def receive_sensor_data():

    data = request.get_json()

    print("\n========== EDGE DEVICE ==========")
    print("Received Sensor Data")

    print(f"Temperature : {data['temperature']} °C")
    print(f"Heart Rate  : {data['heartRate']} BPM")
    print(f"Activity    : {data['activity']}")
    print(f"GPS         : {data['gps']}")

    # Validate data

    if data["temperature"] < 0 or data["temperature"] > 60:
        return jsonify({"error": "Invalid Temperature"}), 400

    if data["heartRate"] < 0:
        return jsonify({"error": "Invalid Heart Rate"}), 400

    print("Data Validated")

    # Send to Fog Node

    try:

        requests.post(FOG_URL, json=data)

        print("Forwarded to Fog Node")

    except:

        print("Fog Node Offline")

    return jsonify({

        "message": "Data received successfully"

    })


if __name__ == "__main__":
    app.run(port=5001)