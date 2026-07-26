# Smart Dog Health Monitoring System using Edge, Fog and AWS Cloud

## Project Overview

This project was developed as part of the **Fog and Edge Computing** module for the MSc in Cloud Computing at the National College of Ireland.

The system demonstrates how Edge Computing, Fog Computing and AWS Serverless services can work together to monitor a dog's health in near real time. Sensor data is generated using a Python simulator, analysed locally by a Fog node, and then stored in the cloud using AWS services. A responsive web dashboard displays the latest health information and historical trends.

## Features

- Simulated IoT sensors
- Temperature monitoring
- Heart rate monitoring
- GPS tracking
- Activity monitoring
- Local Fog processing
- Immediate emergency alert detection
- Configurable sensor generation frequency
- Configurable cloud dispatch frequency
- AWS Serverless backend
- Responsive dashboard
- GitHub integrated CI/CD deployment using AWS Amplify

## System Architecture
Sensor Simulator
        │
        ▼
   Edge Layer
        │
        ▼
    Fog Layer
(Local Processing)
        │
        ▼
 Amazon API Gateway
        │
        ▼
 AWS Lambda (dog)
        │
        ▼
 Amazon DynamoDB
        │
        ▼
 Responsive Dashboard

## Technologies Used

### Programming

- Python
- HTML5
- CSS3
- JavaScript

### AWS Services

- Amazon API Gateway
- AWS Lambda
- Amazon DynamoDB
- AWS Amplify

### Libraries

- Flask
- Requests
- Chart.js

---

## Project Structure
SmartDogMonitoring/
│
├── sensor.py
├── edge.py
├── fog.py
│
├── dashboard/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── README.md
└── amplify.yml

---

## How It Works

1. The sensor simulator generates temperature, heart rate, GPS and activity data.

2. The Edge layer receives the sensor readings.

3. The Fog layer analyses the readings locally.

4. If an abnormal condition is detected, the data is immediately sent to AWS.

5. Normal sensor data is transmitted according to the configured cloud dispatch interval.

6. API Gateway forwards requests to AWS Lambda.

7. Lambda stores processed records in DynamoDB.

8. The dashboard retrieves data through the REST API and displays live health information.

## Running the Project

### Clone Repository

```bash
git clone https://github.com/yourusername/SmartDogMonitoring.git
```

---

### Install Dependencies

```bash
pip install flask requests
```

---

### Start the Components

Run each service in a separate terminal.

Sensor

```bash
python sensor.py
```

Edge

```bash
python edge.py
```

Fog

```bash
python fog.py
```

Dashboard

```bash
cd dashboard
python -m http.server 8000
```

Open

```
http://localhost:8000
```

---

## AWS Backend

The cloud backend consists of:

- Amazon API Gateway
- AWS Lambda (dog)
- Amazon DynamoDB (DogHealthData)

The REST API accepts sensor data using the POST endpoint and returns stored records through the GET endpoint.

---

## CI/CD

The project is connected to GitHub using AWS Amplify.

Whenever changes are pushed to the **main** branch, AWS Amplify automatically builds and deploys the latest version of the dashboard.

---

## Future Improvements

- MQTT communication
- Amazon SQS integration
- AWS IoT Core
- CloudWatch monitoring
- User authentication
- Push notifications
- Multiple dog support
- Mobile application

---

## Author
Ravikanth Jakkamsetti

MSc Cloud Computing

National College of Ireland

2026
