import type { MouseEventHandler, ReactNode } from 'react';
import './Button.css';

interface ButtonProps {
  variant: 'primary' | 'secondary';
  children: ReactNode;
  onClick: MouseEventHandler<HTMLButtonElement>;
}

export function Button({ variant, children, onClick }: ButtonProps) {
  return (
    <button type="button" className={'button button--' + variant} aria-haspopup="dialog" onClick={onClick}>
      {children}
    </button>
  );
}
