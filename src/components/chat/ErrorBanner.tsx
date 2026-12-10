import type { FC } from "react";

type ErrorBannerProps = { onRetry: () => void };

const ErrorBanner: FC<ErrorBannerProps> = ({ onRetry }) => {
  return (
    <div className="rounded border border-red-200 bg-red-50 p-4">
      <p className="text-red-800">Something went wrong</p>
      <button onClick={onRetry} className="mt-2 rounded bg-red-600 px-4 py-2 text-white">
        Retry
      </button>
    </div>
  );
};

export default ErrorBanner;
