const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Load environment variables from .env.local
const envPath = path.join(__dirname, '..', '.env.local');
const envContent = fs.readFileSync(envPath, 'utf8');
const envVars = {};

envContent.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
        const [key, ...valueParts] = trimmed.split('=');
        if (key && valueParts.length > 0) {
            envVars[key.trim()] = valueParts.join('=').trim();
        }
    }
});

const supabaseUrl = envVars.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = envVars.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('❌ Missing Supabase credentials in .env.local');
    console.error('Please ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
    console.log('🔍 Testing Supabase Connection...\n');
    console.log('📍 Supabase URL:', supabaseUrl);
    console.log('🔑 API Key:', supabaseKey.substring(0, 20) + '...\n');

    try {
        // Test 1: Check connection
        console.log('Test 1: Checking connection...');
        const { data, error } = await supabase.from('profiles').select('count');

        if (error) {
            if (error.code === '42P01') {
                console.log('⚠️  Profiles table does not exist yet');
                console.log('   You need to run the database migration scripts:\n');
                console.log('   1. Go to your Supabase Dashboard > SQL Editor');
                console.log('   2. Run scripts/001_create_database_schema.sql');
                console.log('   3. Run scripts/002_create_profile_trigger.sql\n');
                return false;
            }
            throw error;
        }

        console.log('✅ Connection successful!\n');

        // Test 2: Check tables
        console.log('Test 2: Checking database tables...');
        const tables = ['profiles', 'listings', 'media', 'messages', 'job_applications', 'payments'];

        for (const table of tables) {
            const { error: tableError } = await supabase.from(table).select('count', { count: 'exact', head: true });
            if (tableError) {
                console.log(`❌ Table '${table}' not found or not accessible`);
            } else {
                console.log(`✅ Table '${table}' exists`);
            }
        }

        console.log('\n✨ Supabase is properly configured!');
        console.log('\n📋 Next Steps:');
        console.log('   1. If tables are missing, run the SQL scripts in your Supabase Dashboard');
        console.log('   2. Create a storage bucket named "media" for file uploads');
        console.log('   3. Configure storage policies for authenticated users');
        console.log('   4. Test user registration and authentication\n');

        return true;

    } catch (error) {
        console.error('❌ Connection test failed:', error.message);
        console.error('\nPossible issues:');
        console.error('   - Check if your Supabase URL is correct');
        console.error('   - Verify your API key is valid');
        console.error('   - Ensure your Supabase project is active');
        console.error('   - Check if database migrations have been run\n');
        return false;
    }
}

// Run the test
testConnection()
    .then(success => {
        process.exit(success ? 0 : 1);
    })
    .catch(error => {
        console.error('Unexpected error:', error);
        process.exit(1);
    });
