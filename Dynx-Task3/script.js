function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();

  // Add leading zeros
  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;

  document.getElementById('clock').textContent = `${hours}:${minutes}`;
}

// Initial call plus update every second
updateClock();
setInterval(updateClock, 1000);
