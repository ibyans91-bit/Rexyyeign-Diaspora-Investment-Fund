// Quick demo user creation for development
// This bypasses email validation issues by creating users directly

const demoUsers = [
  {
    email: 'admin@rexyyeign.sl',
    password: 'admin123',
    full_name: 'Admin User',
    roles: ['admin'],
    phone: '+232 76 123 456'
  },
  {
    email: 'investor@rexyyeign.sl', 
    password: 'investor123',
    full_name: 'Samuel Johnson',
    roles: ['diaspora-investor'],
    phone: '+1 555 123 4567'
  },
  {
    email: 'entrepreneur@rexyyeign.sl',
    password: 'entrepreneur123', 
    full_name: 'Mariama Conteh',
    roles: ['youth-entrepreneur'],
    phone: '+232 77 987 654'
  },
  {
    email: 'council@rexyyeign.sl',
    password: 'council123',
    full_name: 'Dr. Joseph Koroma', 
    roles: ['vetting-council-member'],
    phone: '+232 76 555 777'
  }
]

// Store demo users in localStorage for development
if (typeof window !== 'undefined') {
  console.log('🔧 Setting up demo users for development...')
  
  demoUsers.forEach((user, index) => {
    const demoKey = `demo_user_${index}`
    localStorage.setItem(demoKey, JSON.stringify(user))
    console.log(`✅ Demo user ${index + 1}: ${user.email}`)
  })
  
  console.log('📋 Demo credentials:')
  demoUsers.forEach((user, index) => {
    console.log(`${index + 1}. ${user.email} : ${user.password}`)
  })
  
  console.log('💡 You can now login with any demo account!')
  console.log('🌐 Open http://localhost:3001/login')
}

export default demoUsers