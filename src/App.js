import logo from './logo.svg';
import './App.css';
import Card from './components/Card';
import Button from './components/Button';
import Input from './components/Input';
import { useWeather } from './context/weather';
function App() {
  const weather=useWeather();
  console.log(weather);
  return (
    <div className="App">
      
        <h1>Weather Forcast.
        </h1>
        <Input/>
        <Button onClick={weather.fetchdata} value="Search"/>
        <Card/>
        <Button value="Refresh"/>
   
    </div>
  );
}

export default App;
