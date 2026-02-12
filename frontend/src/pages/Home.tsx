import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { detectScam } from '../services/api';

export function Home() {
  const [text, setText] = useState('');
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const result = await detectScam({
        text,
        url: url || undefined,
        context: 'website',
      });
      navigate('/results', { state: { input: { text, url }, result } });
    } catch (err) {
      console.error(err);
      setError('Failed to analyze. Please check if the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <section className="text-center space-y-3">
        <h1 className="text-3xl md:text-4xl font-bold">
          Protect yourself from scholarship scams
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Paste any scholarship offer, email, or website. ScholarChain will analyze it using AI and
          blockchain-verified signals to flag potential scams.
        </p>
      </section>

      <form
        onSubmit={handleSubmit}
        className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 md:p-6 space-y-4"
      >
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">
            Scholarship offer text
          </label>
          <textarea
            className="w-full min-h-[150px] rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/60"
            placeholder="Paste scholarship description, email content, or WhatsApp message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">
            Website URL (optional)
          </label>
          <input
            type="url"
            className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/60"
            placeholder="https://example-scholarship.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={loading || !text.trim()}
          className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-blue-600 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? 'Analyzing…' : 'Analyze for Scams'}
        </button>
      </form>
    </div>
  );
}

