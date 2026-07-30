import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // In a production build this would report to a monitoring service.
    console.error("PathPilot rendering error:", error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false });
    window.location.assign("/");
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[rgb(var(--bg-canvas))] px-6">
          <div className="surface-card max-w-md p-8 text-center shadow-card">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-300">
              <AlertTriangle size={22} aria-hidden="true" />
            </div>
            <h1 className="font-display text-xl font-semibold text-[rgb(var(--text-primary))]">
              Something went off course
            </h1>
            <p className="mt-2 text-sm text-[rgb(var(--text-secondary))]">
              PathPilot hit an unexpected error rendering this page. Your
              saved assessments and bookmarks are safe in this browser.
            </p>
            <button
              onClick={this.handleReset}
              className="mt-6 inline-flex items-center gap-2 rounded-pill bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              <RotateCcw size={16} aria-hidden="true" />
              Return to homepage
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
