export function createLoadingView(doc = document) {
  const splash = doc.getElementById('splash');
  const label = doc.getElementById('loadingText');
  const retry = doc.getElementById('retry');
  let finished = false;
  let lastPercent = 0;
  let timeout;

  function armTimeout() {
    clearTimeout(timeout);
    timeout = setTimeout(() => view.fail('加载超时，请重试'), 45000);
  }

  const view = {
    progress(completed, total) {
      if (finished || !retry.hidden) return;
      armTimeout();
      if (total > 0) {
        const percent = Math.floor(completed / total * 100);
        lastPercent = Math.max(lastPercent, Math.min(99, percent));
        label.textContent = '正在加载… ' + lastPercent + '%';
      }
    },
    ready() {
      finished = true;
      clearTimeout(timeout);
      doc.documentElement.classList.add('game-ready');
      doc.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#ffe89d');
      splash.hidden = true;
    },
    fail(message = '加载失败，请重试') {
      if (finished) return;
      clearTimeout(timeout);
      label.textContent = message;
      splash.classList.add('failed');
      retry.hidden = false;
    }
  };
  retry.addEventListener('click', () => location.reload());
  doc.getElementById('GameCanvas').addEventListener('contextmenu', event => event.preventDefault());
  armTimeout();
  return view;
}
