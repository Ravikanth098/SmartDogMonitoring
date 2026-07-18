// ==========================================
// AWS API GATEWAY ENDPOINT
// ==========================================

const API_URL =
    "https://4gb1ow8vm4.execute-api.us-east-1.amazonaws.com/dog-data";


// Chart variables

let temperatureChart;

let heartRateChart;


// ==========================================
// CHART DEFAULT CONFIGURATION
// ==========================================

Chart.defaults.color =
    "#94a3b8";

Chart.defaults.borderColor =
    "rgba(148, 163, 184, 0.1)";


// ==========================================
// FETCH DATA FROM AWS
// ==========================================

async function fetchDogData() {

    try {

        const response =
            await fetch(API_URL);


        if (!response.ok) {

            throw new Error(
                "API Error: "
                + response.status
            );

        }


        const data =
            await response.json();


        console.log(
            "Sensor Data:",
            data
        );


        // Cloud is connected

        document.getElementById(
            "cloudStatus"
        ).innerText =
            "● CONNECTED";


        if (
            !Array.isArray(data)
            ||
            data.length === 0
        ) {

            console.log(
                "No sensor data found"
            );

            return;

        }


        // ==================================
        // SORT DATA
        // ==================================

        data.sort(
            (
                a,
                b
            ) =>

                new Date(
                    b.timestamp
                )
                -

                new Date(
                    a.timestamp
                )

        );


        // Latest sensor record

        const latest =
            data[0];


        // ==================================
        // UPDATE SENSOR CARDS
        // ==================================

        document.getElementById(
            "temperature"
        ).innerText =

            latest.temperature
            + " °C";


        document.getElementById(
            "heartRate"
        ).innerText =

            latest.heartRate
            + " BPM";


        document.getElementById(
            "activity"
        ).innerText =

            latest.activity;


        document.getElementById(
            "gps"
        ).innerText =

            formatGPS(
                latest.gps
            );


        document.getElementById(
            "alert"
        ).innerText =

            latest.alert;


        document.getElementById(
            "timestamp"
        ).innerText =

            latest.timestamp;


        // ==================================
        // HEALTH STATUS
        // ==================================

        updateHealthStatus(
            latest.alert
        );


        // ==================================
        // CHART DATA
        // ==================================

        const recentData =

            data
            .slice(
                0,
                15
            )
            .reverse();


        const labels =

            recentData.map(

                item =>

                    getTimeOnly(
                        item.timestamp
                    )

            );


        const temperatures =

            recentData.map(

                item =>

                    Number(
                        item.temperature
                    )

            );


        const heartRates =

            recentData.map(

                item =>

                    Number(
                        item.heartRate
                    )

            );


        // Update charts

        updateCharts(

            labels,

            temperatures,

            heartRates

        );


    }

    catch (error) {


        console.error(

            "Failed to fetch data:",

            error

        );


        // Cloud disconnected

        document.getElementById(
            "cloudStatus"
        ).innerText =

            "● DISCONNECTED";

    }

}


// ==========================================
// HEALTH STATUS
// ==========================================

function updateHealthStatus(
    alert
) {

    const mainStatus =

        document.getElementById(
            "mainHealthStatus"
        );


    const message =

        document.getElementById(
            "healthMessage"
        );


    const alertText =

        document.getElementById(
            "alert"
        );


    const alertCard =

        document.getElementById(
            "alertCard"
        );


    if (
        alert === "Normal"
    ) {

        mainStatus.innerText =
            "DOG IS HEALTHY";

        mainStatus.style.color =
            "#4ade80";


        message.innerText =
            "All monitored health indicators are normal.";


        alertText.style.color =
            "#4ade80";


        alertCard.style.borderColor =
            "rgba(34, 197, 94, 0.5)";

    }


    else if (
        alert === "Emergency"
    ) {

        mainStatus.innerText =
            "CRITICAL HEALTH ALERT";

        mainStatus.style.color =
            "#ef4444";


        message.innerText =
            "Immediate attention required.";


        alertText.style.color =
            "#ef4444";


        alertCard.style.borderColor =
            "#ef4444";

    }


    else {

        mainStatus.innerText =
            "HEALTH WARNING";

        mainStatus.style.color =
            "#f59e0b";


        message.innerText =
            "Abnormal sensor reading detected by Fog Node.";


        alertText.style.color =
            "#f59e0b";


        alertCard.style.borderColor =
            "rgba(245, 158, 11, 0.7)";

    }

}


