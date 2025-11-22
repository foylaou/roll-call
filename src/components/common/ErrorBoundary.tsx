// src/components/common/ErrorBoundary.tsx
import { Component, type ReactNode } from 'react'
import * as React from "react";

interface Props {
    children: ReactNode
    fallback?: ReactNode
}

interface State {
    hasError: boolean
    error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props)
        this.state = {
            hasError: false,
            error: null,
        }
    }

    static getDerivedStateFromError(error: Error): State {
        return {
            hasError: true,
            error,
        }
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        console.error('ErrorBoundary caught an error:', error, errorInfo)
    }

    handleReset = () => {
        this.setState({
            hasError: false,
            error: null,
        })
    }

    render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback
            }

            return (
                <div className="min-h-screen flex items-center justify-center bg-base-200">
                    <div className="card w-96 bg-base-100 shadow-xl">
                        <div className="card-body text-center">
                            <h2 className="card-title justify-center text-error">
                                發生錯誤
                            </h2>
                            <p className="text-sm text-base-content/60">
                                {this.state.error?.message || '應用程式發生未預期的錯誤'}
                            </p>
                            <div className="card-actions justify-center mt-4">
                                <button
                                    className="btn btn-primary"
                                    onClick={() => window.location.reload()}
                                >
                                    重新載入頁面
                                </button>
                                <button className="btn btn-ghost" onClick={this.handleReset}>
                                    返回
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )
        }

        return this.props.children
    }
}
