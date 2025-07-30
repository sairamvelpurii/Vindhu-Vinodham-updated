window.onload = function () {
  function resetLights() {
    document.getElementById("div1").style.backgroundColor = "#333";
    document.getElementById("div2").style.backgroundColor = "#333";
    document.getElementById("div3").style.backgroundColor = "#333";
  }

  function trafficCycle() {
    setTimeout(() => {
      resetLights();
      document.getElementById("div1").style.backgroundColor = "red";
    }, 0);

    setTimeout(() => {
      resetLights();
      document.getElementById("div2").style.backgroundColor = "yellow";
    }, 2000);

    setTimeout(() => {
      resetLights();
      document.getElementById("div3").style.backgroundColor = "green";
    }, 4000);
  }

  trafficCycle();
  setInterval(trafficCycle, 6000);
};