// ==========================================
// FORMAT GPS
// ==========================================

function formatGPS(
    gps
) {

    if (
        typeof gps === "object"
    ) {

        return (

            gps.lat
            + ", "
            + gps.lon

        );

    }


    return gps;

}


// ==========================================
// GET TIME FROM TIMESTAMP
// ==========================================

function getTimeOnly(
    timestamp
) {

    if (
        !timestamp
    ) {

        return "";

    }


    const parts =

        timestamp.split(
            " "
        );


    if (
        parts.length > 1
    ) {

        return parts[1];

    }


    return timestamp;

}


// ==========================================
// UPDATE CHARTS
// ==========================================

function updateCharts(

    labels,

    temperatures,

    heartRates

) {


    // ======================================
    // TEMPERATURE CHART
    // ======================================

    if (
        temperatureChart
    ) {

        temperatureChart.destroy();

    }


    const tempContext =

        document
        .getElementById(
            "temperatureChart"
        )
        .getContext(
            "2d"
        );


    const tempGradient =

        tempContext
        .createLinearGradient(

            0,

            0,

            0,

            300

        );


    tempGradient.addColorStop(

        0,

        "rgba(59, 130, 246, 0.4)"

    );


    tempGradient.addColorStop(

        1,

        "rgba(59, 130, 246, 0)"

    );


    temperatureChart =

        new Chart(

            tempContext,

            {

                type:
                    "line",


                data: {

                    labels:
                        labels,


                    datasets: [

                        {

                            label:
                                "Temperature °C",


                            data:
                                temperatures,


                            borderColor:
                                "#3b82f6",


                            backgroundColor:
                                tempGradient,


                            fill:
                                true,


                            tension:
                                0.4,


                            borderWidth:
                                3,


                            pointRadius:
                                4,


                            pointBackgroundColor:
                                "#60a5fa"

                        }

                    ]

                },


                options: {

                    responsive:
                        true,


                    maintainAspectRatio:
                        false,


                    plugins: {

                        legend: {

                            display:
                                false

                        }

                    },


                    scales: {

                        x: {

                            grid: {

                                display:
                                    false

                            }

                        },


                        y: {

                            beginAtZero:
                                false

                        }

                    }

                }

            }

        );


    // ======================================
    // HEART RATE CHART
    // ======================================

    if (
        heartRateChart
    ) {

        heartRateChart.destroy();

    }


    const heartContext =

        document
        .getElementById(
            "heartRateChart"
        )
        .getContext(
            "2d"
        );


    const heartGradient =

        heartContext
        .createLinearGradient(

            0,

            0,

            0,

            300

        );


    heartGradient.addColorStop(

        0,

        "rgba(239, 68, 68, 0.4)"

    );


    heartGradient.addColorStop(

        1,

        "rgba(239, 68, 68, 0)"

    );


    heartRateChart =

        new Chart(

            heartContext,

            {

                type:
                    "line",


                data: {

                    labels:
                        labels,


                    datasets: [

                        {

                            label:
                                "Heart Rate BPM",


                            data:
                                heartRates,


                            borderColor:
                                "#ef4444",


                            backgroundColor:
                                heartGradient,


                            fill:
                                true,


                            tension:
                                0.4,


                            borderWidth:
                                3,


                            pointRadius:
                                4,


                            pointBackgroundColor:
                                "#f87171"

                        }

                    ]

                },


                options: {

                    responsive:
                        true,


                    maintainAspectRatio:
                        false,


                    plugins: {

                        legend: {

                            display:
                                false

                        }

                    },


                    scales: {

                        x: {

                            grid: {

                                display:
                                    false

                            }

                        },


                        y: {

                            beginAtZero:
                                false

                        }

                    }

                }

            }

        );

}


// ==========================================
// INITIAL DATA LOAD
// ==========================================

fetchDogData();


// ==========================================
// AUTO REFRESH
// Every 5 seconds
// ==========================================

setInterval(

    fetchDogData,

    5000

);