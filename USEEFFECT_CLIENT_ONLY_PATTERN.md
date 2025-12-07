# useEffect Pattern for Client-Only Rendering

## 📚 Complete Guide to Preventing Hydration Mismatches

This guide explains how to use `useEffect` to ensure components render the same content server-side as they do during the initial client-side render, preventing hydration mismatches.

---

## 🎯 The Problem

### Hydration Mismatch Occurs When:

```tsx
// ❌ BAD: Different content on server vs client
function BadComponent() {
  const user = getCurrentUser() // Only available on client
  return <div>Welcome {user.name}</div>
}
```

**What happens:**
1. **Server**: Renders `<div>Welcome </div>` (no user)
2. **Client**: Renders `<div>Welcome John</div>` (has user)
3. **React**: 🚨 HYDRATION MISMATCH ERROR!

---

## ✅ The Solution: useEffect Pattern

### Pattern 1: Basic Mounted Check

```tsx
// ✅ GOOD: Same content initially, different after mount
function GoodComponent() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div>Loading...</div> // Server renders this
  }

  const user = getCurrentUser() // Only runs on client
  return <div>Welcome {user.name}</div>
}
```

**What happens:**
1. **Server**: Renders `<div>Loading...</div>`
2. **Client (initial)**: Renders `<div>Loading...</div>` ✅ MATCH!
3. **Client (after mount)**: Renders `<div>Welcome John</div>`
4. **React**: ✅ No hydration error!

---

## 🔧 Common Patterns

### Pattern 2: Using Custom Hook

```tsx
import { useIsMounted } from '@/hooks/use-client-only'

function MyComponent() {
  const isMounted = useIsMounted()

  if (!isMounted) {
    return <Skeleton /> // Placeholder
  }

  return <ClientOnlyContent />
}
```

### Pattern 3: Conditional Rendering

```tsx
function MyComponent() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div>
      <h1>Always Visible</h1>
      {mounted && <ClientOnlyFeature />}
    </div>
  )
}
```

### Pattern 4: State Initialization

```tsx
function MyComponent() {
  const [data, setData] = useState(null) // Server-safe default

  useEffect(() => {
    // Only runs on client
    const clientData = localStorage.getItem('key')
    setData(clientData)
  }, [])

  return <div>{data || 'Loading...'}</div>
}
```

### Pattern 5: Hydration-Safe State

```tsx
import { useHydrationSafeState } from '@/hooks/use-client-only'

function MyComponent() {
  const user = useHydrationSafeState(
    null,                    // Server value
    getCurrentUser()         // Client value
  )

  return <div>Welcome {user?.name || 'Guest'}</div>
}
```

---

## 🎨 Real-World Examples

### Example 1: Wallet Connection

```tsx
function WalletButton() {
  const [mounted, setMounted] = useState(false)
  const { connected, address } = useWallet()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <Button disabled>
        Connect Wallet
      </Button>
    )
  }

  if (connected) {
    return (
      <Button>
        {address.slice(0, 6)}...{address.slice(-4)}
      </Button>
    )
  }

  return <Button onClick={connect}>Connect Wallet</Button>
}
```

### Example 2: User Profile

```tsx
function UserProfile() {
  const [mounted, setMounted] = useState(false)
  const { user } = useAuth()

  useEffect(() => {
    setMounted(true)
  }, [])

  // Server and initial client render
  if (!mounted || !user) {
    return (
      <div className="flex items-center gap-2">
        <Skeleton className="h-8 w-8 rounded-full" />
        <Skeleton className="h-4 w-24" />
      </div>
    )
  }

  // After mount with user data
  return (
    <div className="flex items-center gap-2">
      <Avatar src={user.avatar} />
      <span>{user.name}</span>
    </div>
  )
}
```

### Example 3: Theme Toggle

```tsx
function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" disabled>
        <Sun className="h-5 w-5" />
      </Button>
    )
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
    >
      {theme === 'dark' ? (
        <Moon className="h-5 w-5" />
      ) : (
        <Sun className="h-5 w-5" />
      )}
    </Button>
  )
}
```

### Example 4: Browser API Access

```tsx
function GeolocationComponent() {
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        })
      })
    }
  }, [mounted])

  if (!mounted || !location) {
    return <div>Detecting location...</div>
  }

  return <div>Lat: {location.lat}, Lng: {location.lng}</div>
}
```

