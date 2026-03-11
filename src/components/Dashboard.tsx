import { Target, Download, Users, Building2, MessageSquare, Mail } from 'lucide-react';
import type { RecruitmentLead } from '../types';
import LeadCard from './LeadCard';

interface DashboardProps {
  leads: RecruitmentLead[];
  jobTitle: string;
  region: string;
}

/**
 * Dashboard component that renders the lead cards in a responsive grid.
 * Shows summary stats (including total individual contacts) and provides export functionality.
 */
export default function Dashboard({ leads, jobTitle, region }: DashboardProps) {
  // Count total individual contacts across all leads
  const totalContacts = leads.reduce((sum, lead) => sum + lead.leads.length, 0);
  // Count unique emails
  const uniqueEmails = new Set(
    leads.flatMap((lead) => lead.leads.map((c) => c.email))
  ).size;

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(leads, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `recruitment-intel-${jobTitle.toLowerCase().replace(/\s+/g, '-')}-${region.toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  /** Export as CSV for spreadsheet use */
  const handleExportCSV = () => {
    const headers = ['Company', 'Website', 'Contact Role', 'Contact Name', 'Contact Email', 'Pitch Hook'];
    const rows = leads.flatMap((lead) =>
      lead.leads.map((contact) => [
        `"${lead.company_name}"`,
        `"${lead.website}"`,
        `"${contact.role}"`,
        `"${contact.name}"`,
        `"${contact.email}"`,
        `"${lead.pitch_hook.replace(/"/g, '""')}"`,
      ])
    );
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `recruitment-intel-${jobTitle.toLowerCase().replace(/\s+/g, '-')}-${region.toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      {/* ── Results Header ─────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-neon-green/10 border border-neon-green/30 flex items-center justify-center">
            <Target className="w-4 h-4 text-neon-green" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">
              Intelligence Report
            </h2>
            <p className="text-xs text-text-muted font-mono">
              {leads.length} targets • {totalContacts} contacts • {jobTitle} • {region}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyber-card border border-cyber-border text-text-secondary hover:border-neon-green/30 hover:text-neon-green transition-all text-xs font-medium"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
          <button
            onClick={handleExportJSON}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyber-card border border-cyber-border text-text-secondary hover:border-neon-cyan/30 hover:text-neon-cyan transition-all text-xs font-medium"
          >
            <Download className="w-3.5 h-3.5" />
            Export JSON
          </button>
        </div>
      </div>

      {/* ── Stats Bar ──────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Companies', value: leads.length, color: '#00f0ff', icon: Building2 },
          { label: 'Total Contacts', value: totalContacts, color: '#00ff88', icon: Users },
          { label: 'Unique Emails', value: uniqueEmails, color: '#ff00ff', icon: Mail },
          { label: 'Pitches Ready', value: leads.length, color: '#ff8800', icon: MessageSquare },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-cyber-card border border-cyber-border rounded-lg p-3 text-center"
          >
            <div className="flex items-center justify-center gap-2 mb-1">
              <stat.icon className="w-3.5 h-3.5" style={{ color: stat.color }} />
            </div>
            <p
              className="text-2xl font-bold font-mono"
              style={{ color: stat.color }}
            >
              {stat.value}
            </p>
            <p className="text-[10px] uppercase tracking-wider text-text-muted mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* ── Lead Cards Grid ────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {leads.map((lead, index) => (
          <LeadCard key={`${lead.company_name}-${index}`} lead={lead} index={index} />
        ))}
      </div>
    </div>
  );
}
