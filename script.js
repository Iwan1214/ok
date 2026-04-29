let light = false;
let fan = false;

// dummy sensor data
function updateSensor() {
  document.getElementById("temp").innerText =
    (20 + Math.random() * 10).toFixed(1) + " °C";

  document.getElementById("hum").innerText =
    (40 + Math.random() * 20).toFixed(1) + " %";
}

setInterval(updateSensor, 2000);
updateSensor();

function toggleLight() {
  light = !light;
  document.getElementById("lightStatus").innerText =
    light ? "ON" : "OFF";
}

function toggleFan() {
  fan = !fan;
  document.getElementById("fanStatus").innerText =
    fan ? "ON" : "OFF";
}