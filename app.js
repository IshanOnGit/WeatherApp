const API_KEY = ' ';
const BASE = ' ';

//Step 2: Take all the Id's
const searchInput = document.getElementById('searchInput');
const addCityBtn = document.getElementById('addCityBtn');

const citnameEL = document.getElementById('cityName');
const weatherIconEL = document.getElementById('weatherIcon');  
const temperatureEL = document.getElementById('temperature');  
const conditionEL = document.getElementById('condition');  
const humidityEL = document.getElementById('humidity');  
const WindEL = document.getElementById('Wind');  
const sunriseEL = document.getElementById('sunrise');  
const sunsetEL = document.getElementById('sunset');  
const forecast = document.getElementById('forecast');  


function formatTime(ts,tzOffset) {
    const date = new Date((ts+tzOffset)*1000);
    return date.toISTString().slice(17,22) ;
}