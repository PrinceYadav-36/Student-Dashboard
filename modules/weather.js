export function setupWeather(){

  const cityInput =
    document.getElementById("cityInput");

  const searchWeatherBtn =
    document.getElementById(
      "searchWeatherBtn"
    );

  const weatherResult =
    document.getElementById(
      "weatherResult"
    );

  const apiKey =
    "0b7d955e3cd3a01a55782966a6b13949";

  async function getWeather(city){

    weatherResult.innerHTML =
      "<p>Loading...</p>";


    const url =
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;


    try{

      const response =
        await fetch(url);


      const data =
        await response.json();

      if(data.cod === "404"){

        weatherResult.innerHTML =
          "<p>City not found</p>";

        return;

      }

      weatherResult.innerHTML =

      `
        <h3>${data.name}</h3>

        <p>
          Temperature:
          ${data.main.temp}°C
        </p>

        <p>
          Weather:
          ${data.weather[0].main}
        </p>

        <p>
          Humidity:
          ${data.main.humidity}%
        </p>

        <p>
          Wind Speed:
          ${data.wind.speed} m/s
        </p>
      `;

    }

    catch(error){

      weatherResult.innerHTML =
        "<p>Something went wrong</p>";

      console.log(error);

    }

  }

  searchWeatherBtn.addEventListener(
    "click",
    ()=>{

      const city =
        cityInput.value.trim();

      if(city === "") return;

      getWeather(city);

    }
  );

  cityInput.addEventListener(
    "keydown",
    (e)=>{

      if(e.key === "Enter"){

        const city =
          cityInput.value.trim();

        getWeather(city);

      }

    }
  );

}