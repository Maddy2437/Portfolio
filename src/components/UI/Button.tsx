import type { MouseEventHandler, ReactNode } from 'react';
import './Button.css';

interface ButtonProps {
  variant: 'primary' | 'secondary';
  opensDialog?: boolean;
  children: ReactNode;
  onClick: MouseEventHandler<HTMLButtonElement>;
}

export function Button({ variant, opensDialog = true, children, onClick }: ButtonProps) {
  return (
    <button type="button" className={'button button--' + variant} aria-haspopup={opensDialog ? 'dialog' : undefined} onClick={onClick}>
      {children}
    </button>
  );
}
