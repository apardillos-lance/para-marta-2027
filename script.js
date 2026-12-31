// Fecha de desbloqueo: 1 de enero de 2027 a las 00:00 hora peninsular española (CET, UTC+1)
const unlockDate = new Date("2027-01-01T00:00:00+01:00").getTime();

const lockedView = document.getElementById("locked-view");
const unlockedView = document.getElementById("unlocked-view");

function updateTimer() {
  const now = new Date().getTime();
  const distance = unlockDate - now;

  if (distance <= 0) {
    lockedView.style.display = "none";
    unlockedView.style.display = "block";
    clearInterval(timer);
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

const timer = setInterval(updateTimer, 1000);
updateTimer();