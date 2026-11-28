const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');

function runQuizSessions() {
  const element = id => document.getElementById(id);
  const visible = id => !element(id).classList.contains('hidden');
  const profile = () => {
    const store = JSON.parse(localStorage.getItem('cerdik-progress'));
    return store.profiles[store.activeProfile];
  };
  const check = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const sessions = [
    ['practice', 'practice-button', 10],
    ['challenge', 'challenge-button', 5],
    ['exam', 'exam-button', 20],
    ['practice again', 'practice-button', 10],
  ];
  const completed = [];

  try {
    for (const [label, startButton, total] of sessions) {
      if (label === 'exam') {
        const year = element('year-select');
        year.value = '4';
        year.dispatchEvent(new Event('change'));
      }
      const before = profile();
      let correct = 0;
      check(visible(startButton), `${label}: start button is hidden`);
      element(startButton).click();
      check(visible('quiz-panel'), `${label}: quiz did not open`);

      for (let number = 1; number <= total; number++) {
        const context = `${label}, question ${number}`;
        const answers = [...element('quiz-options').children];
        check(element('quiz-count').textContent === `Soalan ${number} daripada ${total}`, `${context}: wrong question counter`);
        check(!visible('quiz-next') && !visible('quiz-feedback'), `${context}: feedback or Next carried over`);
        check(answers.length === 4 && answers.every(button => !button.disabled), `${context}: answers unavailable`);

        answers[0].click();
        check(visible('quiz-feedback') && visible('quiz-next'), `${context}: answering did not unlock Next`);
        check(answers.every(button => button.disabled), `${context}: answers still clickable`);
        answers[1].click();
        const attempts = profile().attempts;
        check(attempts.length === before.attempts.length + number, `${context}: expected exactly one saved attempt`);
        const isCorrect = element('quiz-feedback').textContent.startsWith('Betul!');
        check(attempts.at(-1).correct === isCorrect, `${context}: feedback and saved answer disagree`);
        correct += Number(isCorrect);

        const next = element('quiz-next');
        check(next.textContent === (number === total ? 'Lihat keputusan' : 'Soalan seterusnya'), `${context}: incorrect Next label`);
        next.click();
      }

      const after = profile();
      const stars = correct === total ? 3 : correct >= Math.ceil(total * 0.7) ? 2 : 1;
      check(visible('finish-panel'), `${label}: results did not open`);
      check(element('finish-score').textContent === `${correct} / ${total} jawapan betul`, `${label}: wrong score`);
      check(after.xp - before.xp === correct * 10 && after.stars - before.stars === stars, `${label}: wrong XP or stars`);
      check(after.played === before.played + 1 && after.sessions.length === before.sessions.length + 1, `${label}: session count is wrong`);
      const session = after.sessions[0];
      check(session.total === total && session.correct === correct && session.mode === startButton.replace('-button', ''), `${label}: saved results are wrong`);
      completed.push(`${label} (${total})`);
      element('finish-panel').querySelector('[data-home]').click();
    }
    document.body.dataset.regressionResult = `PASS: ${completed.join(', ')}`;
  } catch (error) {
    document.body.dataset.regressionResult = `FAIL: ${error.message}`;
  }
}

const browser = process.argv[2];
assert.ok(browser, 'Usage: node quiz-regression.cjs <path to Chrome or Edge>');
const scratch = mkdtempSync(join(tmpdir(), 'cerdik-quiz-'));
try {
  const html = readFileSync(join(__dirname, 'index.html'), 'utf8');
  for (const { 1: file } of html.matchAll(/<script src="([^"]+)"><\/script>/g)) {
    cpSync(join(__dirname, file), join(scratch, file));
  }
  const page = join(scratch, 'index.html');
  writeFileSync(page, html.replace('</body>', `<script>(${runQuizSessions})();</script></body>`));
  const result = spawnSync(browser, [
    '--headless',
    '--disable-gpu',
    '--no-first-run',
    `--user-data-dir=${join(scratch, 'profile')}`,
    '--dump-dom',
    pathToFileURL(page).href,
  ], { encoding: 'utf8', timeout: 30000, windowsHide: true });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, result.stderr);
  const outcome = result.stdout.match(/<body\b[^>]*\bdata-regression-result="([^"]+)"/)?.[1];
  assert.ok(outcome?.startsWith('PASS:'), outcome || 'Browser did not report a test result');
  console.log(outcome);
} finally {
  rmSync(scratch, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
