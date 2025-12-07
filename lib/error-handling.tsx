// Error handling utilities for Rexyyeign platform
import React from 'react'
import type { AppError as IAppError } from '@/types'

// Custom error classes
export class AppError extends Error {
  public readonly code: string
  public readonly details?: any

  constructor(message: string, code: string = 'UNKNOWN_ERROR', details?: any) {
    super(message)
    this.name = 'AppError'
    this.code = code
    this.details = details
  }
}

export class ValidationError extends AppError {
  constructor(message: string, field?: string) {
    super(message, field ? `VALIDATION_${field.toUpperCase()}` : 'VALIDATION_ERROR')
    this.name = 'ValidationError'
  }
}

export class AuthenticationError extends AppError {
  constructor(message: string, code: string = 'AUTH_ERROR') {
    super(message, code)
    this.name = 'AuthenticationError'
  }
}

export class NetworkError extends AppError {
  constructor(message: string, status?: number) {
    super(message, status ? `NETWORK_${status}` : 'NETWORK_ERROR')
    this.name = 'NetworkError'
  }
}

export class DatabaseError extends AppError {
  constructor(message: string, operation?: string) {
    super(message, operation ? `DB_${operation.toUpperCase()}` : 'DB_ERROR')
    this.name = 'DatabaseError'
  }
}

// Error handling utilities
export const handleError = (error: unknown): AppError => {
  if (error instanceof AppError) {
    return error
  }

  if (error instanceof Error) {
    return new AppError(error.message, 'UNKNOWN_ERROR')
  }

  if (typeof error === 'string') {
    return new AppError(error)
  }

  return new AppError('An unexpected error occurred', 'UNKNOWN_ERROR')
}

export const isNetworkError = (error: unknown): boolean => {
  return error instanceof NetworkError ||
    (error instanceof Error && error.message.includes('fetch')) ||
    (error instanceof Error && error.message.includes('network'))
}

export const isValidationError = (error: unknown): boolean => {
  return error instanceof ValidationError
}

export const isAuthError = (error: unknown): boolean => {
  return error instanceof AuthenticationError ||
    (error instanceof Error && (
      error.message.includes('Invalid login credentials') ||
      error.message.includes('Unauthorized') ||
      error.message.includes('Session expired')
    ))
}

export const isDatabaseError = (error: unknown): boolean => {
  return error instanceof DatabaseError ||
    (error instanceof Error && error.message.includes('database'))
}

// Error logging utility
export const logError = (error: unknown, context?: string) => {
  const appError = handleError(error)

  const errorData = {
    message: appError.message,
    code: appError.code,
    stack: appError.stack,
    context,
    timestamp: new Date().toISOString(),
    userAgent: typeof window !== 'undefined' ? window.navigator.userAgent : 'server',
    url: typeof window !== 'undefined' ? window.location.href : 'server'
  }

  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.error('Error:', errorData)
  }

  // In production, send to error tracking service
  if (process.env.NODE_ENV === 'production') {
    // Example: Send to Sentry, LogRocket, etc.
    // window.Sentry?.captureException(appError)
    console.error('Production Error:', errorData)
  }
}

// User-friendly error messages
export const getUserFriendlyMessage = (error: unknown): string => {
  const appError = handleError(error)

  const errorMessages: Record<string, string> = {
    'VALIDATION_ERROR': 'Please check your input and try again.',
    'VALIDATION_EMAIL': 'Please enter a valid email address.',
    'VALIDATION_PASSWORD': 'Password must be at least 8 characters long.',
    'VALIDATION_REQUIRED': 'This field is required.',
    'AUTH_ERROR': 'Authentication failed. Please check your credentials.',
    'AUTH_INVALID_CREDENTIALS': 'Invalid email or password.',
    'AUTH_SESSION_EXPIRED': 'Your session has expired. Please log in again.',
    'NETWORK_ERROR': 'Connection error. Please check your internet connection.',
    'NETWORK_401': 'You are not authorized to access this resource.',
    'NETWORK_403': 'Access forbidden. You do not have permission.',
    'NETWORK_404': 'The requested resource was not found.',
    'NETWORK_500': 'Server error. Please try again later.',
    'DB_ERROR': 'Database error. Please try again later.',
    'DB_CONNECTION': 'Unable to connect to database. Please try again later.',
    'UNKNOWN_ERROR': 'An unexpected error occurred. Please try again.',
  }

  return (appError.code && errorMessages[appError.code]) || appError.message
}

// Error boundary fallback component
export const ErrorFallback = ({ error, reset }: { error: AppError; reset: () => void }) => {
  const userMessage = getUserFriendlyMessage(error)

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-4">
          <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto">
            <span className="text-2xl">⚠️</span>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-foreground mb-2">
          Oops! Something went wrong
        </h1>

        <p className="text-muted-foreground mb-6">
          {userMessage}
        </p>

        {process.env.NODE_ENV === 'development' && (
          <details className="text-left bg-muted p-4 rounded-lg mb-6">
            <summary className="cursor-pointer text-sm font-medium mb-2">
              Error Details (Development Only)
            </summary>
            <div className="text-xs space-y-1">
              <p><strong>Error:</strong> {error.message}</p>
              <p><strong>Code:</strong> {error.code}</p>
              <p><strong>Type:</strong> {error.name}</p>
              {error.details && (
                <p><strong>Details:</strong> {JSON.stringify(error.details, null, 2)}</p>
              )}
            </div>
          </details>
        )}

        <div className="flex gap-3">
          <button
            onClick={reset}
            className="flex-1 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
          >
            Try Again
          </button>

          <button
            onClick={() => window.location.href = '/'}
            className="flex-1 bg-secondary text-secondary-foreground px-4 py-2 rounded-lg hover:bg-secondary/90 transition-colors"
          >
            Go Home
          </button>
        </div>

        <p className="text-xs text-muted-foreground mt-6">
          If this problem persists, please contact support at support@rexyyeign.sl
        </p>
      </div>
    </div>
  )
}

// React hook for error handling
export const useErrorHandler = () => {
  const [error, setError] = React.useState<AppError | null>(null)

  const captureError = React.useCallback((error: unknown) => {
    const appError = handleError(error)
    logError(appError)
    setError(appError)
  }, [])

  const clearError = React.useCallback(() => {
    setError(null)
  }, [])

  React.useEffect(() => {
    if (error) {
      throw error
    }
  }, [error])

  return { captureError, clearError, error }
}

// Higher-order component for error handling
export const withErrorHandling = <P extends object>(
  Component: React.ComponentType<P>
) => {
  const WithErrorComponent = (props: P) => {
    const { captureError } = useErrorHandler()

    React.useEffect(() => {
      const handleError = (event: ErrorEvent) => {
        captureError(event.error)
        event.preventDefault()
      }

      const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
        captureError(event.reason)
        event.preventDefault()
      }

      window.addEventListener('error', handleError)
      window.addEventListener('unhandledrejection', handleUnhandledRejection)

      return () => {
        window.removeEventListener('error', handleError)
        window.removeEventListener('unhandledrejection', handleUnhandledRejection)
      }
    }, [captureError])

    return <Component {...props} />
  }

  WithErrorComponent.displayName = `withErrorHandling(${Component.displayName || Component.name})`

  return WithErrorComponent
}