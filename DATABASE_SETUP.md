# EduDash Pro Mobile - Database Setup Guide

## 🔒 Security First

**CRITICAL**: Never commit your actual environment variables to Git. This guide helps you set up the database connection securely.

## Step 1: Create Environment Variables

1. Copy the environment template:
   ```bash
   cp .env.example .env.local
   ```

2. Edit `.env.local` with your actual Supabase credentials:
   ```bash
   # Get these from your Supabase dashboard
   EXPO_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
   ```

## Step 2: Pull Remote Schema

Run the automated setup script:
```bash
node setup-database.js
```

This script will:
- ✅ Initialize the Supabase project
- ✅ Link to your remote database
- ✅ Pull the current schema and RLS policies
- ✅ Set up local migrations

## Step 3: Manual Setup (if automated fails)

If the automated script fails, run these commands manually:

1. **Login to Supabase:**
   ```bash
   npx supabase login
   ```

2. **Link to your project:**
   ```bash
   npx supabase link --project-ref YOUR_PROJECT_ID
   ```
   (Get PROJECT_ID from your Supabase URL: `https://YOUR_PROJECT_ID.supabase.co`)

3. **Pull remote schema:**
   ```bash
   npx supabase db pull
   ```

## Step 4: Verify Setup

1. **Check migrations:**
   ```bash
   ls supabase/migrations/
   ```
   You should see migration files with your database schema.

2. **Test connection:**
   ```bash
   npx supabase db diff
   ```
   Should show no differences if everything is synced.

3. **Start local development (optional):**
   ```bash
   npx supabase start
   ```

## Step 5: Initialize Git Repository

After pulling the schema, initialize a new Git repository:

```bash
# Initialize new repo
git init

# Add all files (secrets are protected by .gitignore)
git add .

# Initial commit
git commit -m "Initial EduDash Pro Mobile setup with secure database connection"

# Add your remote repository
git remote add origin YOUR_NEW_REPO_URL

# Push to remote
git push -u origin main
```

## Step 6: Rotate Previous Secrets

**IMPORTANT**: If any secrets were previously committed to the old repository:

1. **Rotate Supabase keys:**
   - Go to Supabase Dashboard → Settings → API
   - Generate new anon key and service role key
   - Update your `.env.local` with new keys

2. **Update all environments:**
   - Update production deployment configs
   - Update any CI/CD secrets
   - Update team member environments

## Troubleshooting

### Common Issues:

1. **"Project not found" error:**
   - Verify your PROJECT_ID is correct
   - Ensure you have access to the Supabase project

2. **"Permission denied" error:**
   - Check your service role key is correct
   - Verify you have admin access to the project

3. **"Schema conflicts" error:**
   - Your local and remote schemas are out of sync
   - Run `npx supabase db reset` to start fresh

### Getting Help:

- Check Supabase CLI docs: https://supabase.com/docs/reference/cli
- Review migration files in `supabase/migrations/`
- Check the database types in `types/database.ts`

## Next Steps

Once database setup is complete:

1. ✅ Test app connection to database
2. ✅ Verify RLS policies are working
3. ✅ Test authentication flow
4. ✅ Deploy to staging/production

---

**Remember**: Keep your `.env.local` file secure and never commit it to version control!
