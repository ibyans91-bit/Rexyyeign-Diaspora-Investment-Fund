// Input validation utilities for Rexyyeign platform

export interface ValidationResult {
  isValid: boolean
  errors: string[]
}

// Email validation
export const validateEmail = (email: string): ValidationResult => {
  const errors: string[] = []
  
  if (!email) {
    errors.push('Email is required')
  } else {
    // More flexible email regex that accepts various formats
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if (!emailRegex.test(email)) {
      errors.push('Please enter a valid email address')
    }
    
    // Accept Sierra Leone domains and common international domains
    const allowedDomains = ['.sl', '.com', '.org', '.net', '.edu', '.gov', '.co', '.io']
    const hasValidDomain = allowedDomains.some(domain => email.toLowerCase().endsWith(domain))
    
    if (!hasValidDomain) {
      errors.push('Please use a valid email domain (.sl, .com, .org, .net, .edu, .gov)')
    }
    
    if (email.length > 255) {
      errors.push('Email address is too long')
    }
    
    // Check for consecutive dots which are invalid
    if (email.includes('..')) {
      errors.push('Email address contains invalid characters')
    }
    
    // Check for spaces in email
    if (email.includes(' ')) {
      errors.push('Email address cannot contain spaces')
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

// Password validation
export const validatePassword = (password: string): ValidationResult => {
  const errors: string[] = []
  
  if (!password) {
    errors.push('Password is required')
  } else {
    if (password.length < 8) {
      errors.push('Password must be at least 8 characters long')
    }
    
    if (password.length > 128) {
      errors.push('Password is too long')
    }
    
    if (!/(?=.*[a-z])/.test(password)) {
      errors.push('Password must contain at least one lowercase letter')
    }
    
    if (!/(?=.*[A-Z])/.test(password)) {
      errors.push('Password must contain at least one uppercase letter')
    }
    
    if (!/(?=.*\d)/.test(password)) {
      errors.push('Password must contain at least one number')
    }
    
    if (!/(?=.*[@$!%*?&])/.test(password)) {
      errors.push('Password must contain at least one special character (@$!%*?&)')
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

// Name validation
export const validateName = (name: string, fieldName: string = 'Name'): ValidationResult => {
  const errors: string[] = []
  
  if (!name || name.trim().length === 0) {
    errors.push(`${fieldName} is required`)
  } else {
    if (name.trim().length < 2) {
      errors.push(`${fieldName} must be at least 2 characters long`)
    }
    
    if (name.length > 100) {
      errors.push(`${fieldName} is too long`)
    }
    
    // Allow letters, spaces, hyphens, and apostrophes (common in Sierra Leone names)
    const nameRegex = /^[a-zA-Z\s\-']+$/
    if (!nameRegex.test(name)) {
      errors.push(`${fieldName} can only contain letters, spaces, hyphens, and apostrophes`)
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

// Phone validation (Sierra Leone format)
export const validatePhone = (phone: string): ValidationResult => {
  const errors: string[] = []
  
  if (!phone) {
    errors.push('Phone number is required')
  } else {
    // Remove all non-digit characters for validation
    const cleanPhone = phone.replace(/\D/g, '')
    
    // Sierra Leone phone numbers: +232 XX XXX XXX or 0XX XXX XXX or 07X XXX XXX
    // More flexible regex to accept various formats
    const phoneRegex = /^(\+232|0)?[7-9][0-9]{7}$/
    
    if (!phoneRegex.test(cleanPhone)) {
      errors.push('Please enter a valid Sierra Leone phone number (e.g., +232 76 123 456 or 076 123 456)')
    }
    
    // Additional check for reasonable length
    if (cleanPhone.length < 9 || cleanPhone.length > 15) {
      errors.push('Phone number length is invalid')
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

// Role validation
export const validateRoles = (roles: string[]): ValidationResult => {
  const errors: string[] = []
  const validRoles = [
    'diaspora-investor',
    'youth-entrepreneur', 
    'vetting-council-member',
    'admin',
    'agent',
    'buyer',
    'seller',
    'tenant',
    'landlord',
    'job-seeker',
    'affiliate-marketer',
    'car-dealer'
  ]
  
  if (!roles || roles.length === 0) {
    errors.push('Please select at least one role')
  } else {
    const invalidRoles = roles.filter(role => !validRoles.includes(role))
    if (invalidRoles.length > 0) {
      errors.push(`Invalid roles selected: ${invalidRoles.join(', ')}`)
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

// Listing title validation
export const validateTitle = (title: string): ValidationResult => {
  const errors: string[] = []
  
  if (!title || title.trim().length === 0) {
    errors.push('Title is required')
  } else {
    if (title.trim().length < 5) {
      errors.push('Title must be at least 5 characters long')
    }
    
    if (title.length > 200) {
      errors.push('Title is too long (maximum 200 characters)')
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

// Description validation
export const validateDescription = (description: string): ValidationResult => {
  const errors: string[] = []
  
  if (!description || description.trim().length === 0) {
    errors.push('Description is required')
  } else {
    if (description.trim().length < 20) {
      errors.push('Description must be at least 20 characters long')
    }
    
    if (description.length > 5000) {
      errors.push('Description is too long (maximum 5000 characters)')
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

// Price validation
export const validatePrice = (price: number, fieldName: string = 'Price'): ValidationResult => {
  const errors: string[] = []
  
  if (isNaN(price) || price < 0) {
    errors.push(`${fieldName} must be a valid positive number`)
  } else {
    if (price < 1) {
      errors.push(`${fieldName} must be at least $1`)
    }
    
    if (price > 999999999) {
      errors.push(`${fieldName} is too high`)
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

// Sanitize input to prevent XSS
export const sanitizeInput = (input: string): string => {
  if (!input) return ''
  
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;')
    .trim()
}

// Validate complete registration form
export const validateRegistrationForm = (formData: {
  fullName: string
  email: string
  password: string
  phone: string
  roles: string[]
}): ValidationResult => {
  const allErrors: string[] = []
  
  const nameValidation = validateName(formData.fullName, 'Full Name')
  const emailValidation = validateEmail(formData.email)
  const passwordValidation = validatePassword(formData.password)
  const phoneValidation = validatePhone(formData.phone)
  const rolesValidation = validateRoles(formData.roles)
  
  allErrors.push(
    ...nameValidation.errors,
    ...emailValidation.errors,
    ...passwordValidation.errors,
    ...phoneValidation.errors,
    ...rolesValidation.errors
  )
  
  return {
    isValid: allErrors.length === 0,
    errors: allErrors
  }
}

// Validate login form
export const validateLoginForm = (email: string, password: string): ValidationResult => {
  const allErrors: string[] = []
  
  const emailValidation = validateEmail(email)
  const passwordValidation = validatePassword(password)
  
  allErrors.push(...emailValidation.errors, ...passwordValidation.errors)
  
  return {
    isValid: allErrors.length === 0,
    errors: allErrors
  }
}