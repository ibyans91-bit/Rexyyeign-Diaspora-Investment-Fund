"use client"

import React from 'react'
import { Loader2 } from 'lucide-react'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8'
  }

  return (
    <Loader2 
      className={`animate-spin ${sizeClasses[size]} ${className}`}
    />
  )
}

interface LoadingStateProps {
  isLoading: boolean
  children: React.ReactNode
  fallback?: React.ReactNode
  className?: string
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  isLoading,
  children,
  fallback,
  className = ''
}) => {
  if (isLoading) {
    return (
      <div className={`flex items-center justify-center p-8 ${className}`}>
        {fallback || <LoadingSpinner />}
      </div>
    )
  }

  return <>{children}</>
}

interface LoadingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean
  loadingText?: string
  children: React.ReactNode
}

export const LoadingButton: React.FC<LoadingButtonProps> = ({
  isLoading = false,
  loadingText = 'Loading...',
  children,
  disabled,
  className = '',
  ...props
}) => {
  return (
    <button
      {...props}
      disabled={disabled || isLoading}
      className={`relative inline-flex items-center justify-center ${className}`}
    >
      {isLoading && (
        <LoadingSpinner size="sm" className="mr-2" />
      )}
      <span className={isLoading ? 'opacity-70' : ''}>
        {isLoading ? loadingText : children}
      </span>
    </button>
  )
}

interface LoadingCardProps {
  isLoading: boolean
  children: React.ReactNode
  title?: string
  className?: string
}

export const LoadingCard: React.FC<LoadingCardProps> = ({
  isLoading,
  children,
  title,
  className = ''
}) => {
  if (isLoading) {
    return (
      <div className={`border rounded-lg p-6 ${className}`}>
        <div className="animate-pulse">
          <div className="h-4 bg-muted rounded w-3/4 mb-4"></div>
          <div className="space-y-2">
            <div className="h-3 bg-muted rounded"></div>
            <div className="h-3 bg-muted rounded w-5/6"></div>
            <div className="h-3 bg-muted rounded w-4/6"></div>
          </div>
        </div>
      </div>
    )
  }

  return <>{children}</>
}

interface LoadingTableProps {
  isLoading: boolean
  children: React.ReactNode
  columns?: number
  rows?: number
  className?: string
}

export const LoadingTable: React.FC<LoadingTableProps> = ({
  isLoading,
  children,
  columns = 4,
  rows = 5,
  className = ''
}) => {
  if (isLoading) {
    return (
      <div className={`border rounded-lg overflow-hidden ${className}`}>
        <div className="animate-pulse">
          {/* Header */}
          <div className="border-b bg-muted p-4">
            <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
              {Array.from({ length: columns }).map((_, i) => (
                <div key={i} className="h-4 bg-muted rounded"></div>
              ))}
            </div>
          </div>
          
          {/* Rows */}
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <div key={rowIndex} className="border-b p-4">
              <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
                {Array.from({ length: columns }).map((_, colIndex) => (
                  <div key={colIndex} className="h-3 bg-muted rounded"></div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return <>{children}</>
}

// Hook for managing loading states
export const useLoadingState = (initialState = false) => {
  const [isLoading, setIsLoading] = React.useState(initialState)

  const startLoading = React.useCallback(() => {
    setIsLoading(true)
  }, [])

  const stopLoading = React.useCallback(() => {
    setIsLoading(false)
  }, [])

  const toggleLoading = React.useCallback(() => {
    setIsLoading(prev => !prev)
  }, [])

  return {
    isLoading,
    setIsLoading,
    startLoading,
    stopLoading,
    toggleLoading
  }
}

// Higher-order component for loading states
export const withLoadingState = <P extends object>(
  Component: React.ComponentType<P>
) => {
  const WithLoadingComponent = (props: P & { isLoading?: boolean }) => {
    const { isLoading, ...restProps } = props

    if (isLoading) {
      return <LoadingSpinner />
    }

    return <Component {...(restProps as P)} />
  }

  WithLoadingComponent.displayName = `withLoadingState(${Component.displayName || Component.name})`
  
  return WithLoadingComponent
}