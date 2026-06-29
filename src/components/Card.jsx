import React from "react";
import { useWeather } from "../context/weather";
const Card=()=>{
    const weather=useWeather();
    return(
        <div className="card">
            <img src="mypic.png"/>
            <h2>{weather.data?.current?.temp_c}</h2>
            <h5>London</h5>
        </div>
    );
};
export default Card;//this is new