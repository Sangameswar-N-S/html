function getTimePeriod(hours){

    if(hours >= 5 && hours < 12){
        return "🌅 Morning";
    }
    else if(hours >= 12 && hours < 17){
        return "☀️ Afternoon";
    }
    else if(hours >= 17 && hours < 21){
        return "🌆 Evening";
    }
    else{
        return "🌙 Night";
    }

}
const worldCities = [

    // ================= Asia =================
    { flag:"🇮🇳", name:"India", zone:"Asia/Kolkata", image:"tajmahal.jpg" },
    { flag:"🇯🇵", name:"Tokyo", zone:"Asia/Tokyo", image:"tokyo_tower.jpg" },
    { flag:"🇰🇷", name:"Seoul", zone:"Asia/Seoul", image:"Nseoultower.jpg" },
    { flag:"🇨🇳", name:"Shanghai", zone:"Asia/Shanghai", image:"orientalpearltowershanghai.jpg" },
    { flag:"🇭🇰", name:"Hong Kong", zone:"Asia/Hong_Kong", image:"Victoria_Harbour.jpg" },
    { flag:"🇸🇬", name:"Singapore", zone:"Asia/Singapore", image:"mbs_singapore.jpg" },
    { flag:"🇹🇭", name:"Bangkok", zone:"Asia/Bangkok", image:"Wat_Arun.jpg" },
    { flag:"🇮🇩", name:"Jakarta", zone:"Asia/Jakarta", image:"gelorabungkarnostadium.jpg" },
    { flag:"🇵🇭", name:"Manila", zone:"Asia/Manila", image:"RizalMonument.jpg" },
    { flag:"🇦🇪", name:"Dubai", zone:"Asia/Dubai", image:"burj_khalifa.jpg" },
    { flag:"🇸🇦", name:"Riyadh", zone:"Asia/Riyadh", image:"KingdomCentreTower.jpg" },
    { flag:"🇳🇵", name:"Kathmandu", zone:"Asia/Kathmandu", image:"BoudhanathStupa.jpg" },

    // ================= Europe =================
    { flag:"🇬🇧", name:"London", zone:"Europe/London", image:"bigben_london.jpg" },
    { flag:"🇫🇷", name:"Paris", zone:"Europe/Paris", image:"eiffeltower_paris.jpg" },
    { flag:"🇩🇪", name:"Berlin", zone:"Europe/Berlin", image:"Brandenburg_Gate.jpg" },
    { flag:"🇮🇹", name:"Rome", zone:"Europe/Rome", image:"The-Colosseum.jpg" },
    { flag:"🇪🇸", name:"Madrid", zone:"Europe/Madrid", image:"PuertadeAlcalá.jpg" },
    { flag:"🇳🇱", name:"Amsterdam", zone:"Europe/Amsterdam", image:"RijksmuseumorCanalHouses.jpg" },
    { flag:"🇷🇺", name:"Moscow", zone:"Europe/Moscow", image:"st_basils_cathadral.jpg" },

    // ================= North America =================
    { flag:"🇺🇸", name:"New York", zone:"America/New_York", image:"StatueofLiberty.jpg" },
    { flag:"🇺🇸", name:"Chicago", zone:"America/Chicago", image:"cloudgate.jpg" },
    { flag:"🇺🇸", name:"Denver", zone:"America/Denver", image:"DenverUnionStation.jpg" },
    { flag:"🇺🇸", name:"Los Angeles", zone:"America/Los_Angeles", image:"Hollywoodsign.jpg" },

    { flag:"🇨🇦", name:"Toronto", zone:"America/Toronto", image:"CNTOWER.jpg" },
    { flag:"🇨🇦", name:"Vancouver", zone:"America/Vancouver", image:"Canada_Place.jpg" },

    // ================= Central & South America =================
    { flag:"🇲🇽", name:"Mexico City", zone:"America/Mexico_City", image:"PalaciodeBellasArtes.jpg" },
    { flag:"🇧🇷", name:"São Paulo", zone:"America/Sao_Paulo", image:"paulista.jpg" },
    { flag:"🇦🇷", name:"Buenos Aires", zone:"America/Buenos_Aires", image:"Obelisk.jpg" },

    // ================= Africa =================
    { flag:"🇪🇬", name:"Cairo", zone:"Africa/Cairo", image:"PyramidsofGiza.jpg" },
    { flag:"🇰🇪", name:"Nairobi", zone:"Africa/Nairobi", image:"Kenyatta_International_Convention_Centre.jpg" },
    { flag:"🇿🇦", name:"Johannesburg", zone:"Africa/Johannesburg", image:"PonteCity.jpg" },

    // ================= Oceania =================
    { flag:"🇦🇺", name:"Sydney", zone:"Australia/Sydney", image:"sydney_operahouse.jpg" },
    { flag:"🇦🇺", name:"Melbourne", zone:"Australia/Melbourne", image:"FlindersStreetStation.jpg" },
    { flag:"🇦🇺", name:"Perth", zone:"Australia/Perth", image:"ElizabethQuay.jpg" },

    { flag:"🇳🇿", name:"Auckland", zone:"Pacific/Auckland", image:"SkyTower.jpg" }

];

