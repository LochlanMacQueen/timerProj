let timer = null;
let seconds = 0;

function render() {
    let hrs = String(Math.floor(seconds / 3600)).padStart(2,"0");
    let  mins = String(Math.floor((seconds % 3600) / 60)).padStart(2,"0");
    let secs = String(seconds % 60).padStart(2,"0");
    document.getElementById("clock").textContent = `${hrs}:${mins}:${secs}`;
}
function startClock() {
    if (seconds === 0){
        return;
    }
    else if (timer) return;
    timer = setInterval(() => {
        seconds--;
        render();
        if (seconds <=0){
            document.getElementById("ding").play();
            stopClock();
        }
    }, 1000);
}
function stopClock() {
    clearInterval(timer);
    timer = null;
}
function changeTime() {
    let input = document.getElementById("timeInput").value;
    if (!input) return;
    let [h,m,s] = input.split(":").map(Number);
    seconds = h*3600 + m*60 + s;
    render();
    const form = document.getElementById("timeForm");
    form.style.display = "none";
}
render();


function showForm() {
    const form = document.getElementById("timeForm");
    const visible = window.getComputedStyle(form).display !== "none";
    form.style.display = visible ? "none" : "block";
}
function hideForm() {
    const form = document.getElementById("timeForm");
    form.style.display = "none";
    }

