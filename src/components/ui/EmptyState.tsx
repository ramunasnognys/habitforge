import Link from 'next/link';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  icon?: string;
}

export default function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  icon = '📭',
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-neutral-100 mb-2">{title}</h3>
      <p className="text-neutral-400 mb-6 max-w-sm">{description}</p>
      {actionLabel && actionHref && (
        <Link href={actionHref} className="neo-btn-primary">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
