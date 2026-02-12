import { analyzePage, reportScam } from '../utils/api-client.js';

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'SCHOLARCHAIN_ANALYZE') {
    const { text, url } = message.payload;
    analyzePage(text, url)
      .then((result) => {
        sendResponse({ ok: true, result });
      })
      .catch((error) => {
        console.error('ScholarChain analyze error', error);
        sendResponse({ ok: false, error: error.message });
      });

    return true; // keep channel open for async response
  }

  if (message.type === 'SCHOLARCHAIN_REPORT') {
    const { url, description } = message.payload;
    reportScam(url, description)
      .then((result) => sendResponse({ ok: true, result }))
      .catch((error) => {
        console.error('ScholarChain report error', error);
        sendResponse({ ok: false, error: error.message });
      });
    return true;
  }
});

