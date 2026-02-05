const audio = document.querySelector("audio");
const playBtn = document.querySelector(".play");
const stopBtn = document.querySelector(".stop");
const progress = document.querySelector('input[type="range"]');

const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration-time");

stopBtn.style.display = "none";

const togglePlay = () => {
  if (audio.paused) {
    audio.play();
    playBtn.style.display = "none";
    stopBtn.style.display = "block";
  } else {
    audio.pause();
    stopBtn.style.display = "none";
    playBtn.style.display = "block";
  }
};

playBtn.addEventListener("click", togglePlay);
stopBtn.addEventListener("click", togglePlay);

progress.max = 100;

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
};

audio.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});
