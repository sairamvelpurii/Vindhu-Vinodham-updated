
let btn =document.getElementById("hungry-btn");

btn.addEventListener("click", function () {
  btn.textContent = "You are Invited!";
  btn.style.backgroundColor = "#ff5722";
  btn.style.color = "white";
  btn.style.transition = "all 0.3s ease";
});
