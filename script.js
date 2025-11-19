const endTime = new Date(2025, 8, 6, 11, 51, 0).getTime();
const startTime = Date.now();
const totalTime = endTime - startTime;

x = setInterval(function updeteTimer() {
  const currentTime = Date.now();
  const timePending = endTime - currentTime;
  const timeCompleted = currentTime - startTime;


  const dayInMilli = 24 * 60 * 60 * 1000;
  const hourInMilli = 60 * 60 * 1000;
  const minuteInMilli = 60 * 1000;

  const days = Math.floor(timePending / dayInMilli);
  const hours = Math.floor((timePending % dayInMilli) / hourInMilli);
  const minutes = Math.floor((timePending % hourInMilli) / minuteInMilli);
  const seconds = Math.floor((timePending % minuteInMilli) / 1000);

  document.getElementById("days").innerHTML = days;
  document.getElementById("hrs").innerHTML = hours;
  document.getElementById("mins").innerHTML = minutes;
  document.getElementById("secs").innerHTML = seconds;

  const progress = (timeCompleted / totalTime) * 100;

  if (timePending < 0) {
    clearInterval(x);
    document.getElementsByClassName("countdown")[0].textContent = "Expired"
  
  }

  document.getElementById("progress-field").style.width = progress + "%";
}, 1000);
