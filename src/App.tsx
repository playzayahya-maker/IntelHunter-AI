import { useState, useCallback } from 'react';
import { AlertTriangle, Terminal, Sparkles } from 'lucide-react';
import Sidebar from './components/Sidebar';
import SearchForm from './components/SearchForm';
import LoadingOverlay from './components/LoadingOverlay';
import Dashboard from './components/Dashboard';
import { getRecruitmentLeads } from './services/groqApi';
import type { RecruitmentLead, Region, SearchStatus } from './types';

/**
 * Main Application Component — Recruitment Intelligence AI Hunter Agent
 *
 * Architecture:
 * - Sidebar: API key management
 * - Main: Search form + results dashboard
 * - State: All state managed here, passed down via props
 */
export default function App() {
  // ─── State ──────────────────────────────────────────────────────
  const [apiKey, setApiKey] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [region, setRegion] = useState<Region>('France');
  const [status, setStatus] = useState<SearchStatus>('idle');
  const [leads, setLeads] = useState<RecruitmentLead[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [lastSearch, setLastSearch] = useState<{ jobTitle: string; region: string } | null>(null);

  // ─── Launch Intelligence Hunt ───────────────────────────────────
  const handleLaunch = useCallback(async () => {
    // Validation
    if (!apiKey.trim()) {
      setError('Please enter your Groq API Key in the sidebar before launching.');
      return;
    }
    if (!jobTitle.trim()) {
      setError('Please enter a Job Title to search for.');
      return;
    }

    // Reset & start loading
    setError(null);
    setStatus('loading');
    setLeads([]);

    try {
      const results = await getRecruitmentLeads(jobTitle, region, apiKey);
      setLeads(results);
      setLastSearch({ jobTitle, region });
      setStatus('success');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An unexpected error occurred.';
      setError(message);
      setStatus('error');
    }
  }, [apiKey, jobTitle, region]);

  // ─── Render ─────────────────────────────────────────────────────
  return (
    <div className="flex min-h-screen cyber-grid-bg">
      {/* Scan line effect */}
      <div className="scanline" />

      {/* Sidebar */}
      <Sidebar apiKey={apiKey} onApiKeyChange={setApiKey} />

      {/* Main Content */}
      <main className="flex-1 min-h-screen overflow-auto">
        <div className="max-w-6xl mx-auto px-6 py-8">
          {/* Page Header */}
          <header className="mb-8">
            <div className="flex items-center gap-2 mb-1">
              <Terminal className="w-4 h-4 text-neon-cyan" />
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-text-muted">
                recruitment_intelligence // mission_control
              </span>
            </div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">
              AI Recruitment{' '}
              <span className="text-neon-cyan neon-text">Intelligence</span>{' '}
              Hunter
            </h1>
            <p className="text-sm text-text-secondary max-w-2xl">
              Deploy an AI-powered agent to scan the market, identify active hiring companies,
              and generate personalized outreach pitches — all in seconds.
            </p>
          </header>

          {/* Search Form */}
          <SearchForm
            jobTitle={jobTitle}
            region={region}
            isLoading={status === 'loading'}
            onJobTitleChange={setJobTitle}
            onRegionChange={setRegion}
            onLaunch={handleLaunch}
          />

          {/* Error Alert */}
          {error && (
            <div className="mb-6 bg-red-500/5 border border-red-500/20 rounded-xl p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-red-400 mb-1">Agent Error</p>
                <p className="text-sm text-red-300/80">{error}</p>
              </div>
            </div>
          )}

          {/* Loading State */}
          {status === 'loading' && <LoadingOverlay />}

          {/* Results Dashboard */}
          {status === 'success' && leads.length > 0 && lastSearch && (
            <Dashboard
              leads={leads}
              jobTitle={lastSearch.jobTitle}
              region={lastSearch.region}
            />
          )}

          {/* Empty / Idle State */}
          {status === 'idle' && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-20 h-20 rounded-full bg-cyber-card border border-cyber-border flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-text-muted" />
              </div>
              <h3 className="text-lg font-semibold text-text-secondary mb-2">
                Ready to Hunt
              </h3>
              <p className="text-sm text-text-muted max-w-md">
                Enter a job title and region above, then launch the intelligence hunt.
                The AI agent will identify 7 companies actively hiring and generate
                personalized outreach pitches.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {['Configure API Key', 'Set Target Parameters', 'Launch Hunt'].map(
                  (step, i) => (
                    <div
                      key={step}
                      className="bg-cyber-card border border-cyber-border rounded-lg p-3 text-center"
                    >
                      <div className="w-6 h-6 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center mx-auto mb-2">
                        <span className="text-[10px] font-mono text-neon-cyan font-bold">
                          {i + 1}
                        </span>
                      </div>
                      <p className="text-[11px] text-text-muted">{step}</p>
                    </div>
                  )
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
