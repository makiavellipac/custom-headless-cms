import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'

interface BlockErrorBoundaryProps {
  blockType: string
  children: ReactNode
}

interface BlockErrorBoundaryState {
  hasError: boolean
}

export default class BlockErrorBoundary extends Component<
  BlockErrorBoundaryProps,
  BlockErrorBoundaryState
> {
  state: BlockErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): BlockErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`Block "${this.props.blockType}" failed to render`, error, info.componentStack)
  }

  render() {
    if (!this.state.hasError) return this.props.children
    if (!import.meta.env.DEV) return null

    return (
      <div role="alert" className="mx-auto my-2 max-w-6xl rounded-md bg-red-50 px-4 py-2 text-sm text-red-700">
        Block "{this.props.blockType}" failed to render. Check its properties.
      </div>
    )
  }
}
