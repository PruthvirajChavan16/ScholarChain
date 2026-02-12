import { FormEvent, useState } from 'react';
import { verifyCredential } from '../services/api';

export function Verify() {
  const [scholarshipId, setScholarshipId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Awaited<ReturnType<typeof verifyCredential>> | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    setResult(null);
    try {
      const data = await verifyCredential({ scholarship_id: scholarshipId });
      setResult(data);
    } catch (err) {
      console.error(err);
      setError('Failed to verify. Please check if the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="space-y-2">
        <h2 className="text-2xl font-semibold">Verify scholarship credential</h2>
        <p className="text-slate-400 text-sm max-w-xl">
          Enter a scholarship ID (e.g. <code>VIT-MERIT-2026-12345</code>) to check if it exists in
          the blockchain-backed registry.
        </p>
      </section>

      <form
        onSubmit={handleSubmit}
        className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-4"
      >
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-200">Scholarship ID</label>
          <input
            type="text"
            className="w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/60"
            placeholder="VIT-MERIT-2026-12345"
            value={scholarshipId}
            onChange={(e) => setScholarshipId(e.target.value)}
            required
          />
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={loading || !scholarshipId.trim()}
          className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-blue-600 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? 'Verifying…' : 'Verify on Blockchain'}
        </button>
      </form>

      {result && (
        <section className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-3">
          {result.verified ? (
            <>
              <p className="text-emerald-400 font-semibold text-sm">✅ Verified credential</p>
              {result.credential && (
                <dl className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-slate-200">
                  <div>
                    <dt className="text-slate-400">Scholarship</dt>
                    <dd>{result.credential.scholarship_name}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">University</dt>
                    <dd>{result.credential.university}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">Amount</dt>
                    <dd>₹{result.credential.amount.toLocaleString()}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">Issue date</dt>
                    <dd>{result.credential.issue_date}</dd>
                  </div>
                  <div className="md:col-span-2">
                    <dt className="text-slate-400">Blockchain TX</dt>
                    <dd className="font-mono text-xs break-all">
                      {result.credential.blockchain_tx}
                    </dd>
                  </div>
                </dl>
              )}
            </>
          ) : (
            <p className="text-red-400 text-sm">
              ❌ No on-chain credential found for this scholarship ID.
            </p>
          )}
        </section>
      )}
    </div>
  );
}

