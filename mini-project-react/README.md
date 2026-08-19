# Weather App

A beautiful, modern weather application built with React, Vite, and Material UI. Search for any city worldwide to get real-time weather information including temperature, humidity, feels-like temperature, and weather conditions.

## Features

- 🌤️ **Real-time Weather Data** - Powered by OpenWeatherMap API
- 🔍 **City Search** - Search for any city worldwide
- 🎨 **Dynamic UI** - Beautiful weather-based backgrounds and icons
- 📱 **Responsive Design** - Works perfectly on desktop and mobile
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development
- 🔒 **Secure** - API keys stored in environment variables

## Screenshots

| Sunny | Cloudy | Rainy | Cold |
|-------|--------|-------|------|
| ![Sunny](docs/sunny.png) | ![Cloudy](docs/cloudy.png) | ![Rainy](docs/rainy.png) | ![Cold](docs/cold.png) |

## Tech Stack

- **Frontend**: React 19, Vite 8
- **UI Library**: Material UI (MUI) v9
- **Icons**: MUI Icons
- **Styling**: CSS with CSS Variables
- **API**: OpenWeatherMap API

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenWeatherMap API key (free at [openweathermap.org](https://openweathermap.org/api))

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/weather-app.git
cd weather-app/mini-project-react
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `mini-project-react` directory:
```bash
cp .env.example .env
```

4. Add your OpenWeatherMap API key to `.env`:
```env
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
mini-project-react/
├── public/
├── src/
│   ├── components/
│   │   ├── SearchBox.jsx    # City search input
│   │   ├── InfoBox.jsx      # Weather display card
│   │   └── WeatherApp.jsx   # Main app component
│   ├── assets/
│   ├── App.jsx
│   ├── main.jsx
│   └── *.css               # Component styles
├── .env.example
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_OPENWEATHER_API_KEY` | Your OpenWeatherMap API key | Yes |

## API Reference

This app uses the [OpenWeatherMap API](https://openweathermap.org/api):
- Geocoding API for city coordinates
- Current Weather Data API for weather information

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/) for the weather API
- [Material UI](https://mui.com/) for the component library
- [Vite](https://vitejs.dev/) for the build tool
- [React](https://react.dev/) for the framework