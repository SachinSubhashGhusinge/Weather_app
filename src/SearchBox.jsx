import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css'
import { useState } from 'react';




export default function SearchBox({ updateInfo }) {

    let [city, setCity] = useState("");
    let [error, setError] = useState(false);

    let API_URL = "https://api.openweathermap.org/data/2.5/weather";
    let API_KEY = "ff82dd26f594882abdfaab928b8652d6";

    let getWeatherInfo = async () => {
        try {
            let responce = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)
            let jsonRespoonce = await responce.json();
            console.log(jsonRespoonce);
            let result = {
                city: city,
                temp: jsonRespoonce.main.temp,
                temp_max: jsonRespoonce.main.temp_max,
                temp_min: jsonRespoonce.main.temp_min,
                humidity: jsonRespoonce.main.humidity,
                feelsLike: jsonRespoonce.main.feels_like,
                windSpeed: jsonRespoonce.wind.speed,
                weather: jsonRespoonce.weather[0].description,
            };
            console.log(result)
            return result;
        } catch (err) {
            throw err
        }
    };

    let handleChange = (evt) => {
        setCity(evt.target.value);
    }

    let handleSubmit = async (evt) => {
        try {
            evt.preventDefault();
            console.log(city);
            setCity("");
            let newInfo = await getWeatherInfo();
            updateInfo(newInfo);
        } catch (err) {
            setError(true)
        }
    };

    return (
        <div className='SearchBox'>
            <form action="" onSubmit={handleSubmit}>
                <TextField id="City" value={city} onChange={handleChange} label="City Name" variant="outlined" required /><br /><br />
                <Button variant="contained" type='submit'> Search </Button>
                {error && <p style={{color:"red"}}>No such Place exists!</p>}
            </form>
        </div>
    )
}