// ==========================
// Time Format
// ==========================

let timeFormat = "auto";
// ==========================
// Get Time Format
// ==========================
function getHourFormat(zone){

    if(timeFormat === "12"){
        return true;
    }

    if(timeFormat === "24"){
        return false;
    }

    // Automatic (Country)

    const twelveHourCountries = [

        "Asia/Kolkata",

        "America/New_York",
        "America/Chicago",
        "America/Denver",
        "America/Los_Angeles",
        "America/Toronto",
        "America/Vancouver",

        "Australia/Sydney",
        "Australia/Melbourne"

    ];

    return twelveHourCountries.includes(zone);

}
const FAVORITES_KEY = "computerTimeFavoriteCities";
let favoriteZones = [];
try {
    favoriteZones = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    if (!Array.isArray(favoriteZones)) favoriteZones = [];
} catch (error) { favoriteZones = []; }
if (favoriteZones.length === 0) favoriteZones = ["Asia/Kolkata"];

function saveFavorites() {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteZones));
}

function setDefaultClock(zone) {
    const country = document.getElementById("country");
    const city = worldCities.find(item => item.zone === zone);
    if (!city) return;
    country.innerHTML = `<option value="${city.zone}">${city.name}</option>`;
    country.value = zone;
    updateClock();
    renderFavoriteBar();
}

function renderFavoriteBar() {
    const chips = document.getElementById("favoriteChips");
    const hint = document.getElementById("favoriteHint");
    if (!chips || !hint) return;
    chips.innerHTML = "";
    const validFavorites = favoriteZones.filter(zone => worldCities.some(city => city.zone === zone));
    favoriteZones = [...new Set(validFavorites)];
    const activeZone = document.getElementById("country").value;
    favoriteZones.forEach(zone => {
        const city = worldCities.find(item => item.zone === zone);
        const button = document.createElement("button");
        button.type = "button";
        button.className = "favoriteChip" + (zone === activeZone ? " active" : "");
        button.textContent = `${city.flag} ${city.name}`;
        button.title = `Use ${city.name} as the main clock`;
        button.addEventListener("click", () => setDefaultClock(zone));
        chips.appendChild(button);
    });
    hint.style.display = favoriteZones.length ? "none" : "block";
    saveFavorites();
}

function toggleFavorite(zone, button) {
    if (favoriteZones.includes(zone)) {
        favoriteZones = favoriteZones.filter(item => item !== zone);
        button.classList.remove("is-favorite");
        button.textContent = "☆";
        button.title = "Add to Favorites";
    } else {
        favoriteZones.push(zone);
        button.classList.add("is-favorite");
        button.textContent = "★";
        button.title = "Remove from Favorites";
    }
    saveFavorites();
    renderFavoriteBar();
}

