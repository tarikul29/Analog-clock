let hr = document.getElementById("hour");
let min = document.getElementById("min");
let sec = document.getElementById("sec");

function displayTime() {
    let time = new Date();
    let h = time.getHours() * 30;
    let m = time.getMinutes() * 6;
    let s = time.getSeconds() * 6;

    hr.style.transform = `rotate(${h}deg)`;
    min.style.transform = `rotate(${m}deg)`;
    sec.style.transform = `rotate(${s}deg)`;
}

// Call the displayTime function initially and then every second
displayTime();
setInterval(displayTime, 1000);