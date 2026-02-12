import { useLocation, Link, Navigate } from 'react-router-dom';
import type { DetectScamResponse } from '../services/api';

interface LocationState {
  input: {
    text: string;
    url?: string;
  };
  result: DetectScamResponse;
}

export function Results() {
  const location = useLocation();
  const state = location.state as LocationState | null;

  if (!state) {
    return <Navigate to="/" replace />;
  }

  const { input, result } = state;
  const percent = Math.round(result.scam_probability * 100);

  return (
    <div className="space-y-6">
      <Link to="/" className="text-sm text-slate-400 hover:text-primary">
        ← Back to search
      </Link>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold flex items-center gap-2">
          Scam analysis result
          <span className="text-xs px-2 py-0.5 rounded-full border border-slate-700 text-slate-300">
            {result.recommendation}
          </span>
        </h2>

        <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-4">
          <div>
            <p className="text-sm text-slate-300 mb-1">Scam probability</p>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-3 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    percent < 30 ? 'bg-emerald-500' : percent < 70 ? 'bg-amber-400' : 'bg-red-500'
                  }`}
                  style={{ width: `${percent}%` }}
                />
              </div>
              <span className="text-lg font-semibold">{percent}%</span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-200">Red flags detected</p>
            {result.red_flags.length === 0 ? (
              <p className="text-sm text-slate-400">No obvious red flags detected.</p>
            ) : (
              <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                {result.red_flags.map((flag, idx) => (
                  <li key={idx}>{flag}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold">Verified alternative scholarships</h3>
        <div className="grid gap-3 md:grid-cols-2">
          {result.verified_alternatives.map((alt, idx) => (
            <div
              key={idx}
              className="border border-emerald-700/40 bg-emerald-900/10 rounded-lg px-3 py-2 text-sm text-slate-100"
            >
              ✅ {alt}
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold">Original input</h3>
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-3 text-sm text-slate-300 space-y-2">
          {input.url && (
            <p>
              <span className="font-medium text-slate-200">URL: </span>
              {input.url}
            </p>
          )}
          <p className="whitespace-pre-wrap">{input.text}</p>
        </div>
      </section>
    </div>
  );
}

