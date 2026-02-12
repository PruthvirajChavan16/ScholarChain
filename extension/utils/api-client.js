const API_URL = (typeof importScripts === 'function' && self.ENV_API_URL) || 'http://localhost:8000';

export async function analyzePage(text, url) {
  const response = await fetch(`${API_URL}/api/v1/detect-scam`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text,
      url,
      context: 'website',
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to call backend');
  }

  return response.json();
}

export async function reportScam(url, description) {
  const response = await fetch(`${API_URL}/api/v1/report-scam`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      url,
      description,
      category: 'extension_report',
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to report scam');
  }

  return response.json();
}

