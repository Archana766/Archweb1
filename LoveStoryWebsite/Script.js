function checkPassword() {
  let pass = document.getElementById("password").value;

  if (pass === "280625") {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("websiteContent").style.display = "block";
  } else {
    document.getElementById("error").innerText = "Wrong password ❤️ Try again";
  }
}
setInterval(() => {
  let heart = document.createElement("div");

  heart.innerHTML = "❤️";
  heart.style.position = "fixed";
  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.top = window.innerHeight + "px";
  heart.style.fontSize = "25px";
  heart.style.pointerEvents = "none";

  document.body.appendChild(heart);

  let move = setInterval(() => {
    heart.style.top = parseInt(heart.style.top) - 3 + "px";
  }, 20);

  setTimeout(() => {
    clearInterval(move);
    heart.remove();
  }, 5000);

}, 800);