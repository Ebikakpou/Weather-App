document.addEventListener('DOMContentLoaded', () => {
    const cityInput = document.getElementById('city-input');
    const getWeatherBtn = document.getElementById('get-weather-btn');
    const weatherDisplay = document.getElementById('weather-display');
    const cityNameElement = document.getElementById('city-name');
    const temperatureElement = document.getElementById('temperature');
    const descriptionElement = document.getElementById('description');
    const humidityElement = document.getElementById('humidity');
    const windSpeedElement = document.getElementById('wind-speed');
    const errorMessageElement = document.getElementById('error-message');

    // **IMPORTANT**: Replace 'YOUR_API_KEY' with your actual API key
    // You can get a free API key from OpenWeatherMap (https://openweathermap.org/api)
    const API_KEY = 'a501ed8d6b330d866471de04d29af884';

    async function getWeatherData(city) {
        // Hide previous results and errors
        weatherDisplay.classList.add('hidden');
        errorMessageElement.classList.add('hidden');

        if (!city) {
            errorMessageElement.textContent = 'Please enter a city name.';
            errorMessageElement.classList.remove('hidden');
            return;
        }

        try {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`); // units=metric for Celsius

            if (!response.ok) {
                // If response is not 200 OK, throw an error
                const errorData = await response.json();
                throw new Error(errorData.message || 'City not found');
            }

            const data = await response.json(); // Parse the JSON response
            displayWeather(data);

        } catch (error) {
            errorMessageElement.textContent = `Error: ${error.message}`;
            errorMessageElement.classList.remove('hidden');
            console.error('Failed to fetch weather data:', error);
        }
    }

    function displayWeather(data) {
        cityNameElement.textContent = data.name;
        temperatureElement.textContent = `Temperature: ${data.main.temp}°C`;
        descriptionElement.textContent = `Description: ${data.weather[0].description}`;
        humidityElement.textContent = `Humidity: ${data.main.humidity}%`;
        windSpeedElement.textContent = `Wind Speed: ${data.wind.speed} m/s`;
        weatherDisplay.classList.remove('hidden'); // Show the weather data
    }

    // Event listener for the button click
    getWeatherBtn.addEventListener('click', () => {
        const city = cityInput.value.trim();
        getWeatherData(city);
    });

    // Event listener for pressing 'Enter' key in the input field
    cityInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            getWeatherData(cityInput.value.trim());
        }
    });
});


/* const name = "Charlie";
const age = 30;
const message = "Hello, my name is ${name} and I am ${age} years old.";
console.log(message);

const addArrow = (a, b) =>a +b;
console.log(addArrow(5, 6))

const colors = ["red", "purple", " white"];
const [firstColor, SecondColor] = colors;
console.log(colors);

const person = { name: "David", city: "NYC" };
const { names, city } = person;
console.log(names);


const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        const success = true;
        if(success) {
        resolve("Data Feteched successfully!");
    }else{
        reject("Error fetching data.");
    }
    
    }, 2000);
});

myPromise 
    .then(data =>console.log(data))
    .catch(error => console.error(error))
    .finally(() => console.log("Promise settled.")); */