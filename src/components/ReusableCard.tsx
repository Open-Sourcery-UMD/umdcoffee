import type { ReactNode } from 'react';
import Button from './Button';
import './ReusableCard.css';

interface ReusableCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  buttonLabel: string;
  href: string;
}

export default function ReusableCard({
  icon,
  title,
  description,
  buttonLabel,
  href,
}: ReusableCardProps) {
  return (
    <div className="reusable-card">
      <div className="reusable-card-icon" aria-hidden="true">
        {icon}
      </div>
      <div className="reusable-card-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <Button href={href}>{buttonLabel}</Button>
      </div>
    </div>
  );
}
