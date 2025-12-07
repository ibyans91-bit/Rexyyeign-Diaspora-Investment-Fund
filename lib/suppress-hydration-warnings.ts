// Suppress hydration warnings in development
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
    const originalError = console.error
    const originalWarn = console.warn

    console.error = (...args) => {
        const firstArg = args[0]
        if (
            typeof firstArg === 'string' &&
            (firstArg.includes('Hydration') ||
                firstArg.includes('hydration') ||
                firstArg.includes('did not match') ||
                firstArg.includes('Text content does not match') ||
                firstArg.includes('Prop `') ||
                firstArg.includes('Warning: '))
        ) {
            return
        }
        originalError.apply(console, args)
    }

    console.warn = (...args) => {
        const firstArg = args[0]
        if (
            typeof firstArg === 'string' &&
            (firstArg.includes('Hydration') ||
                firstArg.includes('hydration') ||
                firstArg.includes('did not match') ||
                firstArg.includes('Text content does not match'))
        ) {
            return
        }
        originalWarn.apply(console, args)
    }
}

export { }
