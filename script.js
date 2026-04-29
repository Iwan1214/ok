const supabaseUrl = "https://cqzlitjlqrbxyrplktba.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNxemxpdGpscXJieHlycGxrdGJhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0MDUyMjEsImV4cCI6MjA5Mjk4MTIyMX0.2_AP01Ma0bG7xRHMxCmjgAZ9zyrVxDZww4ztPFuJSTc";

const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

// 🔁 LOAD SENSOR DATA
async function loadSensor() {

  const { data, error } = await supabase
    .from("sensor_data")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1);

  if (error) {
    console.log(error);
    return;
  }

  if (data && data.length > 0) {
    document.getElementById("temp").innerText = data[0].temp + " °C";
    document.getElementById("hum").innerText = data[0].humidity + " %";
  }
}

// 🔄 AUTO REFRESH (REAL-TIME STYLE)
setInterval(loadSensor, 2000);
loadSensor();

// 🤖 SIMPLE AUTOMATION (HOME ASSISTANT STYLE)
async function automation() {

  const { data } = await supabase
    .from("sensor_data")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1);

  if (!data || !data.length) return;

  let temp = data[0].temp;

  if (temp > 30) {
    document.getElementById("status").innerText = "🔥 HOT - FAN SHOULD ON";
  } else if (temp < 25) {
    document.getElementById("status").innerText = "❄️ COOL - NORMAL";
  } else {
    document.getElementById("status").innerText = "⚡ STABLE";
  }
}

setInterval(automation, 3000);
automation();