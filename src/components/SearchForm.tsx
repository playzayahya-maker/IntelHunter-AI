import { Crosshair, MapPin, Briefcase } from 'lucide-react';
import { REGIONS } from '../types';
import type { Region } from '../types';

interface SearchFormProps {
  jobTitle: string;
  region: Region;
  isLoading: boolean;
  onJobTitleChange: (title: string) => void;
  onRegionChange: (region: Region) => void;
  onLaunch: () => void;
}

/**
 * Search form component with job title input, region dropdown,
 * and the "Launch Intelligence Hunt" button.
 */
export default function SearchForm({
  jobTitle,
  region,
  isLoading,
  onJobTitleChange,
  onRegionChange,
  onLaunch,
}: SearchFormProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLaunch();
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8">
      <div className="bg-cyber-card border border-cyber-border rounded-xl p-6 cyber-card">
        {/* Section header */}
        <div className="flex items-center gap-2 mb-5">
          <Crosshair className="w-4 h-4 text-neon-cyan" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-text-secondary">
            Target Parameters
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Job Title Input */}
          <div>
            <label className="flex items-center gap-2 text-xs font-medium text-text-secondary mb-2">
              <Briefcase className="w-3.5 h-3.5" />
              Job Title
            </label>
            <input
              type="text"
              value={jobTitle}
              onChange={(e) => onJobTitleChange(e.target.value)}
              placeholder="e.g., Coiffeur, Data Engineer, UX Designer..."
              className="cyber-input w-full px-4 py-3 rounded-lg text-sm"
              disabled={isLoading}
            />
          </div>

          {/* Region Dropdown */}
          <div>
            <label className="flex items-center gap-2 text-xs font-medium text-text-secondary mb-2">
              <MapPin className="w-3.5 h-3.5" />
              Region
            </label>
            <select
              value={region}
              onChange={(e) => onRegionChange(e.target.value as Region)}
              className="cyber-input w-full px-4 py-3 rounded-lg text-sm appearance-none cursor-pointer"
              disabled={isLoading}
            >
              {REGIONS.map((r) => (
                <option key={r} value={r} className="bg-cyber-surface text-text-primary">
                  {r}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Launch Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="cyber-btn w-full py-3.5 rounded-lg font-semibold text-sm uppercase tracking-wider flex items-center justify-center gap-3"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-neon-cyan/30 border-t-neon-cyan rounded-full cyber-spinner" />
              <span>Agent Scanning...</span>
            </>
          ) : (
            <>
              <Crosshair className="w-4 h-4" />
              <span>Launch Intelligence Hunt</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
