const baseurl='https://api.weatherapi.com/v1/current.json?key=0154396b7c6a404ea06112740263105';
export const getweatherdataofcity= async (city)=>{
   
    const response= await  fetch(`${baseurl}&q=${city}&aqi=yes`);
   
    return await response.json();
};