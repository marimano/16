const timeLabelEl = document.querySelector('.time-label');
setCurrentTime();
setInterval(setCurrentTime, 1000);

function setCurrentTime() {
  const currentDate = new Date();
  const hours = currentDate.getHours();
  const minutes = currentDate.getMinutes();
  const seconds = currentDate.getSeconds();
  const timeComponents = [hours, minutes, seconds];
  timeLabelEl.textContent = timeComponents
    .map(component => String(component).padStart(2, 0))
    .join(':');
}