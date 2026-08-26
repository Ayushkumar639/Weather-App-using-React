import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import './SearchBox.css';
import { useState } from 'react';

export default function SearchBox({ updateInfo, onSearchStart, onSearchError }) {

    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    let [submitting, setSubmitting] = useState(false);

    const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

    let getWeatherInfo = async () => {
            let loc = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${city}&appid=${API_KEY}`);
            let jLoc = await loc.json();
            
            if (!jLoc || jLoc.length === 0) {
                throw new Error("City not found");
            }
            
            let weath = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${jLoc[0].lat}&lon=${jLoc[0].lon}&appid=${API_KEY}&units=metric`);
            let jWeather = await weath.json();
            
            if (jWeather.cod !== 200) {
                throw new Error(jWeather.message || "Failed to fetch weather data");
            }
            
            let result = {
                city: city,
                temp: jWeather.main.temp,
                tempMin: jWeather.main.temp_min,
                tempMax: jWeather.main.temp_max,
                humidity: jWeather.main.humidity,
                feelsLike: jWeather.main.feels_like,
                weather: jWeather.weather[0].description
            }
            return result;
    }

    let handleChange = (event) => {
        setCity(event.target.value);
        if (error) setError(false);
    }

    let handleSubmit = async (event) => {
        try {
            event.preventDefault();
            if (!city.trim()) return;
            
            setSubmitting(true);
            setError(false);
            onSearchStart?.();
            
            let newInfo = await getWeatherInfo();
            setCity('');
            updateInfo(newInfo);
        } catch (err) {
            setError(true);
            onSearchError?.(err);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className='SearchBox'>
            <form onSubmit={handleSubmit}>
                <TextField 
                    id="city" 
                    label="City Name" 
                    variant="outlined" 
                    required 
                    value={city} 
                    onChange={handleChange}
                    disabled={submitting}
                    fullWidth
                />
                <Button 
                    variant="contained" 
                    type='submit'
                    disabled={submitting || !city.trim()}
                    startIcon={submitting && <CircularProgress size={20} color="inherit" />}
                >
                    {submitting ? 'Searching...' : 'Search'}
                </Button>
                {
                    error && <p className="error-message">No such place exists!</p>
                }
            </form>
        </div>
    );
}
