import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || '예기치 않은 화면 오류가 발생했습니다.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[var(--bg-primary)] px-6 py-12 text-[var(--text-primary)]">
          <div className="w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 text-center shadow-sm">
            <h1 className="text-lg font-bold">화면을 불러오는 중 문제가 발생했습니다</h1>
            <p className="mt-2 text-xs text-[var(--text-secondary)]">
              일시적인 상태 오류일 수 있습니다. 새로고침해 주세요.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              data-surface="accent"
              className="btn-accent mt-6 inline-flex items-center justify-center rounded-xl px-4 py-2 text-xs font-semibold"
            >
              페이지 새로고침
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
