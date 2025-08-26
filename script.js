const cityName = document.getElementById('city');
const temp = document.getElementById('temp');
const humidity = document.getElementById('humidity');
const speed = document.getElementById('speed');
const searchIcon = document.getElementById('searchIcon');
const searchInput = document.getElementById('searchInput');
const body_Img = document.getElementById('body_Img');
const body_detail = document.getElementById('body_detail');
const detail = document.getElementById('detail');

async function checkWeather(city) {
    if (!city) {
        alert("Please enter a city name!");
        return;
    }

    let apiKey = 'f27b269d54e4fa1e72993364a80fa8bd';
    let apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

    try {
        let response = await fetch(apiURL);
        if (!response.ok) throw new Error("City not found");
        let data = await response.json();


        cityName.innerHTML = data.name;
        temp.innerHTML = Math.floor(data.main.temp - 273.15) + "°C";
        humidity.innerHTML = data.main.humidity + "%";
        speed.innerHTML = Math.floor(data.wind.speed * 3.6) + " km/h"; // convert m/s to km/h

        if (data.weather[0].main === 'Clouds') {
            body_Img.src = './weather/clouds.svg';
        } else if (data.weather[0].main === 'Clear') {
            body_Img.src = './weather/clear.svg';
        } else if (data.weather[0].main === 'Rain') {
            body_Img.src = './weather/rain.svg';
        } else if (data.weather[0].main === 'Drizzle') {
            body_Img.src = './weather/drizzle.svg';
        } else if (data.weather[0].main === 'Atmosphere' || data.weather[0].main === 'Mist') {
            body_Img.src = './weather/atmosphere.svg';
        } else if (data.weather[0].main === 'Snow') {
            body_Img.src = './weather/snow.svg';
        } else {
            body_Img.src = './weather/default.svg'; // fallback image
        }

        body_detail.style.display = 'flex';
        detail.style.display = 'flex';

    } catch (error) {
        alert(error.message);
        body_detail.style.display = 'none';
        detail.style.display = 'none';
    }
}

// search on click
searchIcon.addEventListener('click', () => {
    checkWeather(searchInput.value);
});

// search on Enter key
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkWeather(searchInput.value);
    }
});
