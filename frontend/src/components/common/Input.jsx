import React from 'react';

const Input = React.forwardRef(({
  label,
  error,
  type = 'text',
  className = '',
  id,
  ...props
}, ref) => {
  const inputId = id || `input-${Math.random().toString(36).substring(2, 9)}`;

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-[10px] font-bold uppercase tracking-wider text-ink/70 mb-1.5 font-sans"
        >
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        type={type}
        className={`w-full px-4 py-3 rounded-[3px] bg-white border font-sans text-sm focus-ring ${
          error
            ? 'border-signal focus:border-signal'
            : 'border-mist hover:border-ink/25 focus:border-emerald'
        } text-ink placeholder-ink/30 transition-all duration-200 disabled:opacity-50`}
        {...props}
      />
      {error && (
        <p className="mt-1.5 text-xs text-signal font-mono font-medium flex items-center gap-1">
          <span>▪</span> {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
