import { getWeather as getWeatherService } from '../services/weather.service.js';

export const getWeather = async (req, res) => {
  try {
    const data = await getWeatherService();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching weather data', error: err.message });
  }
};


