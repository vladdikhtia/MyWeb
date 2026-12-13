import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary';
type Size = 'sm' | 'md' | 'lg';

const sizeClass: Record<Size, string> = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

type LinkButtonProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { as?: 'a' };
type NativeButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { as: 'button' };

type ButtonProps = LinkButtonProps | NativeButtonProps;

export function Button({ variant = 'primary', size = 'md', children, ...rest }: ButtonProps) {
  const className = `${styles.base} ${variant === 'primary' ? styles.primary : styles.secondary} ${sizeClass[size]}`;

  if (rest.as === 'button') {
    const { as: _as, ...buttonProps } = rest;
    return (
      <button className={className} {...buttonProps}>
        {children}
      </button>
    );
  }

  const { as: _as, ...anchorProps } = rest as LinkButtonProps;
  return (
    <a className={className} {...anchorProps}>
      {children}
    </a>
  );
}
