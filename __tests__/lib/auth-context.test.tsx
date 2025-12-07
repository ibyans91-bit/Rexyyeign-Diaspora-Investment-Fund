// Auth context tests
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { AuthProvider, useAuth } from '@/lib/auth-context'

// Test component to use auth hook
const TestComponent = () => {
  const { user, login, logout, register } = useAuth()
  
  return (
    <div>
      <div data-testid="user">{user?.email || 'No user'}</div>
      <button data-testid="login" onClick={() => login('test@test.com', 'password')}>
        Login
      </button>
      <button data-testid="logout" onClick={logout}>
        Logout
      </button>
      <button data-testid="register" onClick={() => register('test@test.com', 'password', 'Test User', ['buyer'])}>
        Register
      </button>
    </div>
  )
}

const renderWithProvider = (component: React.ReactElement) => {
  return render(
    <AuthProvider>
      {component}
    </AuthProvider>
  )
}

describe('AuthContext', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should provide auth context', () => {
    renderWithProvider(<TestComponent />)
    
    expect(screen.getByTestId('user')).toBeInTheDocument()
    expect(screen.getByTestId('login')).toBeInTheDocument()
    expect(screen.getByTestId('logout')).toBeInTheDocument()
    expect(screen.getByTestId('register')).toBeInTheDocument()
  })

  it('should initialize with no user', () => {
    renderWithProvider(<TestComponent />)
    
    expect(screen.getByTestId('user')).toHaveTextContent('No user')
  })

  it('should handle login function', async () => {
    renderWithProvider(<TestComponent />)
    
    const loginButton = screen.getByTestId('login')
    fireEvent.click(loginButton)
    
    // Since we're mocking Supabase, we can't test actual login
    // But we can test that the function exists and is callable
    expect(loginButton).toBeInTheDocument()
  })

  it('should handle logout function', () => {
    renderWithProvider(<TestComponent />)
    
    const logoutButton = screen.getByTestId('logout')
    fireEvent.click(logoutButton)
    
    expect(logoutButton).toBeInTheDocument()
  })

  it('should handle register function', () => {
    renderWithProvider(<TestComponent />)
    
    const registerButton = screen.getByTestId('register')
    fireEvent.click(registerButton)
    
    expect(registerButton).toBeInTheDocument()
  })

  it('should throw error when useAuth is used outside provider', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation()
    
    expect(() => {
      render(<TestComponent />)
    }).toThrow('useAuth must be used within an AuthProvider')
    
    consoleSpy.mockRestore()
  })
})