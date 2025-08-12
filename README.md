# 🌦 Weather App

A simple React application that displays real-time weather information for any city using the [OpenWeatherMap API](https://openweathermap.org/).  
Built while learning React, with a focus on API integration, state management, and clean UI design using **Material UI**.

---

## ✨ Features

- 🌍 **Search Functionality** – Look up weather details for any city.
- 🌡 **Real-Time Weather Data** – Fetches temperature, humidity, and weather conditions.
- 📈 **Extra Details** – Displays maximum and minimum temperatures, humidity, and "feels like" temperature.
- 🌫 **Weather Description** – Example: "Haze", "Clear", "Rain", etc.
- 🖼 **Weather Icons** – Displays corresponding weather images and Material UI icons.
- 🎨 **Clean UI** – Designed with Material UI components for a neat and responsive interface.

---

## 📸 Sample Output

**Example: City – Sample City**

- **Temperature:** 13°C
- **Humidity:** 24.6%
- **Max Temperature:** 14°C
- **Min Temperature:** 11°C
- **Feels Like:** 11°C
- **Condition:** Haze
- _(Weather image + Material UI icon displayed)_

---

## 🛠 Tech Stack

- **React.js**
- **Material UI**
- **OpenWeatherMap API**
- **JavaScript (ES6+)**
- **CSS**

---

## 🚀 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/weather-app.git
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Add your API Key

Create a .env file in the root directory:

```env
REACT_APP_WEATHER_API_KEY=your_openweathermap_api_key
```

### 4️⃣ Start the app

```bash
npm run dev
```

## 📂 Project Structure

```lua
weather-app/
│-- src/
│   │-- components/       # Reusable UI components
│   │-- App.js            # Main application file
│   │-- index.js          # Entry point
│-- public/
│-- .env                  # API key (ignored in Git)
│-- package.json
│-- README.md
```

## 📜 License

This project is licensed under the MIT License – feel free to use and modify it.
