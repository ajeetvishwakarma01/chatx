
document.addEventListener("DOMContentLoaded", function () {
  const welcome = document.getElementById("welcome");

  welcome.addEventListener("click", function () {
    welcome.textContent = "Welcome to ChatX! 🚀";
  });

  console.log("ChatX App Loaded Successfully!");
});
