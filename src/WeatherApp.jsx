import SearchBox from './SearchBox';
import InfoBox from './InfoBox';
import { useState } from 'react';
export default function WeatherApp(){
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Sample City",
        feelsLike: 11,
        temp: 13,
        tempMin: 11,
        tempMax: 14,
        humidity: 24.6,
        weather: "haze",
    });
    let updateWeatherInfo = (newInfo) =>{
        setWeatherInfo(newInfo);
    }
    return(
        <>
            <div style={{textAlign: "center"}}>
                <h2>Weather App</h2>
                <SearchBox updateWeatherInfo = {updateWeatherInfo}></SearchBox>
                <InfoBox info = {weatherInfo}></InfoBox>
            </div>
        </>
    )
}