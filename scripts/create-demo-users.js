import { createClient } from '@supabase/supabase-js'

// Demo user creation script
// Run with: node scripts/create-demo-users.js

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing required environment variables:')
  console.error('NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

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

async function createDemoUsers() {
  console.log('Creating demo users...')
  
  for (const user of demoUsers) {
    try {
      // Create user in auth
      const { data: authData, error: authError } = await supabase.auth.admin.createUser({
        email: user.email,
        password: user.password,
        email_confirm: true, // Skip email confirmation for demo
        user_metadata: {
          full_name: user.full_name,
          roles: user.roles
        }
      })

      if (authError) {
        console.error(`Error creating user ${user.email}:`, authError.message)
        continue
      }

      console.log(`✓ Created user: ${user.email}`)

      // Create profile
      if (authData.user) {
        const { error: profileError } = await supabase
          .from('profiles')
          .insert({
            id: authData.user.id,
            full_name: user.full_name,
            roles: user.roles,
            phone: user.phone
          })

        if (profileError) {
          console.error(`Error creating profile for ${user.email}:`, profileError.message)
        } else {
          console.log(`✓ Created profile for: ${user.email}`)
        }
      }
    } catch (error) {
      console.error(`Unexpected error for ${user.email}:`, error)
    }
  }
  
  console.log('\nDemo users creation completed!')
  console.log('\nLogin credentials:')
  demoUsers.forEach(user => {
    console.log(`${user.email}: ${user.password}`)
  })
}

createDemoUsers().catch(console.error)