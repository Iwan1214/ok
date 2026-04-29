console.log("SCRIPT LOADED");

const supabaseUrl = "https://cqzlitjlqrbxyrplktba.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNxemxpdGpscXJieHlycGxrdGJhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0MDUyMjEsImV4cCI6MjA5Mjk4MTIyMX0.2_AP01Ma0bG7xRHMxCmjgAZ9zyrVxDZww4ztPFuJSTc";

const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

// ⭐ IMPORTANT: GLOBAL FUNCTION
window.checkIn = async function () {

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const msg = document.getElementById("msg");

  console.log("checkIn clicked");

  if (!name || !email) {
    msg.innerText = "Sila isi nama & email";
    return;
  }

  const { error } = await supabase
    .from("attendance")
    .insert([
      {
        name,
        email,
        status: "Present",
        date: new Date().toISOString().split("T")[0],
        check_in: new Date().toISOString()
      }
    ]);

  if (error) {
    msg.innerText = error.message;
  } else {
    msg.innerText = "Check In Success!";
  }
};