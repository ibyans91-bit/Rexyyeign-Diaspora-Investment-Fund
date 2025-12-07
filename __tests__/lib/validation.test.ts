// Validation utilities tests
import { 
  validateEmail, 
  validatePassword, 
  validateName, 
  validatePhone, 
  validateRoles,
  validateRegistrationForm,
  validateLoginForm,
  sanitizeInput 
} from '@/lib/validation'

describe('Validation Utilities', () => {
  describe('validateEmail', () => {
    it('should validate correct email', () => {
      const result = validateEmail('test@example.com')
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('should validate Sierra Leone domain', () => {
      const result = validateEmail('test@rexyyeign.sl')
      expect(result.isValid).toBe(true)
    })

    it('should reject invalid email', () => {
      const result = validateEmail('invalid-email')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Please enter a valid email address')
    })

    it('should reject empty email', () => {
      const result = validateEmail('')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Email is required')
    })

    it('should reject unsupported domains', () => {
      const result = validateEmail('test@invalid.xyz')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Please use a valid email domain (.sl, .com, .org)')
    })
  })

  describe('validatePassword', () => {
    it('should validate strong password', () => {
      const result = validatePassword('Password123!')
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('should reject short password', () => {
      const result = validatePassword('short')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Password must be at least 8 characters long')
    })

    it('should reject password without uppercase', () => {
      const result = validatePassword('password123!')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Password must contain at least one uppercase letter')
    })

    it('should reject password without number', () => {
      const result = validatePassword('Password!')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Password must contain at least one number')
    })

    it('should reject password without special character', () => {
      const result = validatePassword('Password123')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Password must contain at least one special character (@$!%*?&)')
    })
  })

  describe('validateName', () => {
    it('should validate correct name', () => {
      const result = validateName('Mohamed Kamara')
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('should reject empty name', () => {
      const result = validateName('')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Name is required')
    })

    it('should reject short name', () => {
      const result = validateName('A')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Name must be at least 2 characters long')
    })

    it('should reject name with special characters', () => {
      const result = validateName('Mohamed@Kamara')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Name can only contain letters, spaces, hyphens, and apostrophes')
    })
  })

  describe('validatePhone', () => {
    it('should validate Sierra Leone phone number', () => {
      const result = validatePhone('+232 76 123 456')
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('should validate phone without country code', () => {
      const result = validatePhone('076 123 456')
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('should reject invalid phone format', () => {
      const result = validatePhone('123')
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Please enter a valid Sierra Leone phone number')
    })
  })

  describe('validateRoles', () => {
    it('should validate correct roles', () => {
      const result = validateRoles(['diaspora-investor', 'buyer'])
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('should reject empty roles', () => {
      const result = validateRoles([])
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Please select at least one role')
    })

    it('should reject invalid roles', () => {
      const result = validateRoles(['invalid-role'])
      expect(result.isValid).toBe(false)
      expect(result.errors).toContain('Invalid roles selected: invalid-role')
    })
  })

  describe('validateRegistrationForm', () => {
    it('should validate complete form', () => {
      const formData = {
        fullName: 'Test User',
        email: 'test@rexyyeign.sl',
        password: 'Password123!',
        phone: '+232 76 123 456',
        roles: ['diaspora-investor']
      }
      const result = validateRegistrationForm(formData)
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('should reject form with multiple errors', () => {
      const formData = {
        fullName: '',
        email: 'invalid',
        password: 'short',
        phone: 'invalid',
        roles: []
      }
      const result = validateRegistrationForm(formData)
      expect(result.isValid).toBe(false)
      expect(result.errors.length).toBeGreaterThan(4)
    })
  })

  describe('validateLoginForm', () => {
    it('should validate correct login', () => {
      const result = validateLoginForm('test@rexyyeign.sl', 'Password123!')
      expect(result.isValid).toBe(true)
      expect(result.errors).toHaveLength(0)
    })

    it('should reject invalid login', () => {
      const result = validateLoginForm('invalid', 'short')
      expect(result.isValid).toBe(false)
      expect(result.errors.length).toBeGreaterThan(0)
    })
  })

  describe('sanitizeInput', () => {
    it('should sanitize HTML tags', () => {
      const input = '<script>alert("xss")</script>'
      const result = sanitizeInput(input)
      expect(result).toBe('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;')
    })

    it('should handle empty input', () => {
      const result = sanitizeInput('')
      expect(result).toBe('')
    })

    it('should trim whitespace', () => {
      const input = '  test  '
      const result = sanitizeInput(input)
      expect(result).toBe('test')
    })
  })
})