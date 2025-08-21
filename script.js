const apiKey = '34da035b9c97f11b1306ef2d486c7667';
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather';
const tempsContainer = document.getElementById('temps');
const searchBtn = document.getElementById('search');
const inputField = document.getElementById('input');
const locationReturned = document.getElementById('location-response');
const minTemp = document.getElementById('min-temp');
const maxTemp = document.getElementById('max-temp');
const description = document.getElementById('description');

searchBtn.addEventListener('click', () => {
    const location = inputField.value;
    
    if (location) {

        setTimeout(() => {
            renderTempes(location)}, 5000);
        alert('test')


    } else {
        inputField.value = "Please enter a location";
    }
});

function renderTempes(location) {
    const url = `${apiUrl}?q=${location}&appid=${apiKey}&units=imperial`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            locationReturned.textContent = data.name;
            minTemp.textContent = `${Math.round(data.main.temp_min)}℃`;
            maxTemp.textContent = `${Math.round(data.main.temp_max)}℃`;
            description.textContent = data.weather[0].description;
        })
        .catch(error => {
            console.error('Error fetching the API data: ', error)
        })
}

