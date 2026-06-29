import React from "react";
import { useWeather } from "../context/weather";
const Input=()=>{
    const weather=useWeather();
    console.log("weather",weather);
    return(
        <input className="input-field" 
         value={weather.searchcity} 
         onChange={(e)=>weather.setsearchcity(e.target.value)}
         />
    );
};
export default Input;