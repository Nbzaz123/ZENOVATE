'use client';

interface AuroraBackgroundProps {
  className?: string;
}

export default function AuroraBackground({
  className = '',
}: AuroraBackgroundProps) {
  return (
    <div className={`aurora-bg ${className}`}>
      <div className="aurora-blob aurora-blob-1" />
      <div className="aurora-blob aurora-blob-2" />
      <div className="aurora-blob aurora-blob-3" />
      <div className="aurora-blob aurora-blob-4" />
      {/* Noise texture overlay */}
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
