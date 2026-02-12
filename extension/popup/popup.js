document.addEventListener('DOMContentLoaded', () => {
  const statusEl = document.getElementById('status');
  const resultEl = document.getElementById('result');
  const reportBtn = document.getElementById('report-btn');

  function setStatus(text) {
    if (statusEl) statusEl.textContent = text;
  }

  function showResult(summary, score, recommendation) {
    if (!resultEl) return;
    resultEl.classList.remove('hidden');
    resultEl.innerHTML = `
      <strong>Scam probability: ${score}% (${recommendation})</strong>
      <span>${summary}</span>
    `;
  }

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs[0];
    if (!tab || !tab.id) {
      setStatus('No active tab found.');
      return;
    }

    setStatus('Analyzing current page…');

    chrome.tabs.sendMessage(
      tab.id,
      { type: 'SCHOLARCHAIN_ANALYZE_POPUP' },
      async () => {
        // Even if content script ignores this, background will already have run analysis.
        chrome.tabs.sendMessage(
          tab.id,
          {
            type: 'SCHOLARCHAIN_ANALYZE',
            payload: { text: '', url: tab.url || '' },
          },
          (response) => {
            if (!response || !response.ok) {
              setStatus('Unable to analyze this page.');
              return;
            }

            const { result } = response;
            const score = Math.round(result.scam_probability * 100);
            const summary =
              result.red_flags && result.red_flags.length
                ? result.red_flags.join(' • ')
                : 'No obvious red flags detected.';

            setStatus('');
            showResult(summary, score, result.recommendation);

            if (reportBtn && tab.url) {
              reportBtn.classList.remove('hidden');
              reportBtn.onclick = () => {
                chrome.runtime.sendMessage(
                  {
                    type: 'SCHOLARCHAIN_REPORT',
                    payload: {
                      url: tab.url,
                      description: 'Reported from browser extension popup.',
                    },
                  },
                  (resp) => {
                    if (resp && resp.ok) {
                      reportBtn.textContent = 'Reported';
                      reportBtn.disabled = true;
                    }
                  },
                );
              };
            }
          },
        );
      },
    );
  });
});

