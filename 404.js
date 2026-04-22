(function () {
  const root = document.documentElement;
  const yearEl = document.getElementById('errorYear');
  const themeBtn = document.getElementById('themeToggle');
  const backBtn = document.getElementById('backBtn');
  const missingPathEl = document.getElementById('missingPath');
  const redirectTextEl = document.getElementById('redirectText');
  const redirectProgressEl = document.getElementById('redirectProgress');
  const toggleRedirectBtn = document.getElementById('toggleRedirectBtn');
  const cancelRedirectBtn = document.getElementById('cancelRedirectBtn');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const updateThemeButton = () => {
    if (!themeBtn) return;
    const isDark = root.classList.contains('dark');
    themeBtn.textContent = isDark ? 'L' : 'D';
    themeBtn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  };

  const storedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (storedTheme === 'dark' || (!storedTheme && prefersDark)) {
    root.classList.add('dark');
  }
  updateThemeButton();

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      root.classList.toggle('dark');
      const isDark = root.classList.contains('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      updateThemeButton();
    });
  }

  if (backBtn) {
    backBtn.addEventListener('click', function () {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = 'index.html';
      }
    });
  }

  if (missingPathEl) {
    const params = new URLSearchParams(window.location.search);
    const pathFromQuery = params.get('path');
    const fullPath = pathFromQuery || (window.location.pathname + window.location.search + window.location.hash);
    missingPathEl.textContent = fullPath || '/';
  }

  const totalSeconds = 12;
  let remainingSeconds = totalSeconds;
  let timer = null;
  let paused = false;
  let canceled = false;

  const updateProgress = () => {
    if (!redirectProgressEl) return;
    const ratio = totalSeconds > 0 ? remainingSeconds / totalSeconds : 0;
    redirectProgressEl.style.transform = 'scaleX(' + Math.max(0, Math.min(1, ratio)) + ')';
  };

  const updateRedirectText = () => {
    if (!redirectTextEl) return;
    if (canceled) {
      redirectTextEl.textContent = 'Auto-redirect canceled.';
      return;
    }
    if (paused) {
      redirectTextEl.textContent = 'Auto-redirect paused at ' + remainingSeconds + 's.';
      return;
    }
    redirectTextEl.textContent = 'Auto-redirect in ' + remainingSeconds + 's.';
  };

  const stopTimer = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  const goHome = () => {
    window.location.href = 'index.html';
  };

  const tick = () => {
    if (paused || canceled) return;
    remainingSeconds -= 1;
    if (remainingSeconds <= 0) {
      remainingSeconds = 0;
      updateProgress();
      updateRedirectText();
      stopTimer();
      goHome();
      return;
    }
    updateProgress();
    updateRedirectText();
  };

  const startTimer = () => {
    stopTimer();
    if (!paused && !canceled) {
      timer = setInterval(tick, 1000);
    }
  };

  if (toggleRedirectBtn) {
    toggleRedirectBtn.addEventListener('click', function () {
      if (canceled) return;
      paused = !paused;
      toggleRedirectBtn.textContent = paused ? 'RESUME REDIRECT' : 'PAUSE REDIRECT';
      updateRedirectText();
      if (paused) {
        stopTimer();
      } else {
        startTimer();
      }
    });
  }

  if (cancelRedirectBtn) {
    cancelRedirectBtn.addEventListener('click', function () {
      canceled = true;
      paused = false;
      stopTimer();
      updateRedirectText();
      if (toggleRedirectBtn) {
        toggleRedirectBtn.disabled = true;
      }
      cancelRedirectBtn.disabled = true;
    });
  }

  document.addEventListener('keydown', function (event) {
    const target = event.target;
    const tagName = target && target.tagName ? target.tagName.toLowerCase() : '';
    if (tagName === 'input' || tagName === 'textarea' || tagName === 'select') return;

    const key = event.key.toLowerCase();
    if (key === 'h') {
      goHome();
    }
    if (key === 'b' && backBtn) {
      backBtn.click();
    }
    if (key === 'c' && cancelRedirectBtn && !cancelRedirectBtn.disabled) {
      cancelRedirectBtn.click();
    }
  });

  updateProgress();
  updateRedirectText();
  startTimer();
})();