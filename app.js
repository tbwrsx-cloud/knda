let render;

window.complete = function(d) {
  localStorage.setItem('d' + d, '1');
  render();
};

window.quiz = function(d, a) {
  document.getElementById('r' + d).innerText =
    (document.getElementById('q' + d).value === a) ? '✅' : '❌';
};

document.addEventListener('DOMContentLoaded', function() {
  const c = document.getElementById('lessons');

  render = function() {
    let done = 0;
    c.innerHTML = '';
    LESSONS.forEach(l => {
      if (localStorage.getItem('d' + l.day)) done++;
      const d = document.createElement('div');
      d.className = 'card';
      d.innerHTML = `
        <h3>${l.title}</h3>
        <p>${l.kannada}</p>
        <button onclick="speechSynthesis.speak(new SpeechSynthesisUtterance('${l.kannada}'))">🔊 Listen</button>
        <button onclick="complete(${l.day})">Complete</button>
        <input id='q${l.day}' placeholder='Quiz answer'>
        <button onclick="quiz(${l.day},'${l.answer}')">Check</button>
        <span id='r${l.day}'></span>
      `;
      c.appendChild(d);
    });
    document.getElementById('progress').innerText = `${done}/30 completed`;
  };

  const themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.onclick = () => document.body.classList.toggle('dark');
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js');
  }

  render();
});
