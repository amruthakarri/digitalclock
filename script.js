// Digital Clock
function updateClock() {
    const now = new Date();

    let hours = String(now.getHours()).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0');
    let seconds = String(now.getSeconds()).padStart(2, '0');

    document.getElementById("clock").textContent =
        `${hours}:${minutes}:${seconds}`;
}

// Countdown Timer
function updateCountdown() {
    const nextYear = new Date("January 1, 2027 00:00:00");
    const now = new Date();

    const difference = nextYear - now;

    if (difference <= 0) {
        document.getElementById("countdown").textContent =
            "🎉 Happy New Year!";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24))
                    / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60))
                    / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60))
                    / 1000);

    document.getElementById("countdown").textContent =
        `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

// Update every second
setInterval(() => {
    updateClock();
    updateCountdown();
}, 1000);

// Initial call
updateClock();
updateCountdown();