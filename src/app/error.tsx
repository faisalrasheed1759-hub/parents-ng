"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex items-center justify-center min-h-[60vh] px-4">
      <div className="text-center max-w-md">
        <span className="text-6xl">😓</span>
        <h1 className="text-3xl font-bold text-text-primary mt-6 mb-3">Something Went Wrong</h1>
        <p className="text-text-secondary mb-8">
          We encountered an error. Please try again or contact support.
        </p>
        <button
          onClick={reset}
          className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-dark transition-colors"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
