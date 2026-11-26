async function getWeather(){
    let city = document.getElementById("cityInput").value;
    console.log("City entered is ", city);

    if(city===""){
        alert("please enter a city name");
        return;
    }
    document.getElementById("loading").innerText="Loading weather...";

    //Find latitude and longitude for the city

    let locationResponse=
        await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
        );

    let locationData = await locationResponse.json();

    if(!locationData.results){
        throw new Error("City not found");
    }

    let location= locationData.results[0];
    let latitude = location.latitude;
    let longitude= location.longitude;

    //Call weather API with given latitude and longitude

    let weatherResponse=
        await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&forecast_days=7`

        )

    let weatherData=await weatherResponse.json();

    //Display current weather
    document.getElementById("cityName").innerText=`${location.name}, ${location.country}`;
    document.getElementById("temperature").innerText= weatherData.current.temperature_2m;
    document.getElementById("humidity").innerText= weatherData.current.relative_humidity_2m;
    document.getElementById("wind").innerText= weatherData.current.wind_speed_10m;

    let forecastContainer=document.getElementById("forecast");
    forecastContainer.innerHTML="";
    let dates= weatherData.daily.time;
    let maxTemps=weatherData.daily.temperature_2m_max;
    let minTemps=weatherData.daily.temperature_2m_min;
    let codes=weatherData.daily.weather_code;

    for(let i=0;i<dates.length;i++){
        let card = document.createElement("div");
        card.className = "forecast-card";
        card.innerHTML=`
        <b>${dates[i]}</b>
        <p>${getWeatherCondition(codes[i])}</p>
        <p>High: ${maxTemps[i]} C</p>
        <p>Low: ${minTemps[i]} C</p>
        `;
        forecastContainer.appendChild(card);
    }
    let condition = getWeatherCondition(weatherData.current.weather_code);
    document.getElementById("condition").innerText=condition;
}

function getWeatherCondition(code){
    if (code===0){
        return "Clear Sky"
    } else if (code >= 1 && code <= 3){
        return "Partially Cloudy"
    } else if (code >= 45 && code <= 48){
        return "Fog"
    } else if (code >= 51 && code <= 57){
        return "Drizzle"
    } else if (code >= 61 && code <= 67){
        return "Rain"
    } // ... you can keep going ...
    else {return "Unknown"}
    
}
