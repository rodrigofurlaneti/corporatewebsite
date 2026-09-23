import { forwardRef } from 'react';
import type { ButtonHTMLAttributes } from 'react';

// CSS-only primitive: shares the interaction contract without requiring Motion.
export const Button = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(
  function Button({ className = '', type = 'button', ...props }, ref) {
    return <button ref={ref} type={type} className={`button ${className}`} {...props} />;
  },
);
