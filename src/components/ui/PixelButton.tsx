import type { AnchorHTMLAttributes, PropsWithChildren } from 'react';

interface PixelButtonProps extends PropsWithChildren, AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: 'primary' | 'ghost';
}

export function PixelButton({ children, variant = 'primary', className = '', ...props }: PixelButtonProps) {
  return (
    <a className={`pixel-button pixel-button--${variant} ${className}`} {...props}>
      <span>{children}</span>
      <span aria-hidden="true">→</span>
    </a>
  );
}
