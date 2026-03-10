import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    const { hasError } = this.state;
    const { children } = this.props;

    if (hasError) {
      return (
        <div className="min-h-screen bg-warm-white flex flex-col items-center justify-center p-6 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-red-50 flex items-center justify-center">
            <AlertCircle className="w-10 h-10 text-red-400" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-serif italic text-soul-ink">Something went wrong</h2>
            <p className="text-sm text-soul-ink/60 max-w-xs mx-auto">
              I apologize, my dear brother/sister. A small error occurred. Alhamdulillah for every situation.
            </p>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="flex items-center gap-2 px-6 py-3 bg-soul-ink text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-soul-ink/80 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh App</span>
          </button>
        </div>
      );
    }

    return children;
  }
}
