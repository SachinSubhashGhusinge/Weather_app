import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp() {
    const [weatherInfo, SetWeatherInfo] = useState({
        city: "Delhi",
        feelsLike: 24.84,
        temp: 25.04,
        temp_min: 25.05,
        temp_max: 25.05,
        humidity: 47,
        weather: "haze",
    });

    let updateInfo =(result)=>{
        SetWeatherInfo(result);
    }

    return (
        <div style={{ textAlign: "center" }}>
            <h1>Weather App</h1>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo} />
        </div>
    )
}