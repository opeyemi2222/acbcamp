
// ===============================
// COUNTDOWN TIMER
// ===============================

const campDate = new Date("June 11, 2026 16:00:00").getTime();

const countdown = document.getElementById("countdown");

function updateCountdown() {

    const now = new Date().getTime();
    const diff = campDate - now;

    if (diff < 0) {
        countdown.innerHTML = "🎉 ACB CAMP 2026 HAS STARTED!";
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    countdown.innerHTML = `
        ${days}d : ${hours}h : ${minutes}m : ${seconds}s
    `;
}

setInterval(updateCountdown, 1000);
updateCountdown();


// ===============================
// LEADERBOARD SYSTEM
// ===============================

let houses = JSON.parse(localStorage.getItem("acbLeaderboard")) || [
    { name: "Samuel Idowu House", points: 0 },
    { name: "Adebambo Adesanya House", points: 0 },
    { name: "Oluseyi Ajayi House", points: 0 },
    { name: "Ogundeko House", points: 0 },
    { name: "Onakoya House", points: 0 },
    { name: "Egwuogu House", points: 0 },
    { name: "Osisanya House", points: 0 }
];

function renderLeaderboard() {

    const table = document.getElementById("leaderboardBody");

    if (!table) return;

    houses.sort((a, b) => b.points - a.points);

    table.innerHTML = "";

    houses.forEach((h, i) => {
        table.innerHTML += `
        <tr>
            <td>${i + 1}</td>
            <td>${h.name}</td>
            <td>${h.points}</td>
        </tr>
        `;
    });

    localStorage.setItem("acbLeaderboard", JSON.stringify(houses));
}

renderLeaderboard();


// ===============================
// ADD POINTS FUNCTION (for future admin use)
// ===============================

function addPoints(houseName, points) {

    const house = houses.find(h => h.name === houseName);

    if (house) {
        house.points += points;
        renderLeaderboard();
    }
}


// ===============================
// ANNOUNCEMENTS SYSTEM
// ===============================

const announcements = [
    "📢 Welcome to ACB Camp 2026",
    "📖 Rooted in Christ, Ready for Service",
    "📅 June 11 – 14, 2026",
    "🏆 House Competitions Begin Friday",
    "🔥 Camp Fire Night Saturday",
    "🙏 Stay disciplined and prayerful"
];

let index = 0;

const bar = document.createElement("div");

bar.className = "alert alert-warning text-center mb-0";

bar.style.position = "fixed";
bar.style.top = "70px";
bar.style.width = "100%";
bar.style.zIndex = "999";

bar.innerHTML = announcements[0];

document.body.appendChild(bar);

setInterval(() => {

    index++;

    if (index >= announcements.length) {
        index = 0;
    }

    bar.innerHTML = announcements[index];

}, 4000);


// ===============================
// DARK MODE TOGGLE
// ===============================

const btn = document.createElement("button");

btn.innerHTML = "🌙 Dark Mode";
btn.className = "btn btn-dark";

btn.style.position = "fixed";
btn.style.bottom = "20px";
btn.style.right = "20px";
btn.style.zIndex = "999";

document.body.appendChild(btn);

btn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        btn.innerHTML = "☀️ Light Mode";
    } else {
        btn.innerHTML = "🌙 Dark Mode";
    }

});


// ===============================
// SCROLL ANIMATION
// ===============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, { threshold: 0.1 });

document.querySelectorAll("section").forEach(sec => {
    sec.classList.add("fade-up");
    observer.observe(sec);
});


// ===============================
// NAV ACTIVE STATE
// ===============================

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", function () {

        document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));

        this.classList.add("active");

    });

});


// ===============================
// CONSOLE WELCOME MESSAGE
// ===============================

console.log("ACB Camp 2026 Website Loaded Successfully 🚀");