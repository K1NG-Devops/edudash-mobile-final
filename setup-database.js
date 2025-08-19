#!/usr/bin/env node
/**
 * EduDash Pro Mobile - Database Setup Script
 * This script helps pull the remote schema and set up the local database
 * 
 * Usage:
 * 1. Create .env.local with your Supabase credentials
 * 2. Run: node setup-database.js
 */

const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

// Check if .env.local exists
const envPath = path.join(__dirname, '.env.local');
if (!fs.existsSync(envPath)) {
  console.error('❌ .env.local file not found!');
  console.log('Please create .env.local with your Supabase credentials:');
  console.log('');
  console.log('EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co');
  console.log('EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key');
  console.log('SUPABASE_SERVICE_ROLE_KEY=your-service-role-key');
  console.log('');
  process.exit(1);
}

// Load environment variables
require('dotenv').config({ path: envPath });

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error('❌ Missing required environment variables!');
  console.log('Please ensure .env.local contains:');
  console.log('- EXPO_PUBLIC_SUPABASE_URL');
  console.log('- SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

console.log('🚀 Setting up EduDash Pro Mobile database...');
console.log('📡 Connecting to:', supabaseUrl);

try {
  // Initialize Supabase project
  console.log('📋 Initializing Supabase project...');
  
  // Check if already initialized
  if (!fs.existsSync('supabase/.gitignore')) {
    execSync('npx supabase init', { stdio: 'inherit' });
  }

  // Link to remote project
  console.log('🔗 Linking to remote project...');
  const projectId = supabaseUrl.split('//')[1].split('.')[0];
  
  try {
    execSync(`npx supabase link --project-ref ${projectId}`, { 
      stdio: 'inherit',
      env: { 
        ...process.env, 
        SUPABASE_ACCESS_TOKEN: serviceRoleKey 
      }
    });
  } catch (linkError) {
    console.log('⚠️  Link might already exist, continuing...');
  }

  // Pull remote schema
  console.log('📥 Pulling remote database schema...');
  execSync('npx supabase db pull', { 
    stdio: 'inherit',
    env: { 
      ...process.env, 
      SUPABASE_ACCESS_TOKEN: serviceRoleKey 
    }
  });

  console.log('✅ Database setup complete!');
  console.log('');
  console.log('Next steps:');
  console.log('1. Review the pulled migrations in supabase/migrations/');
  console.log('2. Test the connection with: npx supabase db diff');
  console.log('3. Start local development: npx supabase start');

} catch (error) {
  console.error('❌ Setup failed:', error.message);
  console.log('');
  console.log('Manual setup instructions:');
  console.log('1. Run: npx supabase login');
  console.log('2. Run: npx supabase link --project-ref YOUR_PROJECT_ID');
  console.log('3. Run: npx supabase db pull');
}
