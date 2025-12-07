import { useEffect, useState } from 'react'

/**
 * Custom hook to detect if component has mounted on the client
 * 
 * This prevents hydration mismatches by ensuring server and initial client render
 * produce the same output. Only after mounting does the component show client-specific content.
 * 
 * @returns boolean - true if component is mounted on client, false during SSR or initial render
 * 
 * @example
 * ```tsx
 * function MyComponent() {
 *   const isMounted = useIsMounted()
 * 
 *   if (!isMounted) {
 *     return <div>Loading...</div> // Same as server render
 *   }
 * 
 *   return <div>{clientOnlyData}</div> // Only shows after mount
 * }
 * ```
 */
export function useIsMounted(): boolean {
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        setIsMounted(true)
    }, [])

    return isMounted
}

/**
 * Custom hook for client-only rendering with a callback
 * 
 * Runs the callback only on the client side after component mounts.
 * Useful for accessing browser APIs or client-only libraries.
 * 
 * @param callback - Function to run on client mount
 * @param deps - Dependency array (same as useEffect)
 * 
 * @example
 * ```tsx
 * function MyComponent() {
 *   const [data, setData] = useState(null)
 * 
 *   useClientOnly(() => {
 *     // This only runs on client
 *     const localData = localStorage.getItem('key')
 *     setData(localData)
 *   }, [])
 * 
 *   return <div>{data || 'Loading...'}</div>
 * }
 * ```
 */
export function useClientOnly(callback: () => void | (() => void), deps: React.DependencyList = []) {
    const isMounted = useIsMounted()

    useEffect(() => {
        if (isMounted) {
            return callback()
        }
    }, [isMounted, ...deps])
}

/**
 * Custom hook for hydration-safe state
 * 
 * Returns a state value that starts as the server value and updates to client value after mount.
 * Prevents hydration mismatches by ensuring server and initial client render match.
 * 
 * @param serverValue - Value to use during SSR and initial render
 * @param clientValue - Value to use after component mounts
 * @returns Current value (serverValue initially, then clientValue after mount)
 * 
 * @example
 * ```tsx
 * function MyComponent() {
 *   const user = useHydrationSafeState(null, getCurrentUser())
 * 
 *   return <div>Welcome {user?.name || 'Guest'}</div>
 * }
 * ```
 */
export function useHydrationSafeState<T>(serverValue: T, clientValue: T): T {
    const [value, setValue] = useState<T>(serverValue)

    useEffect(() => {
        setValue(clientValue)
    }, [clientValue])

    return value
}

/**
 * Custom hook for lazy client-side initialization
 * 
 * Delays initialization of expensive operations until after component mounts.
 * Prevents SSR issues and improves initial render performance.
 * 
 * @param initializer - Function that returns the initial value (runs only on client)
 * @param defaultValue - Value to use during SSR and before initialization
 * @returns Current value
 * 
 * @example
 * ```tsx
 * function MyComponent() {
 *   const wallet = useLazyClientInit(
 *     () => new WalletSDK(),
 *     null
 *   )
 * 
 *   return <div>{wallet ? 'Connected' : 'Connecting...'}</div>
 * }
 * ```
 */
export function useLazyClientInit<T>(initializer: () => T, defaultValue: T): T {
    const [value, setValue] = useState<T>(defaultValue)
    const [initialized, setInitialized] = useState(false)

    useEffect(() => {
        if (!initialized) {
            setValue(initializer())
            setInitialized(true)
        }
    }, [initialized, initializer])

    return value
}

/**
 * HOC to wrap a component for client-only rendering
 * 
 * Prevents the component from rendering on the server.
 * Shows a loading fallback during SSR and initial render.
 * 
 * @param Component - Component to render only on client
 * @param LoadingFallback - Component to show during SSR (optional)
 * @returns Wrapped component
 * 
 * @example
 * ```tsx
 * const ClientOnlyWallet = withClientOnly(
 *   WalletComponent,
 *   () => <div>Loading wallet...</div>
 * )
 * 
 * function App() {
 *   return <ClientOnlyWallet />
 * }
 * ```
 */
export function withClientOnly<P extends object>(
    Component: React.ComponentType<P>,
    LoadingFallback?: React.ComponentType
) {
    return function ClientOnlyWrapper(props: P) {
        const isMounted = useIsMounted()

        if (!isMounted) {
            return LoadingFallback ? <LoadingFallback /> : null
    }

        return <Component { ...props } />
  }
}
