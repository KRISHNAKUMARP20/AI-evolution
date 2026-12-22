import React from 'react';

export const BrandLogo: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <img
    src="/images/logo.svg"
    alt="AI EVOLUTION Logo"
    className={`rounded-xl object-contain shrink-0 ${className}`}
  />
);
