import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const Button = ({
  children,
  variant = 'ink', // ink, emerald, chalk, outline
  size = 'md', // sm, md, lg
  className = '',
  disabled = false,
  loading = false,
  type = 'button',
  onClick,
  ...props
}) => {
  const shouldReduceMotion = useReducedMotion();

  const baseStyles = 'relative inline-flex items-center justify-center font-sans font-bold uppercase tracking-wider transition-colors duration-200 focus-ring disabled:opacity-50 disabled:cursor-not-allowed select-none';
  
  const variantStyles = {
    ink: 'bg-ink text-chalk hover:bg-brass hover:text-ink border border-ink',
    emerald: 'bg-emerald text-chalk hover:bg-brass hover:text-ink border border-emerald',
    chalk: 'bg-chalk text-ink hover:bg-ink hover:text-chalk border border-mist',
    outline: 'bg-transparent text-ink hover:bg-ink hover:text-chalk border border-ink/20 hover:border-ink',
  };

  const sizeStyles = {
    sm: 'text-[10px] px-4 py-2.5 rounded-[2px]',
    md: 'text-xs px-6 py-3.5 rounded-[3px]',
    lg: 'text-sm px-8 py-4.5 rounded-[4px]',
  };

  const animProps = shouldReduceMotion || disabled || loading
    ? {}
    : {
        whileHover: { scale: 1.015 },
        whileTap: { scale: 0.985 },
      };

  return (
    <motion.button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...animProps}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin h-4.5 w-4.5 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Loading...
        </span>
      ) : children}
    </motion.button>
  );
};

export default Button;
