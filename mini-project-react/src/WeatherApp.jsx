import SearchBox from './SearchBox'
import InfoBox from './InfoBox'
import './WeatherApp.css'
import { useState } from 'react';

export default function WeatherApp() {
    let [weatherInfo, setWeatherInfo] = useState({
        city: "Modinagar",
        feelsLike: 35.76,
        humidity: 84,
        temp: 29.04,
        tempMax: 29.04,
        tempMin: 29.04,
        weather: "broken clouds"
    });
    
    let [loading, setLoading] = useState(false);
    let [error, setError] = useState(null);

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
        setLoading(false);
        setError(null);
    }

    let handleSearchStart = () => {
        setLoading(true);
        setError(null);
    }

    let handleSearchError = (err) => {
        setLoading(false);
        setError(err.message || "Failed to fetch weather data");
    }

    return (
        <div className='WeatherApp'>
            <header className="WeatherApp-header">
                <h2>Weather App By Ayush</h2>
                <p className="WeatherApp-subtitle">Get real-time weather for any city</p>
            </header>
            <div className="WeatherApp-content">
                <SearchBox 
                    updateInfo={updateInfo}
                    onSearchStart={handleSearchStart}
                    onSearchError={handleSearchError}
                />
                {loading && (
                    <div className="loading">
                        <div className="spinner"></div>
                        <span>Fetching weather data...</span>
                    </div>
                )}
                {error && (
                    <div className="error-container">
                        <h3>Error</h3>
                        <p>{error}</p>
                    </div>
                )}
                {!loading && !error && <InfoBox info={weatherInfo} />}
            </div>
        </div>
    );
}
