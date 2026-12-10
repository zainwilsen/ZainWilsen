'use strict';
function ageOn(date){return date.getFullYear()-2008-Number(date.getMonth()<2||(date.getMonth()===2&&date.getDate()<28));}
function refresh(){const now=new Date();document.getElementById('age').textContent=' ('+ageOn(now)+' years)';document.getElementById('year').textContent=String(now.getFullYear());}
refresh();setInterval(refresh,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh();});
const menu=document.querySelector('.menu');menu.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{menu.open=false;}));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus();}});