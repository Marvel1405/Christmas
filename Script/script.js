function goToGreeting() {
  const name = document.getElementById("nameInput").value.trim();
  const greeting = document.getElementById("greetingMessage");
  const slides = document.getElementById("slides");

  if (name) {
    greeting.innerHTML = `✨ Hey there, Merry Christmas to you, <strong style="color:green;">${name}</strong>! have a Blissful day today ❤️😊🎁`;
    slides.style.transform = "translateX(-100%)";
  } else {
    alert("Please enter your name.");
  }
}

function goBack() {
  document.getElementById("slides").style.transform = "translateX(0)";
}
const colors = [
  "#fce4ec",
  "#e3f2fd",
  "#fff3e0",
  "#f1f8e9",
  "#ede7f6",
  "#e0f7fa",
];
let index = 0;

setInterval(() => {
  document.body.style.background = colors[index % colors.length];
  index++;
}, 3000);
