// Reusable quiz widget. Markup: <div class="quiz"><p class="q">..</p><button data-fb="..">..</button><button data-correct data-fb="..">..</button>...<p class="fb"></p></div>
(function () {
  const quizzes = [...document.querySelectorAll('.quiz')]; let right = 0, answered = 0;
  const score = document.getElementById('score');
  const render = () => { if (score) score.textContent = `Answered ${answered} of ${quizzes.length} · first-try correct ${right}`; };
  quizzes.forEach(q => {
    const btns = [...q.querySelectorAll('button')], fb = q.querySelector('.fb'); let tried = false;
    btns.forEach(b => b.addEventListener('click', () => {
      if (b.disabled) return;
      const ok = b.hasAttribute('data-correct');
      b.classList.add(ok ? 'right' : 'wrong'); fb.textContent = b.dataset.fb || '';
      if (!tried) { tried = true; answered++; if (ok) right++; render(); }
      if (ok) btns.forEach(x => x.disabled = true); else b.disabled = true;
    }));
  });
  render();
})();