function updateClock(){

    const zone = document.getElementById("country").value;

const now = new Date();

const use12Hour = getHourFormat(zone);

const time = now.toLocaleTimeString("en-US", {
    timeZone: zone,
    hour12: use12Hour,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
});

let parts = time.split(":");

let hours = parts[0];
let minutes = parts[1];
let seconds = parts[2];
    // Add leading zero
    hours = String(hours).padStart(2,'0');
    minutes = String(minutes).padStart(2,'0');
    seconds = String(seconds).padStart(2,'0');

    document.getElementById("time").innerHTML =
        `${hours}:${minutes}:${seconds}`;
    const countryDate = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
    }).format(now);


    document.getElementById("date").innerHTML = countryDate;
    let hour = Number(new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    hour: "2-digit",
    hour12: false}).format(now));

    const clock = document.querySelector(".clock");

    if(hour >= 6 && hour < 18){

    // Change background only if World Clock is OFF
    if(!document.getElementById("worldClockToggle").checked){
        document.body.style.backgroundImage = "url('sunrise.jpeg')";
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundPosition = "center";
    }

    clock.style.backgroundColor = "rgba(255,255,255,0.7)";
    clock.style.color = "black";

}
else{

    // Change background only if World Clock is OFF
    if(!document.getElementById("worldClockToggle").checked){
        document.body.style.backgroundImage = "url('night.jpg')";
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundPosition = "center";
    }

    clock.style.backgroundColor = "rgba(0,0,0,0.6)";
    clock.style.color = "white";

}
   let greeting = "";
let japanese = "";

if(zone === "Asia/Tokyo"){

    if(hour >= 6 && hour < 12){
        greeting = "☀️ Ohayou Gozaimasu";
        japanese = "おはようございます";
    }
    else if(hour >= 12 && hour < 17){
        greeting = "🌤️ Konnichiwa";
        japanese = "こんにちは";
    }
    else{
        greeting = "🌙 Konbanwa";
        japanese = "こんばんは";
    }

}

else if(zone === "Europe/Berlin"){

    if(hour >= 6 && hour < 12){
        greeting = "☀️ Guten Morgen";
        japanese = "Good Morning";
    }
    else{
        greeting = "🌙 Gute Nacht";
        japanese = "Good Night";
    }

}

else{

    if(hour >= 6 && hour < 12){
        greeting = "☀️ Good Morning";
        japanese = "Have a nice day";
    }
    else if(hour >= 12 && hour < 17){
        greeting = "🌤️ Good Afternoon";
        japanese = "Have a nice afternoon";
    }
    else{
        greeting = "🌙 Good Night";
        japanese = "Sleep well";
    }

}

document.getElementById("greeting").innerHTML = greeting;
document.getElementById("japanese").innerHTML = japanese;
}

updateClock();
async function batteryStatus(){

    if(!navigator.getBattery){
        document.getElementById("battery").innerHTML =
        "Battery: Not Supported";
        return;
    }

    const battery = await navigator.getBattery();

function updateBattery(){

    let percent = Math.round(battery.level * 100);

    let charging;

    if(battery.charging){
        charging = "Charging";
    }
    else{
        charging = "Not Charging";
    }

    document.getElementById("battery").innerHTML =
    charging + " " + percent + "%";

}

    updateBattery();

    battery.addEventListener("levelchange", updateBattery);
    battery.addEventListener("chargingchange", updateBattery);
}
if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        getPosition,
        function () {
            document.getElementById("location").textContent = "📍 Location permission not available";
        }
    );
} else {
    document.getElementById("location").textContent = "📍 Location not supported";
}

