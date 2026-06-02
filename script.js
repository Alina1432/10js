//1
let count = 0;
const timer = setInterval(function () {
    count++;
    console.log("Повідомлення " + count);
    if (count == 5) {
        clearInterval(timer);
        console.log("Таймер зупинено");
    }
}, 1000)


// 2
const box = document.querySelector(".box");

let left = 0;

const moveBox = setInterval(function () {
    left += 10;
    box.style.left = left + "px";

    if (left >= window.innerWidth - 120) {
        clearInterval(moveBox);
    }
}, 50)


// 3
const btn = document.getElementById("btn");
const scoreText = document.getElementById("score");
const timeGame = document.getElementById("timeGame");

let score = 0;
let time = 10;

btn.onclick = function () {
    score++;
    scoreText.innerHTML = score;
}

const gameTimer = setInterval(function () {
    time--;
    timeGame.innerHTML = time;
    if (time == 0) {
        clearInterval(gameTimer);
        alert("Гра закінчилась! Очки: " + score);
        btn.disabled = true;
    }
}, 1000)


// 4
const buttin = document.getElementById("buttin");

buttin.onclick = function () {
    const sec = Number(document.getElementById("time").value);
    if (sec <= 0) {
        alert("Введіть правильне число!");
        return;
    }

    setTimeout(function () {
        alert("Час вийшов!");
    }, sec * 1000);
}
