import { Radar, Search, Database, Cpu } from 'lucide-react';
import { useState, useEffect } from 'react';

/**
 * Full loading overlay with animated cyber-themed scanner.
 * Shows progress steps to keep the user engaged during API calls.
 */
export default function LoadingOverlay() {
  const [step, setStep] = useState(0);

  const steps = [
    { icon: Search, text: 'Initializing Hunter Agent...' },
    { icon: Database, text: 'Scanning recruitment databases...' },
    { icon: Radar, text: 'Analyzing company growth signals...' },
    { icon: Cpu, text: 'Generating personalized pitch hooks...' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % steps.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const CurrentIcon = steps[step].icon;

  return (
    <div className="flex flex-col items-center justify-center py-20">
      {/* Animated scanner */}
      <div className="relative mb-8">
        {/* Outer rings */}
        <div className="absolute inset-0 w-24 h-24 rounded-full border border-neon-cyan/20 pulse-ring" />
        <div
          className="absolute inset-0 w-24 h-24 rounded-full border border-neon-cyan/10 pulse-ring"
          style={{ animationDelay: '0.5s' }}
        />
        {/* Center icon */}
        <div className="w-24 h-24 rounded-full bg-cyber-card border-2 border-neon-cyan/40 flex items-center justify-center glow-border">
          <CurrentIcon className="w-10 h-10 text-neon-cyan" />
        </div>
      </div>

      {/* Step text */}
      <div className="text-center">
        <p className="text-neon-cyan font-mono text-sm mb-3 neon-text">{steps[step].text}</p>
        {/* Progress dots */}
        <div className="flex items-center justify-center gap-2">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === step ? 'bg-neon-cyan scale-125' : i < step ? 'bg-neon-cyan/40' : 'bg-cyber-border'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Terminal-style log */}
      <div className="mt-8 bg-cyber-bg/80 border border-cyber-border rounded-lg p-4 w-full max-w-md font-mono text-[11px]">
        <div className="text-text-muted mb-1">
          <span className="text-neon-green">▸</span> agent.init() — <span className="text-neon-cyan">OK</span>
        </div>
        <div className="text-text-muted mb-1">
          <span className="text-neon-green">▸</span> groq.connect(llama-3.3-70b) — <span className="text-neon-cyan">OK</span>
        </div>
        <div className="text-text-muted cursor-blink">
          <span className="text-neon-yellow">▸</span> scanning targets...
        </div>
      </div>
    </div>
  );
}
