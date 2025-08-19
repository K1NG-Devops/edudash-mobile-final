#!/usr/bin/env node
/**
 * EduDash Pro Mobile - Setup Validation Script
 * This script validates that the database connection is working properly
 */

const fs = require('fs');
const path = require('path');

async function validateSetup() {
  console.log('🔍 Validating EduDash Pro Mobile setup...\n');

  // Check environment file
  const envPath = path.join(__dirname, '.env.local');
  if (!fs.existsSync(envPath)) {
    console.log('❌ .env.local file missing');
    console.log('   Run: cp .env.example .env.local');
    console.log('   Then add your Supabase credentials\n');
    return false;
  }
  console.log('✅ Environment file exists');

  // Load environment variables
  require('dotenv').config({ path: envPath });

  const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !anonKey || supabaseUrl.includes('your-project') || anonKey.includes('your-')) {
    console.log('❌ Environment variables not properly configured');
    console.log('   Please update .env.local with actual Supabase credentials\n');
    return false;
  }
  console.log('✅ Environment variables configured');

  // Check Supabase client
  try {
    const { createClient } = require('@supabase/supabase-js');
    
    const supabase = createClient(supabaseUrl, anonKey);
    console.log('✅ Supabase client created');

    // Test connection
    const { data, error } = await supabase.from('preschools').select('count').limit(1);
    
    if (error) {
      console.log('❌ Database connection failed:', error.message);
      return false;
    }
    console.log('✅ Database connection successful');

  } catch (error) {
    console.log('❌ Client setup failed:', error.message);
    return false;
  }

  // Check migrations
  const migrationsPath = path.join(__dirname, 'supabase', 'migrations');
  if (!fs.existsSync(migrationsPath) || fs.readdirSync(migrationsPath).length === 0) {
    console.log('⚠️  No migrations found');
    console.log('   Run: node setup-database.js to pull remote schema\n');
  } else {
    const migrationFiles = fs.readdirSync(migrationsPath);
    console.log(`✅ ${migrationFiles.length} migration file(s) found`);
  }

  // Check TypeScript types
  const typesPath = path.join(__dirname, 'types', 'database.ts');
  if (!fs.existsSync(typesPath)) {
    console.log('❌ Database types missing');
    return false;
  }
  console.log('✅ Database types available');

  console.log('\n🎉 Setup validation complete!');
  console.log('\nNext steps:');
  console.log('1. Test the app: npm start');
  console.log('2. Initialize git: git init');
  console.log('3. Commit changes: git add . && git commit -m "Initial setup"');
  
  return true;
}

validateSetup().catch(error => {
  console.error('❌ Validation failed:', error);
  process.exit(1);
});
