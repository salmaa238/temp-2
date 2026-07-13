import { Icon, Icons } from './Icons.jsx';

export function LoadingBlock({ label = 'Loading…', className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center py-16 text-center ${className}`}>
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-coal-700 border-t-gold-400" />
      <p className="mt-4 text-sm text-cream-500">{label}</p>
    </div>
  );
}

export function ErrorBlock({ error, onRetry, className = '' }) {
  const message = error?.message || (typeof error === 'string' ? error : 'Something went wrong');
  return (
    <div className={`border border-red-500/30 bg-red-950/20 p-8 text-center ${className}`}>
      <Icon d={Icons.close} className="mx-auto h-6 w-6 text-red-300" />
      <p className="mt-3 text-sm text-cream-100">{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn-outline-gold mt-4">
          Try again
        </button>
      )}
    </div>
  );
}
