import { useState } from 'react';
import { company } from '../data/siteData';

export default function Logo({ className = 'h-12' }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <span className="text-base font-bold tracking-tight">LA Car Center <span className="text-prime-gold">Prime</span></span>;
  }
  return <img src="/lalogo.webp" alt={company.name} onError={() => setFailed(true)} className={`w-auto ${className}`} />;
}