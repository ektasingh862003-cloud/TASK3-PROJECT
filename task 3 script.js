function checkAnswer(answer) {
  if (answer === 4) {
    document.getElementById("result").innerHTML = "Correct!";
  } else {
    document.getElementById("result").innerHTML = "Wrong!";
  }
}

let images = ["img1.jpg", "img2.jpg", "img3.jpg"];
let i = 0;

function nextImage() {
  i = (i + 1) % images.length;
  document.getElementById("slider").src = images[i];
}

function getJoke() {
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(response => response.json())
    .then(data => {
      document.getElementById("joke").innerHTML =
        data.setup + " - " + data.punchline;
    })
    .catch(error => {
      console.log("Error:", error);
    });
}