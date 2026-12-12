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

const workCount = document.getElementById('work-count');
const totalWorks = document.querySelectorAll('.work-list > .work').length;
workCount.textContent = String(totalWorks).padStart(2, '0');
workCount.setAttribute('aria-label', totalWorks + (totalWorks === 1 ? ' project' : ' projects'));
