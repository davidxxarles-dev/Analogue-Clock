const hourHand   = document.getElementById('hour-hand');
const minuteHand = document.getElementById('minute-hand');
const secondHand = document.getElementById('second-hand');
const digital    = document.getElementById('digital-clock');

function pad(num) {
  return String(num).padStart(2, "0");
}

function tick() {
  const now = new Date();

  // Smooth analogue movement
  const ms   = now.getMilliseconds();
  const s    = now.getSeconds() + ms / 1000;
  const m    = now.getMinutes() + s  / 60;
  const h    = (now.getHours() % 12) + m / 60;

  const sDeg = s * 6;   // 360/60
  const mDeg = m * 6;
  const hDeg = h * 30;  // 360/12

  secondHand.style.setProperty('--rotation', `${sDeg}deg`);
  minuteHand.style.setProperty('--rotation', `${mDeg}deg`);
  hourHand.style.setProperty('--rotation',   `${hDeg}deg`);

  // Digital clock
  const hh = pad(now.getHours());
  const mm = pad(now.getMinutes());
  const ss = pad(now.getSeconds());
  digital.textContent = `${hh}:${mm}:${ss}`;

  requestAnimationFrame(tick);
}

tick();

const clock = document.querySelector('.clock');
const numbers = clock.querySelectorAll('.num');
const radius = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--size')) / 2 - 20;

numbers.forEach(num => {
  const i = parseInt(num.style.getPropertyValue('--i'));
  const angle = (i - 3) * (Math.PI / 6); // shift so 12 is at top
  const x = radius * Math.cos(angle);
  const y = radius * Math.sin(angle);
  num.style.left = `calc(50% + ${x}px)`;
  num.style.top  = `calc(50% + ${y}px)`;
  num.style.transform = 'translate(-50%, -50%)';
});


