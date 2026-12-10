'use strict';

function ageOn(date) {
  const beforeBirthday = date.getMonth() < 2 ||
    (date.getMonth() === 2 && date.getDate() < 28);
  return date.getFullYear() - 2008 - Number(beforeBirthday);
}

function refreshDate() {
  const now = new Date();
  document.getElementById('age').textContent = ' (' + ageOn(now) + ' years)';
  document.getElementById('year').textContent = String(now.getFullYear());
}

refreshDate();
setInterval(refreshDate, 60000);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) refreshDate();
});
