import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatTime(date: string): string {
  return new Date(date).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getSLATimeRemaining(deadline: string): {
  text: string;
  urgency: 'safe' | 'warning' | 'critical' | 'expired';
} {
  const now = new Date();
  const dl = new Date(deadline);
  const diff = dl.getTime() - now.getTime();

  if (diff <= 0) return { text: 'EXPIRED', urgency: 'expired' };

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  let urgency: 'safe' | 'warning' | 'critical' = 'safe';
  if (hours < 2) urgency = 'critical';
  else if (hours < 6) urgency = 'warning';

  return { text: `${hours}h ${minutes}m`, urgency };
}

export function formatPercentage(value: number): string {
  return `${value.toFixed(1)}%`;
}
