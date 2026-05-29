//1
let count = 0;
const timer = setInterval(function() {
    count++;
    console.log("Повідомлення" + count);

    if(count == 5) {
        clearInterval(timer);
        console.log("Таймер зупинено")
    }
}, 1000)

//2
const box = document.querySelector(".box");

let left = 0;

setInterval(function() {
    left = left + 10;
    box.style.left = left + "px";
}, 500)

//3
const btn = document.getElementById("btn");
const scoreText = document.getElementById("score");

let score = 0;

btn.onclick = function () {
    score++;
    scoreText.innerHTML = score;
}

setTimeout(function () {
    alert("Гра закінчилась");
    btn.disabled = true;
}, 10000)

//4
const buttin = document.getElementById("buttin");

buttin.onclick = function () {
    const sec = document.getElementById("time").value;

    setTimeout(function () {
        alert("Час вийшов!")
    }, sec * 1000)
}