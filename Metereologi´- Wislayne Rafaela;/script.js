// 1. CONSTANTES E VARIÁVEIS DE CONFIGURAÇÃO
const API_KEY = "SUA_CHAVE_DE_API_AQUI"; // <-- SUBSTITUA AQUI!
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// 2. REFERÊNCIAS DOS ELEMENTOS HTML
const cityInput = document.getElementById('city-input');
const searchButton = document.getElementById('search-button');
const cityDisplay = document.getElementById('city-display');
const tempDisplay = document.getElementById('temp-display');
const descriptionDisplay = document.getElementById('description-display');
const humidityDisplay = document.getElementById('humidity-display');
const weatherIconSpan = document.getElementById('icon-container'); // Usando o ID correto do HTML

// Função para mapear códigos de clima para emojis (para simular o ícone)
function getWeatherIcon(mainCondition) {
    switch (mainCondition) {
        case 'Clear':
            return '☀️'; 
        case 'Clouds':
            return '☁️'; 
        case 'Rain':
        case 'Drizzle':
            return '🌧️'; 
        case 'Thunderstorm':
            return '⛈️'; 
        case 'Snow':
            return '❄️'; 
        case 'Mist':
        case 'Smoke':
        case 'Haze':
        case 'Fog':
            return '🌫️';
        default:
            return '❓';
    }
}

// 3. FUNÇÃO PRINCIPAL PARA BUSCAR O CLIMA
async function fetchWeather(city) {
    if (!city) {
        // Não mostra alerta se for o carregamento inicial vazio, mas checa se o input está vazio
        if (cityInput.value.trim() === "") return; 
        alert("Por favor, digite o nome de uma cidade.");
        return;
    }

    const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=pt`;

    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            const errorData = await response.json();
            // Erro 404: Cidade não encontrada
            throw new Error(errorData.message || `Erro ao buscar dados para ${city}. Status: ${response.status}`);
        }

        const data = await response.json();
        updateWeatherDisplay(data);

    } catch (error) {
        console.error("Erro na requisição da API:", error);
        
        // Exibe uma mensagem de erro clara no lugar dos dados do clima
        cityDisplay.textContent = `Não foi possível encontrar a cidade`;
        tempDisplay.textContent = '-- °C';
        weatherIconSpan.textContent = '❌';
        descriptionDisplay.textContent = 'Verifique o nome digitado.';
        humidityDisplay.textContent = 'Umidade: --%';
    }
}

// 4. FUNÇÃO PARA ATUALIZAR OS ELEMENTOS HTML
function updateWeatherDisplay(data) {
    const cityName = data.name;
    cityDisplay.textContent = `Tempo ${cityName}`;

    const temperature = data.main.temp.toFixed(2);
    tempDisplay.textContent = `${temperature} °C`;

    const description = data.weather[0].description.charAt(0).toUpperCase() + data.weather[0].description.slice(1);
    descriptionDisplay.textContent = description;
    
    const mainCondition = data.weather[0].main;
    weatherIconSpan.textContent = getWeatherIcon(mainCondition);

    const humidity = data.main.humidity;
    humidityDisplay.textContent = `Umidade: ${humidity}%`;
}

// 5. ADICIONA OS LISTENERS DE EVENTO
searchButton.addEventListener('click', () => {
    fetchWeather(cityInput.value.trim());
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        fetchWeather(cityInput.value.trim());
    }
});

// 6. CARREGAMENTO INICIAL (Para garantir que Aracaju seja carregado ao abrir)
document.addEventListener('DOMContentLoaded', () => {
    // Pega o valor inicial do HTML ('Aracaju') e busca
    const initialCity = cityInput.value.trim();
    if (API_KEY !== "SUA_CHAVE_DE_API_AQUI") {
        fetchWeather(initialCity);
    } else {
        console.warn("AT