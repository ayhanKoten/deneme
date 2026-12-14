let hobbies = ["Kodlama", "Basketbol", "Çizgi roman", "Müzik"];
let helloCount = 0;

const listEl = document.getElementById("list-el");
const themeBtn = document.getElementById("theme-btn");
const helloBtn = document.getElementById("hello-btn");
const helloEl = document.getElementById("hello-el");

for (let i = 0; i < hobbies.length; i++) {
    listEl.innerHTML += "<li>" + hobbies[i] + "</li>";
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}

function sayHello() {
    helloCount++;
    helloEl.innerText = "Selam! Bu sayfaya " + helloCount + " kez selam verildi.";
}

themeBtn.addEventListener("click", toggleTheme);
helloBtn.addEventListener("click", sayHello);