function getPosition(position){

    let latitude = position.coords.latitude;
    let longitude = position.coords.longitude;

    getAddress(latitude, longitude);

}
async function getAddress(lat, lon){

    try {
        let url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`;
        let response = await fetch(url);
        if (!response.ok) throw new Error("Location lookup failed");
        let data = await response.json();
        let address = data.address || {};
        let place = address.city || address.town || address.village || address.county || "Your location";

        document.getElementById("location").textContent =
            `📍 ${place}, ${address.state || ""} ${address.country || ""}`.trim();
    } catch (error) {
        document.getElementById("location").textContent = "📍 Location details unavailable";
    }

}
batteryStatus();
const card = document.querySelector(".flip-card");
const inner = document.querySelector(".flip-card-inner");

card.onclick = function(){

    inner.classList.toggle("flip");

}
const note = document.getElementById("noteBox");
const header = document.getElementById("noteHeader");

let dragging = false;
let offsetX = 0;
let offsetY = 0;

header.addEventListener("mousedown", startDrag);
document.addEventListener("mousemove", dragNote);
document.addEventListener("mouseup", stopDrag);

function startDrag(e){

    dragging = true;

    offsetX = e.clientX - note.offsetLeft;
    offsetY = e.clientY - note.offsetTop;

}

function dragNote(e){

    if(!dragging){
        return;
    }

    note.style.left = (e.clientX - offsetX) + "px";
    note.style.top = (e.clientY - offsetY) + "px";

}

function stopDrag(){

    dragging = false;

}

function toggleNotes(){

    if(note.style.display === "none"){
        note.style.display = "flex";
    }
    else{
        note.style.display = "none";
    }

}

document.getElementById("noteBtn").addEventListener("click", toggleNotes);
const noteText = document.getElementById("noteText");

noteText.addEventListener("input", saveNote);

function saveNote(){

    localStorage.setItem("stickyNote", noteText.value);

}
function loadNote(){

    let saved = localStorage.getItem("stickyNote");

    if(saved){
        noteText.value = saved;
    }

}
loadNote();
function toggleSettings(){

    const panel = document.getElementById("settingsPanel");

    if(panel.style.display === "block"){

        panel.style.display = "none";

    }
    else{

        panel.style.display = "block";

    }

}

document.getElementById("settingsBtn").addEventListener("click", toggleSettings);

// One clock setting controls the main clock and every world clock.
let worldClockStyle = "digital";

function changeClock() {
    const selected = document.querySelector('input[name="clockType"]:checked');
    if (!selected) return;

    const type = selected.value;
    const digital = document.querySelector(".flip-card");
    const analog = document.getElementById("analogClock");

    worldClockStyle = type;

    if (type === "digital") {
        digital.style.display = "block";
        analog.style.display = "none";
    } else {
        digital.style.display = "none";
        analog.style.display = "block";
    }

    // Rebuild world cards only when the world-clock view is enabled.
    if (document.getElementById("worldClockToggle").checked) {
        updateWorldClocks();
    }
}

document.querySelectorAll('input[name="clockType"]').forEach(function (radio) {
    radio.addEventListener("change", changeClock);
});

changeClock();

function drawHand(ctx,pos,length,width,color="black"){

    ctx.beginPath();

    ctx.lineWidth=width;

    ctx.lineCap="round";

    ctx.strokeStyle=color;

    ctx.moveTo(0,0);

    ctx.rotate(pos);

    ctx.lineTo(0,-length);

    ctx.stroke();

    ctx.rotate(-pos);

}
function drawClock(){

    const canvas = document.getElementById("analogClock");
    const ctx = canvas.getContext("2d");

    const radius = canvas.width / 2;

    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.save();
    ctx.translate(radius, radius);

    const zone = document.getElementById("country").value;

    const now = new Date();

    const parts = new Intl.DateTimeFormat("en-GB",{

        timeZone: zone,

        hour:"2-digit",
        minute:"2-digit",
        second:"2-digit",

        hour12:false

    }).formatToParts(now);

    let hour = 0;
    let minute = 0;
    let second = 0;

    parts.forEach(function(part){

        if(part.type === "hour"){
            hour = Number(part.value);
        }

        if(part.type === "minute"){
            minute = Number(part.value);
        }

        if(part.type === "second"){
            second = Number(part.value);
        }

    });

    let isDay = hour >= 6 && hour < 18;

    let handColor;
    let numberColor;
    let borderColor;
    let secondHandColor;

    if(isDay){

        handColor = "#222";
        numberColor = "#222";
        borderColor = "rgba(0,0,0,0.35)";
        secondHandColor = "#ff3b30";

    }

    else{

        handColor = "#ffffff";
        numberColor = "#ffffff";
        borderColor = "rgba(255,255,255,0.45)";
        secondHandColor = "#00e5ff";

    }


    ctx.beginPath();
    ctx.arc(0,0,radius-8,0,2*Math.PI);

    ctx.lineWidth = 3;
    ctx.strokeStyle = borderColor;
    ctx.stroke();


    ctx.font = "20px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = numberColor;

    for(let num=1; num<=12; num++){

        let ang = num * Math.PI / 6;

        let x = Math.sin(ang) * (radius - 28);
        let y = -Math.cos(ang) * (radius - 28);

        ctx.fillText(num,x,y);

    }

    let hourAngle =
        (hour % 12) * Math.PI / 6 +
        minute * Math.PI / (6 * 60);

    let minuteAngle =
        minute * Math.PI / 30;

    let secondAngle =
        second * Math.PI / 30;

    drawHand(ctx,hourAngle,radius*0.50,8,handColor);

    drawHand(ctx,minuteAngle,radius*0.72,5,handColor);

    drawHand(ctx,secondAngle,radius*0.82,2,secondHandColor);

    if(!isDay){
        checkStars(secondAngle);
    }

    // ==========================
    // Center Dot
    // ==========================

    ctx.beginPath();
    ctx.arc(0,0,6,0,2*Math.PI);
    ctx.fillStyle = handColor;
    ctx.fill();

    ctx.restore();

}
let stars = [];

function createStars(){

    // Remove old stars
    stars.forEach(function(star){
        star.element.remove();
    });

    stars = [];

    const canvas = document.getElementById("analogClock");

    const size = canvas.width;

    const rect = canvas.getBoundingClientRect();

    const centerX = rect.left + size / 2;
    const centerY = rect.top + size / 2;

    const symbols = ["★","✦","✧","✨"];

    
    const baseAngles = [
        Math.PI/4,
        3*Math.PI/4,
        5*Math.PI/4,
        7*Math.PI/4
    ];

    for(let i=0;i<4;i++){

        let star=document.createElement("div");

        star.className="star";

        star.innerHTML=symbols[Math.floor(Math.random()*symbols.length)];

        star.style.fontSize=(12+Math.random()*6)+"px";

        let angle=baseAngles[i]+(Math.random()-0.5)*0.5;

        let distance=120+Math.random()*20;

        let x=centerX+Math.cos(angle)*distance;
        let y=centerY+Math.sin(angle)*distance;

        star.style.position="fixed";
        star.style.left=x+"px";
        star.style.top=y+"px";
        star.style.zIndex="99999";

        document.body.appendChild(star);

        stars.push({
            element:star,
            angle:angle,
            active:false
        });

    }

}
createStars();
function checkStars(secondAngle){

    stars.forEach(function(star){

        let diff = Math.abs(secondAngle - star.angle);

        if(diff > Math.PI){
            diff = 2*Math.PI - diff;
        }

        if(diff < 0.08 && !star.active){

            star.active = true;

            star.element.classList.add("twinkle");

            setTimeout(function(){

                star.element.classList.remove("twinkle");

                star.active = false;

            },600);

        }

    });

}
function updateWorldClocks(){
    const container = document.getElementById("worldClockContainer");
    container.innerHTML = "";

    const cities = document.querySelectorAll(".cityCheck:checked");

    cities.forEach(function(city){
        const zone = city.value;
        const name = city.parentElement.textContent.trim();
        const now = new Date();
        const use12Hour = getHourFormat(zone);

        const time = now.toLocaleTimeString("en-US", {
            timeZone: zone,
            hour12: use12Hour,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });

        const hour = Number(new Intl.DateTimeFormat("en-US", {
            timeZone: zone,
            hour: "2-digit",
            hour12: false
        }).format(now));

        const period = getTimePeriod(hour);
        const banner = `
            <div class="worldBanner" data-hour="${hour}" data-zone="${zone}"></div>
        `;

        if (worldClockStyle === "digital") {
            container.insertAdjacentHTML("beforeend", `
                <div class="worldClock">
                    ${banner}
                    <h3>${name}</h3>
                    <h2 class="worldDigitalTime" data-zone="${zone}">${time}</h2>
                    <p class="timePeriod" data-zone="${zone}">${period}</p>
                </div>
            `);
        } else {
            container.insertAdjacentHTML("beforeend", `
                <div class="worldClock">
                    ${banner}
                    <h3>${name}</h3>
                    <canvas class="worldAnalog" data-zone="${zone}" width="130" height="130"></canvas>
                    <p class="analogTime" data-zone="${zone}">${time}</p>
                    <p class="timePeriod" data-zone="${zone}">${period}</p>
                </div>
            `);
        }
    });

    document.querySelectorAll(".worldAnalog").forEach(function(canvas){
        drawWorldClock(canvas, canvas.dataset.zone);
    });

    updateWorldBanners();
}

setInterval(function(){

    updateClock();
    drawClock();

    if(document.getElementById("worldClockToggle").checked){
        updateWorldClockTimes();
    }

},1000);
drawClock();
document.getElementById("country").addEventListener("change", updateClock);
document.querySelectorAll(".cityCheck").forEach(function(city){

    city.addEventListener("change", updateWorldClocks);

});
// ==========================
// World Clock Toggle
// ==========================

const worldToggle =
document.getElementById("worldClockToggle");

const worldContainer =
document.getElementById("worldClockContainer");

worldContainer.style.display = "none";

document.querySelectorAll(".cityCheck").forEach(function(city){

    city.addEventListener("change", updateWorldClocks);

});

worldToggle.addEventListener("change", function(){

    const digital = document.querySelector(".flip-card");
    const analog = document.getElementById("analogClock");

    // Elements to hide/show
    const location = document.getElementById("location");
    const battery = document.getElementById("battery");
    const timezone = document.getElementById("timezone");
    const country = document.getElementById("country");

    if(this.checked){

        // Hide main dashboard
        digital.style.display = "none";
        analog.style.display = "none";

        // Hide device information
        location.style.display = "none";
        battery.style.display = "none";
        country.style.display = "none";
        document.getElementById("favoriteBar").style.display = "none";

        // Show world clocks
        worldContainer.style.display = "grid";

        // World background
        document.body.style.backgroundImage = "url('earth.jpg')";
        document.body.style.backgroundSize = "cover";
        document.body.style.backgroundPosition = "center";

        updateWorldClocks();

    }
    else{

        // Hide world clocks
        worldContainer.style.display = "none";

        // Restore dashboard
        location.style.display = "block";
        battery.style.display = "block";
        country.style.display = "none";
        document.getElementById("favoriteBar").style.display = "block";

        // Restore clock style
        changeClock();

        // Restore day/night background
        updateClock();

    }

});
function drawWorldClock(canvas, zone){

    const ctx = canvas.getContext("2d");

    const radius = canvas.width / 2;

    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.save();
    ctx.translate(radius,radius);
    // Get city time
    const now = new Date();

    const parts = new Intl.DateTimeFormat("en-GB",{

        timeZone:zone,

        hour:"2-digit",
        minute:"2-digit",
        second:"2-digit",

        hour12:false

    }).formatToParts(now);

    let hour=0;
    let minute=0;
    let second=0;

    parts.forEach(function(part){

        if(part.type==="hour") hour=Number(part.value);

        if(part.type==="minute") minute=Number(part.value);

        if(part.type==="second") second=Number(part.value);

    });

   
    ctx.beginPath();
    ctx.arc(0,0,radius-5,0,2*Math.PI);

    ctx.strokeStyle="white";
    ctx.lineWidth=3;

    ctx.stroke();


    ctx.fillStyle="white";
    ctx.font="11px Arial";
    ctx.textAlign="center";
    ctx.textBaseline="middle";

    for(let num=1;num<=12;num++){

        let ang=num*Math.PI/6;

        let x=Math.sin(ang)*(radius-18);

        let y=-Math.cos(ang)*(radius-18);

        ctx.fillText(num,x,y);

    }

    // Angles

    let hourAngle=
    (hour%12)*Math.PI/6+
    minute*Math.PI/(6*60);

    let minuteAngle=
    minute*Math.PI/30;

    let secondAngle=
    second*Math.PI/30;

    drawHand(ctx,hourAngle,radius*0.45,5,"white");

    drawHand(ctx,minuteAngle,radius*0.65,3,"white");

    drawHand(ctx,secondAngle,radius*0.75,2,"red");

    // Center Dot

    ctx.beginPath();

    ctx.arc(0,0,4,0,2*Math.PI);

    ctx.fillStyle="white";

    ctx.fill();

    ctx.restore();


}

updateWorldClocks();

// ==========================
// Select All
// ==========================

document.getElementById("selectAllBtn").addEventListener("click", function(){

    document.querySelectorAll(".cityCheck").forEach(function(city){

        city.checked = true;

    });

    updateWorldClocks();

});

// ==========================
// Clear All
// ==========================

document.getElementById("clearAllBtn").addEventListener("click", function(){

    document.querySelectorAll(".cityCheck").forEach(function(city){

        city.checked = false;

    });

    updateWorldClocks();

});
function updateWorldClockTimes(){

    // Update analog clocks
    document.querySelectorAll(".worldAnalog").forEach(function(canvas){

        drawWorldClock(
            canvas,
            canvas.dataset.zone
        );

    });


    // Update digital time
    document.querySelectorAll(".worldClock .worldDigitalTime, .worldClock .analogTime").forEach(function(time){

        const zone = time.dataset.zone;

        const use12Hour = getHourFormat(zone);

        const now = new Date();

        time.innerHTML = now.toLocaleTimeString("en-US",{

            timeZone: zone,

            hour12: use12Hour,

            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"

        });

    });


    // Update time period
    document.querySelectorAll(".timePeriod").forEach(function(period){

        const zone = period.dataset.zone;


        const currentTime = new Date(
            new Date().toLocaleString("en-US", {
                timeZone: zone
            })
        );


        const hours = currentTime.getHours();


        if(hours >= 5 && hours < 12){

            period.innerHTML = "🌅 Morning";

        }
        else if(hours >= 12 && hours < 17){

            period.innerHTML = "☀️ Afternoon";

        }
        else if(hours >= 17 && hours < 21){

            period.innerHTML = "🌆 Evening";

        }
        else{

            period.innerHTML = "🌙 Night";

        }

    });

}
function updateWorldBanners(){

    document.querySelectorAll(".worldBanner").forEach(function(banner){

        const hour = Number(banner.dataset.hour);
        const zone = banner.dataset.zone;

        const city = worldCities.find(c => c.zone === zone);

        // Use landmark image if available
        if(city && city.image){

            banner.style.backgroundImage = `url('${city.image}')`;
            return;

        }

        // Otherwise use time-of-day image
        if(hour >= 5 && hour < 12){

            banner.style.backgroundImage = "url('morning.jpg')";

        }
        else if(hour >= 12 && hour < 17){

            banner.style.backgroundImage = "url('afternoon.jpg')";

        }
        else if(hour >= 17 && hour < 19){

            banner.style.backgroundImage = "url('evening.jpg')";

        }
        else{

            banner.style.backgroundImage = "url('night.jpg')";

        }

    });

}
document.querySelectorAll(".worldAnalog").forEach(function(canvas){

    drawWorldClock(
        canvas,
        canvas.dataset.zone
    );

});
updateWorldBanners();
// ==========================
// Search Cities
// ==========================

function searchCities(){

    const searchText = document.getElementById("citySearch")
        .value
        .trim()
        .toLowerCase();

    const cityItems = document.querySelectorAll("#cityList .cityItem");

    cityItems.forEach(function(item){
        const cityName = item.querySelector("label").textContent.toLowerCase();
        item.style.display = cityName.includes(searchText) ? "" : "none";
    });

}
document
    .getElementById("citySearch")
    .addEventListener("input", searchCities);

generateCityList();
setDefaultClock(favoriteZones[0] || "Asia/Kolkata");

document.querySelectorAll(".cityCheck").forEach(function(city){

    city.addEventListener("change", updateWorldClocks);

});
// ==========================
// Generate City List
// ==========================

// ==========================
// Generate City List
// ==========================

function generateCityList(){
    const cityList = document.getElementById("cityList");
    cityList.innerHTML = "";

    worldCities.forEach(function(city){
        const item = document.createElement("div");
        item.className = "cityItem";
        const label = document.createElement("label");
        label.innerHTML = `<input type="checkbox" class="cityCheck" value="${city.zone}"> ${city.flag} ${city.name}`;
        const star = document.createElement("button");
        star.type = "button";
        star.className = "favoriteToggle" + (favoriteZones.includes(city.zone) ? " is-favorite" : "");
        star.textContent = favoriteZones.includes(city.zone) ? "★" : "☆";
        star.title = favoriteZones.includes(city.zone) ? "Remove from Favorites" : "Add to Favorites";
        star.setAttribute("aria-label", star.title + ": " + city.name);
        star.addEventListener("click", function(event){
            event.preventDefault();
            event.stopPropagation();
            toggleFavorite(city.zone, star);
        });
        label.querySelector(".cityCheck").addEventListener("change", updateWorldClocks);
        item.appendChild(label);
        item.appendChild(star);
        cityList.appendChild(item);
    });
    renderFavoriteBar();
}


