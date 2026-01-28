import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-8xl mb-6">😞</div>
        <h1 className="text-3xl font-bold text-neutral-100 mb-3">Page not found</h1>
        <p className="text-neutral-400 mb-8 max-w-md">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link href="/dashboard" className="neo-btn-primary">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
