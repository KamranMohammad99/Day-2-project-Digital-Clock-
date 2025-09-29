function updateClock() {
  let now = new Date(); 
  let time = now.toLocaleTimeString(); 
  document.getElementById("clock").innerText = time; 
}

setInterval(updateClock, 1000); 
