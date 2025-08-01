let apiKey = "6b86bdbefbcc22547e6d9a91051718da";

let search = document.getElementById("input");
let btn = document.getElementById("submit");

btn.addEventListener("click", function () {
  let city = search.value.trim(); 
  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("City not found");
      }
      return response.json();
    })
    .then(data => {
      let temperature = data.main.temp;
      let condition = data.weather[0].main;
      let cityName = data.name;

      document.querySelector(".city").textContent = `City: ${cityName}`;
      document.querySelector(".tempData").textContent = `Temperature: ${temperature}°C`;
      document.querySelector(".condition").textContent = `Condition: ${condition}`;
    })
    .catch(error => {
      alert(error.message);
    });
});
