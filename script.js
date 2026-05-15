const countdown = document.querySelector("[data-target-date]");
const statusNode = document.querySelector("[data-status]");
const values = {
  days: document.querySelector('[data-unit="days"]'),
  hours: document.querySelector('[data-unit="hours"]'),
  minutes: document.querySelector('[data-unit="minutes"]'),
  seconds: document.querySelector('[data-unit="seconds"]'),
};

const targetDate = new Date(countdown.dataset.targetDate);

function pad(value) {
  return String(value).padStart(2, "0");
}

function renderCountdown() {
  const now = new Date();
  const distance = targetDate.getTime() - now.getTime();

  if (distance <= 0) {
    values.days.textContent = "00";
    values.hours.textContent = "00";
    values.minutes.textContent = "00";
    values.seconds.textContent = "00";
    countdown.classList.add("is-live");
    statusNode.textContent = "Врата открыты. Возвращение началось.";
    return;
  }

  const totalSeconds = Math.floor(distance / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  values.days.textContent = pad(days);
  values.hours.textContent = pad(hours);
  values.minutes.textContent = pad(minutes);
  values.seconds.textContent = pad(seconds);
}

renderCountdown();
setInterval(renderCountdown, 1000);
