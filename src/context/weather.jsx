import { createContext,useContext, useState} from "react";
import { getweatherdataofcity } from "../api";
const WeatherContext=createContext(null);
export const useWeather=()=>{
return useContext(WeatherContext);
};
export const WeatherProvider=(props)=>{
    const [data,setdata]=useState(null);
    const [searchcity, setsearchcity]=useState(null);
    const fetchdata=async()=>{
        const response=await getweatherdataofcity(searchcity);
        setdata(response);


    };
    return (
    <WeatherContext.Provider 
    value={{searchcity,data,setsearchcity,fetchdata}}>
        {props.children}
        </WeatherContext.Provider>
        );
};
