import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import CloudIcon from '@mui/icons-material/Cloud';
import DeviceThermostatIcon from '@mui/icons-material/DeviceThermostat';
import './InfoBox.css'

export default function InfoBox({ info }) {
    // Determine weather condition and set appropriate icon/background
    const getWeatherStyle = () => {
        const weather = info.weather?.toLowerCase() || '';
        const humidity = info.humidity || 0;
        const temp = info.temp || 0;
        
        if (weather.includes('rain') || weather.includes('drizzle') || humidity > 80) {
            return { icon: <ThunderstormIcon />, bgClass: 'rainy-bg' };
        } else if (weather.includes('cloud') || weather.includes('overcast')) {
            return { icon: <CloudIcon />, bgClass: 'cloudy-bg' };
        } else if (weather.includes('clear') || weather.includes('sunny') || temp > 25) {
            return { icon: <SunnyIcon />, bgClass: 'sunny-bg' };
        } else if (temp < 10) {
            return { icon: <AcUnitIcon />, bgClass: 'cold-bg' };
        } else {
            return { icon: <DeviceThermostatIcon />, bgClass: 'default-bg' };
        }
    };

    const { icon, bgClass } = getWeatherStyle();

    return (
        <div className="InfoBox">
            <div className='cardContainer'>
                <Card className={`weather-card ${bgClass}`} sx={{ maxWidth: 400, width: '100%' }}>
                    <div className={`weather-bg ${bgClass}`}></div>
                    <CardContent className="weather-content">
                        <Typography gutterBottom variant="h5" component="div" className="city-name">
                            {info.city} {icon}
                        </Typography>
                        <Typography variant="h6" className="temperature">
                            {Math.round(info.temp)}&deg;C
                        </Typography>
                        <Typography variant="body2" className="weather-description">
                            {info.weather?.charAt(0).toUpperCase() + info.weather?.slice(1)}
                        </Typography>
                        <div className="weather-details">
                            <div className="detail-item">
                                <span className="detail-label">Feels Like</span>
                                <span className="detail-value">{Math.round(info.feelsLike)}&deg;C</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Humidity</span>
                                <span className="detail-value">{info.humidity}%</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Min Temp</span>
                                <span className="detail-value">{Math.round(info.tempMin)}&deg;C</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Max Temp</span>
                                <span className="detail-value">{Math.round(info.tempMax)}&deg;C</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}