import { useState } from 'react';
import { KeyRound, Eye, EyeOff, ShieldCheck, Zap } from 'lucide-react';

interface SidebarProps {
  apiKey: string;
  onApiKeyChange: (key: string) => void;
}

/**
 * Sidebar component for API key input and application branding.
 * The API key is stored in parent state (never hardcoded).
 */
export default function Sidebar({ apiKey, onApiKeyChange }: SidebarProps) {
  const [showKey, setShowKey] = useState(false);

  return (
    <aside className="w-80 min-h-screen bg-cyber-surface border-r border-cyber-border flex flex-col shrink-0">
      {/* Logo / Brand */}
      <div className="p-6 border-b border-cyber-border">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-cyan/20 to-neon-blue/20 border border-neon-cyan/30 flex items-center justify-center">
            <Zap className="w-5 h-5 text-neon-cyan" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-text-primary tracking-tight">
              Recruit<span className="text-neon-cyan neon-text">Intel</span>
            </h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-text-muted font-mono">
              AI Hunter Agent v2.0
            </p>
          </div>
        </div>
      </div>

      {/* API Key Section */}
      <div className="p-6 flex-1">
        <div className="mb-6">
          <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text-secondary mb-3">
            <KeyRound className="w-3.5 h-3.5 text-neon-cyan" />
            Groq API Key
          </label>
          <div className="relative">
            <input
              type={showKey ? 'text' : 'password'}
              value={apiKey}
              onChange={(e) => onApiKeyChange(e.target.value)}
              placeholder="gsk_xxxxxxxxxxxxxxxx"
              className="cyber-input w-full px-4 py-3 rounded-lg text-sm font-mono pr-10"
            />
            <button
              type="button"
              onClick={() => setShowKey(!showKey)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-neon-cyan transition-colors"
              aria-label={showKey ? 'Hide API key' : 'Show API key'}
            >
              {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          <p className="text-[11px] text-text-muted mt-2 leading-relaxed">
            Your key is stored locally in memory only. Never transmitted to any server except Groq.
          </p>
        </div>

        {/* Status indicator */}
        <div
          className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${
            apiKey.trim()
              ? 'bg-neon-green/5 border-neon-green/20'
              : 'bg-neon-orange/5 border-neon-orange/20'
          }`}
        >
          <ShieldCheck
            className={`w-4 h-4 ${apiKey.trim() ? 'text-neon-green' : 'text-neon-orange'}`}
          />
          <span
            className={`text-xs font-medium ${
              apiKey.trim() ? 'text-neon-green' : 'text-neon-orange'
            }`}
          >
            {apiKey.trim() ? 'API Key Configured' : 'API Key Required'}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="p-6 border-t border-cyber-border">
        <div className="text-[10px] text-text-muted font-mono space-y-1">
          <p>MODEL: llama-3.3-70b-versatile</p>
          <p>PROVIDER: Groq Cloud</p>
          <p>STATUS: <span className={apiKey.trim() ? 'text-neon-green' : 'text-neon-orange'}>{apiKey.trim() ? 'READY' : 'STANDBY'}</span></p>
        </div>
      </div>
    </aside>
  );
}
