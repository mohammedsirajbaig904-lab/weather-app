const apiKey = "3aba6dc219c16c6194dc84727b66903a";

function setBackground(weather){
  weather = weather.toLowerCase();

  if(weather.includes("clear"))
    document.body.style.background = "linear-gradient(135deg,#facc15,#f97316)";
  else if(weather.includes("cloud"))
    document.body.style.background = "linear-gradient(135deg,#64748b,#0f172a)";
  else if(weather.includes("rain"))
    document.body.style.background = "linear-gradient(135deg,#1e3a8a,#0f172a)";
  else
    document.body.style.background = "linear-gradient(135deg,#0f172a,#020617)";
}

async function getWeather(cityInput){
  let city = cityInput || document.getElementById("city").value.trim();

  if(city === ""){
    alert("Enter city");
    return;
  }

  document.getElementById("result").innerHTML = "Loading... ⏳";

  try{
    let res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    let data = await res.json();

    if(data.cod !== 200){
      document.getElementById("result").innerHTML = "City not found ❌";
      return;
    }

    let icon = data.weather[0].icon;

    setBackground(data.weather[0].main);

    document.getElementById("result").innerHTML = `
      <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
      <h2>${data.name}</h2>
      <p>🌡 ${data.main.temp}°C</p>
      <p>🌥 ${data.weather[0].main}</p>
      <p>💧 ${data.main.humidity}%</p>
      <p>💨 ${data.wind.speed} km/h</p>
    `;
  }
  catch(err){
    document.getElementById("result").innerHTML = "Error ⚠️";
  }
}

/* 📍 AUTO LOCATION */
function getLocationWeather(){
  navigator.geolocation.getCurrentPosition(async (pos)=>{
    let lat = pos.coords.latitude;
    let lon = pos.coords.longitude;

    let res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );

    let data = await res.json();

    getWeather(data.name);
  });
}