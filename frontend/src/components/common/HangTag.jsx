import React from 'react';

const HangTag = ({
  children,
  variant = 'brass', // brass, emerald, ink, chalk, signal
  size = 'md', // sm, md, lg
  rotation = '-rotate-6', // rotation class
  holeBg = 'bg-chalk', // matches container bg to simulate transparent punch
  className = '',
  ...props
}) => {
  const baseStyles = 'relative inline-flex items-center font-mono font-medium tracking-tight border border-ink/10 shadow-[2px_2px_0px_rgba(20,17,15,0.15)] transition-transform duration-200 select-none';
  
  const variantStyles = {
    brass: 'bg-brass text-ink border-ink/20',
    emerald: 'bg-emerald text-chalk border-emerald/20',
    ink: 'bg-ink text-chalk border-white/10',
    chalk: 'bg-white text-ink border-ink/15',
    signal: 'bg-signal text-chalk border-signal/20',
  };

  const sizeStyles = {
    sm: 'text-xs px-2.5 py-1 gap-1.5 rounded-[2px]',
    md: 'text-sm px-3.5 py-1.5 gap-2 rounded-[3px]',
    lg: 'text-base px-5 py-2.5 gap-2.5 rounded-[4px]',
  };

  const holeSize = {
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
    lg: 'w-2.5 h-2.5',
  };

  return (
    <div
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${rotation} ${className}`}
      {...props}
    >
      {/* Thread Hole */}
      <span className={`block rounded-full border border-ink/25 shadow-inner shrink-0 ${holeSize[size]} ${holeBg}`} />
      
      {/* Tag content */}
      <span className="leading-none pt-[1px]">{children}</span>
    </div>
  );
};

export default HangTag;
