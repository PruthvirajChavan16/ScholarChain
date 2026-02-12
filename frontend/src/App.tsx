import { Route, Routes, Link } from 'react-router-dom';
import { Home } from './pages/Home';
import { Results } from './pages/Results';
import { Verify } from './pages/Verify';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
        <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-primary">ScholarChain</span>
            <span className="text-xs text-slate-400">AI + Blockchain</span>
          </Link>
          <nav className="flex gap-4 text-sm">
            <Link to="/" className="hover:text-primary">
              Detect
            </Link>
            <Link to="/verify" className="hover:text-primary">
              Verify
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 mx-auto max-w-5xl w-full px-4 py-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/results" element={<Results />} />
          <Route path="/verify" element={<Verify />} />
        </Routes>
      </main>
    </div>
  );
}

