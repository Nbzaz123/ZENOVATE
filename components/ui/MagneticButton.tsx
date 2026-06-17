'use client';

import { useRef, type ReactNode, type MouseEvent } from 'react';
import { gsap } from 'gsap';

interface MagneticButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  href?: string;
  onClick?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function MagneticButton({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
  size = 'md',
}: MagneticButtonProps) {
  const btnRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btnRef.current, {
      x: x * 0.15,
      y: y * 0.15,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    if (!btnRef.current) return;
    gsap.to(btnRef.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.4)',
    });
  };

  const sizeClasses =
    size === 'lg'
      ? 'text-lg px-10 py-5'
      : size === 'sm'
      ? 'text-xs px-4 py-2'
      : 'px-7 py-3.5';
  const variantClass =
    variant === 'primary' ? 'btn-magnetic-primary' : 'btn-magnetic-secondary';

  const Tag = href ? 'a' : 'button';

  return (
    <div
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-block ${className.includes('w-full') ? 'w-full' : ''}`}
    >
      <Tag
        href={href || undefined}
        onClick={onClick}
        className={`btn-magnetic ${variantClass} ${sizeClasses} ${className}`}
      >
        {children}
      </Tag>
    </div>
  );
}
