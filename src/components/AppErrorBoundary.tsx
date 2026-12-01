import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface AppErrorBoundaryProps {
  children: React.ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
}

export class AppErrorBoundary extends React.Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          id="main-content"
          className="min-h-screen bg-[#F4F3EE] text-[#0E1015] px-4 flex items-center justify-center"
        >
          <div className="w-full max-w-md rounded-3xl border border-[#0E1015]/12 bg-white p-6 sm:p-8 text-center shadow-[0_24px_60px_rgba(14,16,21,0.10)]">
            <AlertTriangle className="w-8 h-8 mx-auto mb-4 text-[#E11D48]" aria-hidden="true" />
            <h1 className="font-display text-2xl font-bold mb-2">GitFrame hit an unexpected problem</h1>
            <p className="text-sm leading-relaxed text-[#474C59] mb-6">
              Your configuration has not been sent anywhere. Reload the page and try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[#0044FF] text-white font-bold text-sm hover:bg-[#0036CC] transition-colors focus-ring cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Reload GitFrame
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
