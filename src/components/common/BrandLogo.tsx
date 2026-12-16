import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { COMPANY_NAME, LOGO_URL } from '../../data/curriculum';

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = 'h-9 w-9' }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${className} flex items-center justify-center rounded-lg bg-cyan-600/20 border border-cyan-500/40 text-cyan-400 shrink-0`}
        title={COMPANY_NAME}
      >
        <ShieldCheck className="w-5 h-5" />
      </div>
    );
  }

  return (
    <img
      src={LOGO_URL}
      alt={COMPANY_NAME}
      crossOrigin="anonymous"
      onError={() => setFailed(true)}
      className={`${className} rounded-lg object-cover bg-white shrink-0 border border-white/15`}
    />
  );
}
