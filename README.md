## ScholarChain

AI-powered scholarship scam detection with blockchain verification, built as a hackathon-ready monorepo.

### Structure

- `backend/` – FastAPI API (AI detection, blockchain verification, community reports)
- `frontend/` – React + TypeScript web app
- `smart-contracts/` – Algorand PyTeal smart contracts and scripts
- `extension/` – Chrome extension (Manifest V3)
- `data/` – Sample training and demo data
- `docs/` – Additional documentation
- `scripts/` – Utility scripts (training, deployment)
- `tests/` – Integration tests

### Backend – FastAPI

1. Open a terminal in `backend/`.
2. Create and activate a virtual environment (optional but recommended).
3. Install dependencies:
   - `pip install -r requirements.txt`
4. Run the API:
   - `uvicorn app.main:app --reload --port 8000`
5. Visit `http://localhost:8000/docs` for interactive API docs.

By default, a local SQLite DB (`scholarchain.db`) is used for scam reports. You can override via `DATABASE_URL`.

### Frontend – React + Vite + Tailwind

1. Open a terminal in `frontend/`.
2. Install dependencies:
   - `npm install`
3. (Optional) set backend URL:
   - Create `.env` with `VITE_API_URL=http://localhost:8000`
4. Start dev server:
   - `npm run dev`

The app exposes:
- Home page to submit scholarship text/URL for `/api/v1/detect-scam`
- Results page to visualize scam probability and red flags
- Verify page to query `/api/v1/verify-credential`

### Chrome Extension

1. Ensure the backend is running on `http://localhost:8000`.
2. In Chrome, open `chrome://extensions`.
3. Enable “Developer mode” and click “Load unpacked”.
4. Select the `extension/` folder.
5. Visit a scholarship site and open the extension popup; it will call `/api/v1/detect-scam` and can report scams to `/api/v1/report-scam`.


