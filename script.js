/* FUNCTION TO CONVERT 24H TO 12H FORMAT */
function formatTime(time){
    let [hour, minute] = time.split(":");
    hour = parseInt(hour);

    let period = hour >= 12 ? "PM" : "AM";
    hour = hour % 12 || 12;

    return `${hour}:${minute} ${period}`;
}

/* GET PRAYER TIMES FUNCTION */
function getPrayerTimes(){
    const city = document.getElementById("city").value;

    if(city === ""){
        alert("City name likho 😅");
        return;
    }

    fetch(`https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Pakistan&method=2`)
    .then(res => res.json())
    .then(data => {

        if(data.code !== 200){
            document.getElementById("times").innerHTML = "❌ City not found";
            return;
        }

        const t = data.data.timings;

        document.getElementById("times").innerHTML = `
            <div class="time-box"><span>🌅 Fajr</span><span>${formatTime(t.Fajr)}</span></div>
            <div class="time-box"><span>☀️ Dhuhr</span><span>${formatTime(t.Dhuhr)}</span></div>
            <div class="time-box"><span>🌤️ Asr</span><span>${formatTime(t.Asr)}</span></div>
            <div class="time-box"><span>🌇 Maghrib</span><span>${formatTime(t.Maghrib)}</span></div>
            <div class="time-box"><span>🌙 Isha</span><span>${formatTime(t.Isha)}</span></div>
        `;
    })
    .catch(()=>{
        document.getElementById("times").innerHTML = "⚠️ Error fetching data";
    });
}