const hh = document.getElementById('hh');
const mm = document.getElementById('mm');
const ss = document.getElementById('ss');
const ampm = document.getElementById('ampm');
const dateEl = document.getElementById('date');
const dayProgress = document.getElementById('dayProgress');
const dayLabel = document.getElementById('dayLabel');

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function pad(n) {
    return n.toString().padStart(2, "0");
}

function update() {

    const now = new Date();

    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const period = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    if (hours === 0) hours = 12;

    hh.textContent = pad(hours);
    mm.textContent = pad(minutes);
    ss.textContent = pad(seconds);
    ampm.textContent = period;

    dateEl.textContent = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;

    const secondsToday = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const percent = (secondsToday / 86400) * 100;

    dayProgress.style.width = percent + "%";
    dayLabel.textContent = `DAY PROGRESS — ${percent.toFixed(1)}%`;

}

update();
setInterval(update, 1000);