---

## 🚀 Custom Hooks

### useIsMounted

```tsx
import { useIsMounted } from '@/hooks/use-client-only'

function MyComponent() {
  const isMounted = useIsMounted()

  return (
    <div>
      {isMounted ? (
        <ClientOnlyContent />
      ) : (
        <ServerSafeContent />
      )}
    </div>
  )
}
```

### useClientOnly

```tsx
import { useClientOnly } from '@/hooks/use-client-only'

function MyComponent() {
  const [data, setData] = useState(null)

  useClientOnly(() => {
    // Runs only on client after mount
    const stored = localStorage.getItem('data')
    setData(stored)
  }, [])

  return <div>{data || 'Loading...'}</div>
}
```

### withClientOnly HOC

```tsx
import { withClientOnly } from '@/hooks/use-client-only'

const ClientOnlyMap = withClientOnly(
  MapComponent,
  () => <div>Loading map...</div>
)

function App() {
  return <ClientOnlyMap />
}
```

---

## 📋 Best Practices

### ✅ DO

1. **Use mounted state for client-only features**
   ```tsx
   const [mounted, setMounted] = useState(false)
   useEffect(() => setMounted(true), [])
   ```

2. **Return same content initially**
   ```tsx
   if (!mounted) return <Placeholder />
   ```

3. **Initialize with server-safe defaults**
   ```tsx
   const [data, setData] = useState(null) // ✅ Safe
   ```

4. **Use useEffect for client-only code**
   ```tsx
   useEffect(() => {
     // Client-only code here
   }, [])
   ```

### ❌ DON'T

1. **Don't access browser APIs directly**
   ```tsx
   const data = localStorage.getItem('key') // ❌ Crashes on server
   ```

2. **Don't use different initial content**
   ```tsx
   return mounted ? <A /> : <B /> // ❌ Hydration mismatch
   ```

3. **Don't initialize with client-only values**
   ```tsx
   const [data, setData] = useState(window.innerWidth) // ❌ Crashes
   ```

4. **Don't skip the mounted check**
   ```tsx
   const user = useAuth() // ❌ May cause hydration issues
   return <div>{user.name}</div>
   ```

---

## 🔍 Debugging Hydration Issues

### Check 1: Console Warnings

Look for:
- "Text content does not match"
- "Hydration failed"
- "Did not expect server HTML to contain"

### Check 2: Component State

```tsx
function DebugComponent() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    console.log('Component mounted on client')
    setMounted(true)
  }, [])

  console.log('Rendering:', { mounted })

  return <div>Mounted: {String(mounted)}</div>
}
```

### Check 3: Server vs Client

```tsx
function DebugRender() {
  const isServer = typeof window === 'undefined'
  console.log('Rendering on:', isServer ? 'server' : 'client')

  return <div>Environment: {isServer ? 'Server' : 'Client'}</div>
}
```

---

## 📊 Performance Considerations

### Good: Minimal Re-renders

```tsx
function Optimized() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, []) // ✅ Runs once

  if (!mounted) return <Skeleton />
  return <Content />
}
```

### Bad: Unnecessary Re-renders

```tsx
function NotOptimized() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }) // ❌ No deps array - runs every render!

  if (!mounted) return <Skeleton />
  return <Content />
}
```

---

## 🎯 Summary

### The Golden Rule

**Server and initial client render must produce identical HTML**

### The Pattern

```tsx
function Component() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <ServerSafeContent />
  }

  return <ClientOnlyContent />
}
```

### Why It Works

1. **Server**: Renders `<ServerSafeContent />`
2. **Client (initial)**: Renders `<ServerSafeContent />` ✅
3. **Client (after useEffect)**: `mounted` becomes `true`
4. **Client (re-render)**: Renders `<ClientOnlyContent />`
5. **Result**: No hydration mismatch!

---

## 📚 Additional Resources

- [React Hydration Docs](https://react.dev/reference/react-dom/client/hydrateRoot)
- [Next.js SSR Guide](https://nextjs.org/docs/basic-features/data-fetching/get-server-side-props)
- [Custom Hooks](./use-client-only.ts)

---

**Your app now follows React best practices for hydration-safe rendering!** ✅

*Last updated: 2025-12-06*
