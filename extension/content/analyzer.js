// Extract simple text signals from the page for analysis.
function extractPageText() {
  const bodyText = document.body ? document.body.innerText || '' : '';
  return bodyText.slice(0, 5000); // cap for payload size
}

function getPageUrl() {
  return window.location.href;
}

function showBanner(message) {
  const existing = document.getElementById('scholarchain-banner');
  if (existing) return;

  const banner = document.createElement('div');
  banner.id = 'scholarchain-banner';
  banner.style.position = 'fixed';
  banner.style.top = '0';
  banner.style.left = '0';
  banner.style.right = '0';
  banner.style.zIndex = '2147483647';
  banner.style.background = '#020617';
  banner.style.color = '#f9fafb';
  banner.style.borderBottom = '1px solid #b91c1c';
  banner.style.padding = '8px 12px';
  banner.style.fontSize = '13px';
  banner.style.fontFamily =
    "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

  banner.textContent = message;
  document.body.appendChild(banner);
}

function analyze() {
  const text = extractPageText();
  const url = getPageUrl();

  chrome.runtime.sendMessage(
    {
      type: 'SCHOLARCHAIN_ANALYZE',
      payload: { text, url },
    },
    (response) => {
      if (!response || !response.ok) {
        return;
      }

      const { result } = response;
      const score = Math.round(result.scam_probability * 100);

      if (score >= 70) {
        showBanner(
          `⚠️ ScholarChain: This page looks suspicious (scam probability ${score}%). Proceed with caution.`,
        );
      }
    },
  );
}

// Run shortly after load
window.addEventListener('load', () => {
  setTimeout(analyze, 1500);
});

