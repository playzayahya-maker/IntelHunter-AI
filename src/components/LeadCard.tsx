import { useState } from 'react';
import {
  Building2,
  Globe,
  UserCog,
  UserCheck,
  Mail,
  MessageSquareQuote,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import type { RecruitmentLead } from '../types';

interface LeadCardProps {
  lead: RecruitmentLead;
  index: number;
}

/**
 * Individual lead card component with cyber-themed styling.
 * Renders company info, both contacts from the leads array,
 * the personalized pitch hook, and a "Copy Pitch" button.
 */
export default function LeadCard({ lead, index }: LeadCardProps) {
  const [copied, setCopied] = useState(false);

  /** Build a full outreach pitch text and copy to clipboard */
  const handleCopyPitch = async () => {
    const contactNames = lead.leads.map((c) => c.name).join(' / ');
    const contactEmails = lead.leads.map((c) => `${c.role}: ${c.email}`).join('\n');
    const pitchText = `Company: ${lead.company_name}\nWebsite: ${lead.website}\nContacts: ${contactNames}\n${contactEmails}\n\nPitch:\n${lead.pitch_hook}\n\n---\nHi,\n\n${lead.pitch_hook}\n\nI'd love to connect regarding opportunities at ${lead.company_name}.\n\nBest regards`;
    try {
      await navigator.clipboard.writeText(pitchText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textArea = document.createElement('textarea');
      textArea.value = pitchText;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  // Cycle accent colors for visual variety
  const accentVars = [
    '#00f0ff', // cyan
    '#00ff88', // green
    '#ff00ff', // magenta
    '#3b82f6', // blue
    '#ff8800', // orange
    '#facc15', // yellow
    '#00f0ff', // cyan repeat
  ];
  const accent = accentVars[index % accentVars.length];

  // Icon map for contact roles
  const getRoleIcon = (role: string) => {
    if (role.toLowerCase().includes('hr') || role.toLowerCase().includes('human')) {
      return <UserCheck className="w-3.5 h-3.5" style={{ color: accent }} />;
    }
    return <UserCog className="w-3.5 h-3.5" style={{ color: accent }} />;
  };

  return (
    <div
      className="cyber-card bg-cyber-card border border-cyber-border rounded-xl p-5 fade-in-up flex flex-col"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* ── Card Header ──────────────────────────────────────── */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
            style={{
              backgroundColor: `${accent}11`,
              border: `1px solid ${accent}44`,
            }}
          >
            <Building2 className="w-5 h-5" style={{ color: accent }} />
          </div>
          <div className="min-w-0">
            <h3 className="text-base font-bold text-text-primary truncate">
              {lead.company_name}
            </h3>
            <a
              href={
                lead.website.startsWith('http') ? lead.website : `https://${lead.website}`
              }
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-neon-cyan hover:text-neon-cyan/80 transition-colors truncate"
            >
              <Globe className="w-3 h-3 shrink-0" />
              <span className="truncate">{lead.website}</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          </div>
        </div>
        <span
          className="text-[10px] font-mono px-2 py-1 rounded border shrink-0"
          style={{
            color: accent,
            borderColor: `${accent}33`,
            backgroundColor: `${accent}0d`,
          }}
        >
          #{String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* ── Contact Details (leads array) ────────────────────── */}
      <div className="space-y-3 mb-4">
        {lead.leads.map((contact, ci) => (
          <div
            key={ci}
            className="bg-cyber-bg/40 border border-cyber-border rounded-lg p-3"
          >
            {/* Role badge */}
            <div className="flex items-center gap-2 mb-2">
              {getRoleIcon(contact.role)}
              <span
                className="text-[10px] font-semibold uppercase tracking-wider"
                style={{ color: accent }}
              >
                {contact.role}
              </span>
            </div>
            {/* Name */}
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs text-text-muted w-14 shrink-0">Name</span>
              <span className="text-sm text-text-primary font-medium truncate">
                {contact.name}
              </span>
            </div>
            {/* Email */}
            <div className="flex items-center gap-2">
              <Mail className="w-3 h-3 text-text-muted shrink-0" />
              <span className="text-xs font-mono text-neon-cyan truncate">
                {contact.email}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* ── Pitch Hook ───────────────────────────────────────── */}
      <div className="bg-cyber-bg/50 border border-cyber-border rounded-lg p-3.5 mb-4 flex-1">
        <div className="flex items-center gap-2 mb-2">
          <MessageSquareQuote className="w-3.5 h-3.5 text-neon-green" />
          <span className="text-[10px] font-semibold uppercase tracking-wider text-neon-green">
            Pitch Hook
          </span>
        </div>
        <p className="text-sm text-text-secondary leading-relaxed">{lead.pitch_hook}</p>
      </div>

      {/* ── Copy Pitch Button ────────────────────────────────── */}
      <button
        onClick={handleCopyPitch}
        className={`w-full py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all mt-auto ${
          copied
            ? 'bg-neon-green/10 border border-neon-green/30 text-neon-green'
            : 'bg-cyber-bg/50 border border-cyber-border text-text-secondary hover:border-neon-cyan/30 hover:text-neon-cyan'
        }`}
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5" />
            Pitch Copied!
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            Copy Pitch
          </>
        )}
      </button>
    </div>
  );
}
