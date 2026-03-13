import axios from 'axios';

export const getWeather = async () => {
  // Example: Fetching weather for London roughly using Open-Meteo
  const url = 'https://api.open-meteo.com/v1/forecast?latitude=17.3841&longitude=78.4564&current_weather=true';
  const response = await axios.get(url);
  return response.data;
};

