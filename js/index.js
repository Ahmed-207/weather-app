// geolocation API : https://api.2ip.io/?token=uooufys9leasr5mp
// another option for geolocation :https://ipinfo.io/json

// dom lines 

var searchInput = document.getElementById('searchInput');
var searchBtn = document.getElementById('button-addon2');
var locationTab = document.getElementById('location');
var locationContainer = document.getElementById('locationContainer');

// current day 

var currentDay = document.getElementById('currentDay');
var currentDate = document.getElementById('currentDate');

var currentTemp = document.getElementById('tempTod');
var currentConditionImg = currentTemp.nextElementSibling;
var currentInfoCond = currentConditionImg.nextElementSibling;

var currentWindDir = document.getElementById('windDirTod');
var currentRain = document.getElementById('rainTod');
var currentWindSpeed = document.getElementById('windSpTod');

//Next day

var nextDay = document.getElementById('nextDay');
var nextDate = document.getElementById('nextDate');

var nextDayTemp = document.getElementById('tempTom');
var nextDayTempMin = document.getElementById('tempTomMin')
var nextDayConditionImg = document.getElementById('conditionTom');
var nextDayInfoCond = nextDayConditionImg.nextElementSibling;


//AfNext Day

var afNextDay = document.getElementById('afNextDay');
var afNextDate = document.getElementById('afNextDate');

var afNextDayTemp = document.getElementById('tempAfTom');
var afNextDayTempMin = document.getElementById('tempAfTomMin');
var afNextDayConditionImg = document.getElementById('conditionAfTom');
var afNextDayInfoCond = afNextDayConditionImg.nextElementSibling;


//loader

var loader = document.getElementById('loAder');

//errorPage

var errorPage = document.getElementById('errorPage');


async function getWeatherDetails(city) {

    try {
        loader.classList.replace('d-none', 'd-flex');
        var res = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=13f7a7567db44a599f1143528251111&q=${city}&days=3`, { method: 'GET' });

        var data = await res.json();

        var currentLocation = data.location.name;

        var currentDayState = data.current['is_day'];
        var currentDayInfo = convertDateDays(data.forecast.forecastday[0].date);
        var currentDateInfo = convertDateDayMonth(data.forecast.forecastday[0].date);
        var currentTempInfo = data.current.temp_c;
        var currentCondInfo = data.current.condition.text;
        var currentCondInfoImg = data.current.condition.icon;
        var currentWindSpeedInfo = data.current.wind_mph;
        var currentWindDirInfo = data.current.wind_dir;
        var currentRainInfo = data.forecast.forecastday[0].day.daily_chance_of_rain;

        var nextDayInfo = convertDateDays(data.forecast.forecastday[1].date);
        var nextDateInfo = convertDateDayMonth(data.forecast.forecastday[1].date);
        var nextDayTempInfo = data.forecast.forecastday[1].hour[12].temp_c;
        var nextDayTempMinInfo = data.forecast.forecastday[1].hour[20].temp_c;
        var nextDayCondInfo = data.forecast.forecastday[1].hour[12].condition.text;
        var nextDayCondInfoImg = data.forecast.forecastday[1].hour[12].condition.icon;

        var afNextDayInfo = convertDateDays(data.forecast.forecastday[2].date);
        var afNextDateInfo = convertDateDayMonth(data.forecast.forecastday[2].date);
        var afNextDayTempInfo = data.forecast.forecastday[2].hour[12].temp_c;
        var afNextDayTempMinInfo = data.forecast.forecastday[2].hour[20].temp_c;
        var afNextDayCondInfo = data.forecast.forecastday[2].hour[12].condition.text;
        var afNextDayCondInfoImg = data.forecast.forecastday[2].hour[12].condition.icon;

        if (currentDayState === 1) {
            locationContainer.style.cssText = `
            
            background-image : url(./images/dayPhoto.jpeg)
            
            `
            locationTab.classList.replace('text-info','text-dark');
        } else if (currentDayState === 0) {
            locationContainer.style.cssText = `
            
            background-image : url(./images/nightPhoto.jpg)
            
            `
            locationTab.classList.replace('text-dark','text-info');
        }

        locationTab.textContent = currentLocation;
        currentDay.textContent = currentDayInfo
        currentDate.textContent = currentDateInfo
        currentTemp.textContent = `${currentTempInfo}°C`
        currentConditionImg.setAttribute('src', `https:${currentCondInfoImg}`);
        currentInfoCond.textContent = currentCondInfo;
        currentWindDir.textContent = currentWindDirInfo;
        currentWindSpeed.textContent = currentWindSpeedInfo;
        currentRain.textContent = `${currentRainInfo}%`;



        nextDay.textContent = nextDayInfo
        nextDate.textContent = nextDateInfo
        nextDayTemp.textContent = `${nextDayTempInfo}°C`
        nextDayTempMin.textContent = `${nextDayTempMinInfo}°C`
        nextDayConditionImg.setAttribute('src', `https:${nextDayCondInfoImg}`);
        nextDayInfoCond.textContent = nextDayCondInfo;

        afNextDay.textContent = afNextDayInfo
        afNextDate.textContent = afNextDateInfo
        afNextDayTemp.textContent = `${afNextDayTempInfo}°C`
        afNextDayTempMin.textContent = `${afNextDayTempMinInfo}°C`
        afNextDayConditionImg.setAttribute('src', `https:${afNextDayCondInfoImg}`);
        afNextDayInfoCond.textContent = afNextDayCondInfo;
        loader.classList.replace('d-flex', 'd-none');
    } catch (err) {
        errorPage.classList.replace('d-none', 'd-block');
    }

}

function convertDateDays(dateString) {
    const dateObject = new Date(dateString);
    const weekdayOptions = {
        weekday: 'long'
    };
    const dayOfWeek = dateObject.toLocaleDateString('en-US', weekdayOptions);
    return dayOfWeek;

}

function convertDateDayMonth(dateString) {
    const dateObject = new Date(dateString);
    const dayMonthOptions = {
        day: 'numeric',
        month: 'long'
    };

    const dayAndMonth = dateObject.toLocaleDateString('en-US', dayMonthOptions);
    return dayAndMonth;
}


(async function () {
    try {
        var userLocationData = await fetch(`https://ipinfo.io/json`, { method: 'GET' });
        var userLocationDataRes = await userLocationData.json();
        var currentCity = userLocationDataRes.city;
        getWeatherDetails(currentCity);
    } catch (error) {
        getWeatherDetails('Cairo');
    }

})()


searchBtn.addEventListener('click', function () {
    getWeatherDetails(`${searchInput.value}`);
    searchInput.value = ``;
})







