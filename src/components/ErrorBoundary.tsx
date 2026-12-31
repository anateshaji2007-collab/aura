import {Component, type ErrorInfo, type ReactNode} from 'react';
import {STORAGE_KEY} from '../utils/catalog';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {hasError: false};

  static getDerivedStateFromError(): ErrorBoundaryState {
    return {hasError: true};
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error UI is displayed below to prevent a silent blank screen.
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetAndReload = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
    window.location.hash = '';
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen bg-[#FAF7F2] text-[#1F1E1C] flex items-center justify-center px-6 py-16">
          <div className="max-w-md w-full rounded-[20px] border border-[#E3DCD0] bg-[#FFFFFF] p-8 text-center">
            <p className="text-xs font-medium text-[#7B602B]">Aura</p>
            <h1 className="mt-2 font-display text-2xl font-normal text-[#1F1E1C]">
              Something interrupted this page
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#544F47]">
              Please reload the storefront. If the issue keeps happening, resetting your saved
              browser filters and bag usually restores a clean view.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex h-10 items-center justify-center rounded-full bg-[#1F1E1C] px-5 text-sm font-medium text-[#FAF7F2] hover:bg-[#9B472B] transition-colors"
              >
                Reload page
              </button>
              <button
                type="button"
                onClick={this.handleResetAndReload}
                className="inline-flex h-10 items-center justify-center rounded-full border border-[#D7CFC0] bg-[#FFFFFF] px-5 text-sm font-medium text-[#1F1E1C] hover:border-[#1F1E1C] transition-colors"
              >
                Reset saved data
              </button>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
