import React from 'react';
import {Link} from '../../lib/router.tsx';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'white' | 'outline-white';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  nowrap?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
    href: string;
    onNavigate?: () => void;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#FF6A1F] text-[#013230] font-bold border border-[#FF6A1F] hover:bg-[#E8590C] hover:border-[#E8590C] hover:text-[#FFFFFF] shadow-[0_8px_24px_-8px_rgba(255,106,31,0.48)]',
  secondary:
    'bg-[#013230] text-[#FFFFFF] border border-[#013230] hover:bg-[#FF6A1F] hover:border-[#FF6A1F] hover:text-[#013230]',
  outline:
    'bg-transparent text-[#013230] border border-[#013230]/35 hover:border-[#FF6A1F] hover:text-[#013230] hover:bg-[#FF6A1F]/12',
  white:
    'bg-[#FFFFFF] text-[#013230] border border-[#FFFFFF] hover:bg-[#FF6A1F] hover:border-[#FF6A1F] hover:text-[#013230] shadow-sm',
  'outline-white':
    'bg-transparent text-[#FFFFFF] border border-[#FFFFFF]/45 hover:border-[#FF6A1F] hover:text-[#FFFFFF] hover:bg-[#FF6A1F]/18',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-4 py-2 text-xs',
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[48px] px-7 py-3.5 text-[15px]',
};

export function Button(props: ButtonProps) {
  const {variant = 'primary', size = 'md', nowrap = false, className = '', children, ...rest} = props;
  const classes = [
    'inline-flex max-w-full items-center justify-center gap-2 rounded-lg font-semibold leading-[1.35] text-center',
    nowrap ? 'whitespace-nowrap' : 'whitespace-normal',
    '[&_svg]:shrink-0 transition-all duration-150 ease-out cursor-pointer',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6A1F]',
    'disabled:opacity-60 disabled:cursor-not-allowed',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(' ');

  if ('href' in props && typeof props.href === 'string') {
    const {href, onNavigate, ...linkRest} = rest as Omit<ButtonAsLink, keyof BaseProps>;
    return (
      <Link href={href} onNavigate={onNavigate} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  const buttonRest = rest as Omit<ButtonAsButton, keyof BaseProps>;
  return (
    <button type={buttonRest.type ?? 'button'} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
